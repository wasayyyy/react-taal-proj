import React from "react";
import SignupForm from "../components/SignUpForm";

const SignupPage = () => {
  const handleSignup = (data) => {
    console.log("Signup attempt:", data);
    // 🔥 Replace with Firebase/Supabase registration later
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 flex items-center justify-center">
      <SignupForm onSubmit={handleSignup} />
    </div>
  );
};

export default SignupPage;
