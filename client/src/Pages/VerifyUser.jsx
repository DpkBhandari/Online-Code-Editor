import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function VerifyUser() {
  document.title = "verify user | online code editor";

  const [seconds, setSeconds] = useState(0);
  const [resendClicked, setResendClicked] = useState(false);
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const inputsRef = useRef([]);
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "unknown";

  // Countdown
  useEffect(() => {
    if (seconds > 0) {
      const timer = setInterval(() => setSeconds((prev) => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [seconds]);

  // Handle OTP input change
  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").slice(0, otp.length);
    if (!/^[0-9]+$/.test(paste)) return;

    const newOtp = paste.split("");
    setOtp(newOtp);
    inputsRef.current[newOtp.length - 1].focus();
  };

  // Submit OTP
  const handleSubmit = async () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the full 6-digit code");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/v1/users/verify-email",
        { email, code }
      );
      setSuccess(res.data.message || "Email verified successfully!");
      setError("");

      setTimeout(() => {
        navigate("/login"); // redirect to login after success
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Verification failed"
      );
      setSuccess("");
    }
  };

  // Resend OTP
  const handleResend = async () => {
    setResendClicked(true);
    setSeconds(60);
    try {
      await axios.post("http://localhost:8000/api/v1/users/resendmail", {
        email,
      });
      setSuccess("OTP sent successfully!");
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Failed to resend OTP"
      );
      setSuccess("");
    }
  };

  return (
    <main className="flex flex-col gap-6 p-6 shadow-2xl rounded-2xl w-fit">
      <h1 className="text-3xl font-bold text-center">Verify Yourself</h1>

      <p className="font-thin text-xl text-center">
        Verification code sent to {email}
      </p>

      <div className="flex gap-4 justify-center" onPaste={handlePaste}>
        {otp.map((digit, i) => (
          <input
            key={i}
            ref={(el) => (inputsRef.current[i] = el)}
            type="text"
            inputMode="numeric"
            maxLength="1"
            value={digit}
            onChange={(e) => handleChange(e.target.value, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            className="h-14 w-12 text-center text-2xl border border-gray-400 rounded-md outline-none focus:border-blue-500"
          />
        ))}
      </div>

      {error && <p className="text-red-500 text-center">{error}</p>}
      {success && <p className="text-green-600 text-center">{success}</p>}

      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white hover:bg-blue-500 p-4 rounded-md mt-4 text-lg font-medium transition-all"
      >
        Continue
      </button>

      <div className="text-center text-gray-600 mt-2">
        {!resendClicked ? (
          <button
            onClick={handleResend}
            className="text-blue-600 font-semibold hover:underline"
          >
            Resend OTP
          </button>
        ) : seconds > 0 ? (
          <p>
            Resend available in <span className="font-bold">{seconds}</span> sec
          </p>
        ) : (
          <p className="text-green-600 font-semibold">OTP Sent</p>
        )}
      </div>
    </main>
  );
}

export default VerifyUser;
