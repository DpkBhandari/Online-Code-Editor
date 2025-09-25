import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { registerUserApi } from "../api.js"; // use centralized API

export default function Register() {
  document.title = "verify user | online code editor";

  const [form, setForm] = useState({
    fullName: "",
    userName: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fullName || !form.userName || !form.email || !form.password) {
      setError("All fields are required.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (form.password !== form.confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const res = await registerUserApi(form);
      setSuccess(res.data.message || "Account created successfully!");
      setError("");

      // Navigate to OTP verification
      setTimeout(() => {
        navigate("/verify-user", { state: { email: form.email } });
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Something went wrong"
      );
      setSuccess("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-lg flex flex-col shadow-2xl p-6 rounded-lg bg-white">
        <h1 className="text-center text-3xl font-bold mb-2">
          Online Code Editor
        </h1>
        <p className="text-center text-lg font-light mb-6">
          Create your account to unlock full access to the online code editor.
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            autoComplete="name"
            className="h-12 w-full border border-gray-400 placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />

          <input
            type="text"
            name="userName"
            placeholder="Enter your username"
            value={form.userName}
            onChange={handleChange}
            autoComplete="username"
            className="h-12 w-full border border-gray-400 placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            className="h-12 w-full border border-gray-400 placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              className="h-12 w-full border border-gray-400 placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md pr-10"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer text-gray-600"
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </span>
          </div>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirm_password"
              placeholder="Confirm your password"
              value={form.confirm_password}
              onChange={handleChange}
              autoComplete="new-password"
              className="h-12 w-full border border-gray-400 placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md pr-10"
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-3 cursor-pointer text-gray-600"
            >
              {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </span>
          </div>

          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
          {success && (
            <p className="text-green-600 text-sm font-medium">{success}</p>
          )}

          <button
            type="submit"
            disabled={
              !form.fullName || !form.userName || !form.email || !form.password
            }
            className={`w-full text-white p-4 rounded-md mt-4 text-lg font-medium transition-all ${
              !form.fullName || !form.userName || !form.email || !form.password
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-400"
            }`}
          >
            Sign up
          </button>
        </form>

        <p className="text-center font-medium text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
