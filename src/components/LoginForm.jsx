import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../redux/features/authSlice";
import { addLogEntry, clearLogEntries } from "../redux/features/logs";

const LoginForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (data) => {
    try {
      dispatch(loginStart());
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include", // Important for receiving cookies
      });
      const result = await response.json();

      if (!response.ok) {
        dispatch(
          addLogEntry({
            isError: true,
            messagee: "User not found or incorrect credentials.",
          })
        );
      } else {
        // Save user data and refresh token to localStorage (no cookies)
        if (result.refreshToken) {
          localStorage.setItem("refreshToken", result.refreshToken);
        }
        localStorage.setItem("user", JSON.stringify(result.user));
        localStorage.setItem("isAuthenticated", "true");

        dispatch(
          loginSuccess({
            user: result.user,
            accessToken: result.accessToken,
          })
        );
        dispatch(
          addLogEntry({
            isError: false,
            message: "Welcome back, " + result.user.username + "!",
          })
        );

        if (onSubmit) onSubmit(result);
        navigate("/landing");
      }
    } catch (error) {
      dispatch(
        addLogEntry({
          isError: true,
          message: "Login failed. Please try again.",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.form
        key="loginForm"
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -30, scale: 0.95 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        onSubmit={handleSubmit(handleLogin)}
        className="bg-gray-900 text-white p-8 rounded-xl shadow-lg w-full max-w-md mx-auto"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Login to <span className="text-amber-400">Mt. Mika</span>
        </h2>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Email</label>
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email address",
              },
            })}
            className={`w-full px-4 py-2 rounded-md bg-gray-800 border ${
              errors.email ? "border-red-500" : "border-gray-700"
            } focus:border-amber-400 focus:outline-none`}
            placeholder="you@example.com"
          />
          {errors.email && (
            <motion.p
              className="text-red-400 text-sm mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {errors.email.message}
            </motion.p>
          )}
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">Password</label>
          <input
            type="password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "At least 6 characters" },
            })}
            className={`w-full px-4 py-2 rounded-md bg-gray-800 border ${
              errors.password ? "border-red-500" : "border-gray-700"
            } focus:border-amber-400 focus:outline-none`}
            placeholder="••••••••"
          />
          {errors.password && (
            <motion.p
              className="text-red-400 text-sm mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {errors.password.message}
            </motion.p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full font-semibold py-2 rounded-md transition flex items-center justify-center ${
            loading
              ? "bg-gray-700 text-gray-300 cursor-not-allowed"
              : "bg-amber-400 hover:bg-amber-500 text-black"
          }`}
        >
          {loading && (
            <motion.svg
              className="animate-spin h-5 w-5 mr-2 text-black"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8z"
              ></path>
            </motion.svg>
          )}
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-gray-400 text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-amber-400 hover:underline">
            Sign Up
          </Link>
        </p>
      </motion.form>
    </AnimatePresence>
  );
};

export default LoginForm;
