import React, { useState } from "react";
import { motion } from "framer-motion";
import InputField from "../usable/InputField";
import { Link, useNavigate } from "react-router-dom";
import { FaPlaneDeparture, FaTimes } from "react-icons/fa";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
  { withCredentials: true }
      );

      localStorage.setItem("userInfo", JSON.stringify(data));
      alert("✅ Login successful!");
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 to-blue-300 relative overflow-hidden">
      {/* Plane Animation */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 500, opacity: 1 }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
        className="absolute top-20 left-0 text-blue-600 text-3xl"
      >
        <FaPlaneDeparture />
      </motion.div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-10 w-[90%] max-w-md relative"
      >
        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.2, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate("/")}
          className="absolute top-3 right-3 text-gray-600 hover:text-red-500 transition-colors"
        >
          <FaTimes size={20} />
        </motion.button>

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Welcome Back ✈️
        </h2>

        <form onSubmit={handleLogin}>
          {error && (
            <p className="text-red-500 text-sm mb-2 text-center">{error}</p>
          )}

          <InputField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />

          <InputField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 mt-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 font-medium hover:underline"
          >
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
