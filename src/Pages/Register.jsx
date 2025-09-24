import { Link } from "react-router-dom";
import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    fullName: "",
    userName: "",
    email: "",
    password: "",
    confirm_password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-lg flex flex-col shadow-2xl p-6 rounded-lg bg-white">
        <h1 className="text-center text-3xl font-bold mb-2">
          Online Code Editor
        </h1>
        <p className="text-justify text-lg font-light mb-6">
          Register yourself to access full functionalities of the online code
          editor.
        </p>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={form.fullName}
            onChange={handleChange}
            className="h-12 w-full border-gray-400 border-[1px] placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />
          <input
            type="text"
            name="userName"
            placeholder="Enter your username"
            value={form.userName}
            onChange={handleChange}
            className="h-12 w-full border-gray-400 border-[1px] placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            className="h-12 w-full border-gray-400 border-[1px] placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            className="h-12 w-full border-gray-400 border-[1px] placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />
          <input
            type="password"
            name="confirm_password"
            placeholder="Confirm your password"
            value={form.confirm_password}
            onChange={handleChange}
            className="h-12 w-full border-gray-400 border-[1px] placeholder:font-thin focus:border-blue-600 outline-none p-2 rounded-md"
          />

          <button
            type="submit"
            className="w-full text-white bg-blue-500 hover:bg-blue-400 p-4 rounded-md mt-4 text-lg font-medium transition-all"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
