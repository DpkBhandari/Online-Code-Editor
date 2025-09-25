import jwt from "jsonwebtoken";
import crypto from "crypto";

import config from "../config/config.js";
import User from "../models/user.model.js";
import { sendOtpMail } from "../config/mail.config.js";
import { generateToken } from "../services/auth.service.js";
import { sendResponse } from "../utils/sendResponse.js";
import { resendOtpValidator } from "../validators/user.validator.js";
import { hashPassword } from "../services/user.auth.js";

// ✅ Log-out User
export function logoutUser(req, res, next) {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  return sendResponse(res, 200, "Logout successfully");
}

// ✅ Refresh Token Controller
export async function refreshTokenUser(req, res, next) {
  try {
    const oldRefreshToken = req.cookies.refreshToken;
    if (!oldRefreshToken)
      return sendResponse(res, 401, "No refresh token provided");

    let decoded;
    try {
      decoded = jwt.verify(oldRefreshToken, config.jwt_secret);
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        return sendResponse(
          res,
          401,
          "Refresh token expired. Please login again."
        );
      }
      throw err;
    }

    const user = await User.findById(decoded.id);
    if (!user) return sendResponse(res, 404, "User not found");

    const newAccessToken = generateToken(user);

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000, // 15 min
    });

    return sendResponse(res, 200, "New access token issued", {
      newAccessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        userName: user.userName,
        role: user.role,
      },
    });
  } catch (err) {
    return next(err);
  }
}

// ✅ Resend OTP
export async function resendOtp(req, res, next) {
  try {
    const { value, error } = resendOtpValidator.validate(req.body);
    if (error) return sendResponse(res, 400, error.details[0].message);

    const { email } = value;
    const user = await User.findOne({ email });
    if (!user) return sendResponse(res, 404, "User not found");

    const verificationCode = crypto.randomInt(100000, 999999).toString();
    const hashVerificationCode = await hashPassword(verificationCode);

    user.verificationCode = hashVerificationCode;
    user.verificationCodeExpires = Date.now() + 15 * 60 * 1000; // 15 min
    await user.save();

    await sendOtpMail(user.email, verificationCode, "resendOtp");

    return sendResponse(res, 200, "OTP sent successfully", {
      email: user.email,
      userName: user.userName,
    });
  } catch (err) {
    console.error("Resend OTP error:", err);
    return sendResponse(res, 500, "Failed to resend OTP");
  }
}
