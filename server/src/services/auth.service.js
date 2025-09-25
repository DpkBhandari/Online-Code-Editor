import jwt from "jsonwebtoken";
import config from "../config/config.js";

const secret = config.jwt_secret;

// Generate Access Token (15 minutes expiry)
export function generateToken(user) {
  if (!user || !user._id || !user.email || !user.role) {
    throw new Error("Invalid user object for access token generation");
  }

  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    secret,
    { expiresIn: "15m" }
  );
}

// Generate Refresh Token (7 days expiry)
export function generateRefreshToken(user) {
  if (!user || !user._id || !user.email || !user.role) {
    throw new Error("Invalid user object for refresh token generation");
  }

  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    secret,
    { expiresIn: "7d" }
  );
}
