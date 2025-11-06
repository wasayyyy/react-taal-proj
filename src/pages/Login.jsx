import React from "react";
import LoginForm from "../components/LoginForm";

const LoginPage = () => {
  const handleLogin = (data) => {
    console.log("Login attempt:", data);
    // 🔥 Replace with Firebase/Supabase auth later
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 flex items-center justify-center">
      <LoginForm onSubmit={handleLogin} />
    </div>
  );
};

export default LoginPage;
