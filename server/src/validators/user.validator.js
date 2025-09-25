import Joi from "joi";

// ✅ Register Validator
export const registerValidator = Joi.object({
  name: Joi.string()
    .pattern(/^[a-zA-Z ]+$/)
    .min(3)
    .max(30)
    .required()
    .messages({
      "string.base": "Name should be a text",
      "string.empty": "Name cannot be empty",
      "string.min": "Name must be at least 3 characters",
      "string.max": "Name must be at most 30 characters",
      "any.required": "Name is required",
    }),
  userName: Joi.string().alphanum().min(3).max(30).required().messages({
    "string.base": "Username should be a text",
    "string.empty": "Username cannot be empty",
    "string.min": "Username must be at least 3 characters",
    "string.max": "Username must be at most 30 characters",
    "any.required": "Username is required",
  }),
  email: Joi.string().email({ minDomainSegments: 2 }).required().messages({
    "string.email": "Invalid email format",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).max(64).required().messages({
    "string.pattern.base":
      "Password must contain only letters and numbers (6-64 chars)",
    "any.required": "Password is required",
  }),
  confirm_password: Joi.any().valid(Joi.ref("password")).required().messages({
    "any.only": "Confirm password must match password",
    "any.required": "Confirm password is required",
  }),
  role: Joi.string().valid("user", "admin", "moderator").optional(),
  isVerified: Joi.boolean().optional(),
  verificationCode: Joi.string().optional(),
  verificationCodeExpires: Joi.date().optional(),
}).options({ allowUnknown: false, stripUnknown: true });

// ✅ Login Validator
export const loginValidator = Joi.object({
  email: Joi.string().email({ minDomainSegments: 2 }).required().messages({
    "string.email": "Invalid email format",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).max(64).required().messages({
    "string.min": "Password must be at least 6 characters",
    "string.max": "Password must be at most 64 characters",
    "any.required": "Password is required",
  }),
}).options({ allowUnknown: false, stripUnknown: true });

// ✅ Forgot Password Validator
export const forgotPasswordValidator = Joi.object({
  email: Joi.string().email({ minDomainSegments: 2 }).required().messages({
    "string.email": "Invalid email format",
    "any.required": "Email is required",
  }),
}).options({ allowUnknown: false, stripUnknown: true });

// ✅ Reset Password Validator
export const resetPasswordValidator = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Invalid email",
    "any.required": "Email is required",
  }),
  code: Joi.string().length(6).required().messages({
    "string.length": "OTP must be 6 digits",
    "any.required": "OTP is required",
  }),
  newPassword: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters",
    "any.required": "Password is required",
  }),
}).options({ allowUnknown: false, stripUnknown: true });

// ✅ Resend OTP Validator
export const resendOtpValidator = Joi.object({
  email: Joi.string().email({ minDomainSegments: 2 }).required().messages({
    "string.email": "Invalid email format",
    "any.required": "Email is required",
  }),
}).options({ allowUnknown: false, stripUnknown: true });
