import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";
import { loginUserApi } from "../api.js"; // your centralized API helper

export default function Login() {
  document.title = "login user | online code editor";

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    emailOrUsername: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.emailOrUsername || !form.password) {
      setError("All fields are required.");
      return;
    }

    try {
      const res = await loginUserApi({
        email: form.emailOrUsername, // backend expects `email`
        password: form.password,
      });

      setSuccess(res.data.message || "Login successful!");
      setError("");

      // Navigate after login (you can choose dashboard page)
      setTimeout(() => {
        navigate("/dashboard"); // change to your dashboard route
      }, 1000);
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
      <div className="w-full max-w-md flex flex-col shadow-2xl p-6 rounded-lg bg-white">
        <h1 className="text-center text-3xl font-bold mb-2">
          Online Code Editor
        </h1>
        <p className="text-center text-lg font-light mb-6">Login to Continue</p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="emailOrUsername"
            placeholder="Enter your email or username"
            value={form.emailOrUsername}
            onChange={handleChange}
            autoComplete="username"
            className="h-12 w-full border border-gray-400 placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              autoComplete="current-password"
              className="h-12 w-full border border-gray-400 placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md pr-10"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 cursor-pointer text-gray-600"
            >
              {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
            </span>
          </div>

          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
          {success && (
            <p className="text-green-600 text-sm font-medium">{success}</p>
          )}

          <button
            type="submit"
            disabled={!form.emailOrUsername || !form.password}
            className={`w-full text-white p-4 rounded-md mt-4 text-lg font-medium transition-all ${
              !form.emailOrUsername || !form.password
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-400"
            }`}
          >
            Login
          </button>
        </form>

        <p className="text-center font-medium text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-500 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
