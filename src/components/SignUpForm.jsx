import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import { addLogEntry } from "../redux/features/logs";

const SignupForm = ({ onSubmit }) => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();
  const [loading, setLoading] = useState(false);
  const password = watch("password");
  const dispatch = useDispatch();

  const handleSignup = async (data) => {
    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        response.json().then((err) => {
          dispatch(
            addLogEntry({
              isError: true,
              message: err.message || "Signup failed",
            })
          );
        });
      } else {
        const result = await response.json();
        // Save refresh token if returned
        if (result.refreshToken) {
          localStorage.setItem("refreshToken", result.refreshToken);
        }
        localStorage.setItem("user", JSON.stringify(result.user));
        localStorage.setItem("isAuthenticated", "true");

        dispatch(
          addLogEntry({
            isError: false,
            message: "Account created successfully!",
          })
        );
        reset(); // Clear all form fields
        if (onSubmit) onSubmit(result);
      }
    } catch (error) {
      dispatch(
        addLogEntry({
          isError: true,
          message: "Signup failed. Please try again.",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.form
        key="signupForm"
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -40, scale: 0.95 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        onSubmit={handleSubmit(handleSignup)}
        className="bg-gray-900 text-white p-8 rounded-xl shadow-lg w-full max-w-md mx-auto"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Join <span className="text-amber-400">Mt. Mika</span> Adventures
        </h2>

        {/* Username */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Username</label>
          <input
            type="text"
            {...register("username", {
              required: "Username is required",
              minLength: { value: 3, message: "At least 3 characters" },
            })}
            className={`w-full px-4 py-2 rounded-md bg-gray-800 border ${
              errors.username ? "border-red-500" : "border-gray-700"
            } focus:border-amber-400 focus:outline-none`}
            placeholder="SummitHero"
          />
          {errors.username && (
            <motion.p
              className="text-red-400 text-sm mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {errors.username.message}
            </motion.p>
          )}
        </div>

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
        <div className="mb-4">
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

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">
            Confirm Password
          </label>
          <input
            type="password"
            {...register("confirmPassword", {
              validate: (v) => v === password || "Passwords do not match",
            })}
            className={`w-full px-4 py-2 rounded-md bg-gray-800 border ${
              errors.confirmPassword ? "border-red-500" : "border-gray-700"
            } focus:border-amber-400 focus:outline-none`}
            placeholder="••••••••"
          />
          {errors.confirmPassword && (
            <motion.p
              className="text-red-400 text-sm mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {errors.confirmPassword.message}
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
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p className="text-gray-400 text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-amber-400 hover:underline">
            Log in
          </Link>
        </p>
      </motion.form>
    </AnimatePresence>
  );
};

export default SignupForm;
