import axios from "axios";

const API_BASE = "http://localhost:8000/api/v1/users";

// ✅ Axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // for cookies (access & refresh tokens)
});

// Register
export const registerUserApi = async (form) => {
  const payload = {
    name: form.fullName,
    userName: form.userName,
    email: form.email,
    password: form.password,
    confirm_password: form.confirm_password,
  };
  return await axiosInstance.post("/register", payload);
};

// Login
export const loginUserApi = async (form) => {
  return await axiosInstance.post("/login", {
    email: form.email,
    password: form.password,
  });
};

// Verify Email OTP
export const verifyEmailApi = async (email, code) => {
  return await axiosInstance.post("/verify-email", { email, code });
};

// Resend OTP
export const resendOtpApi = async (email) => {
  return await axiosInstance.post("/resendmail", { email });
};

// Forgot Password
export const forgotPasswordApi = async (email) => {
  return await axiosInstance.post("/forgot-password", { email });
};

// Reset Password
export const resetPasswordApi = async (email, code, newPassword) => {
  return await axiosInstance.patch("/reset-password", {
    email,
    code,
    newPassword,
  });
};

// Logout
export const logoutUserApi = async () => {
  return await axiosInstance.post("/logout");
};

// Refresh Token
export const refreshTokenApi = async () => {
  return await axiosInstance.post("/refresh");
};
