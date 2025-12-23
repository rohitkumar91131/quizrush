"use client";
import React from "react";
import { signIn } from "next-auth/react";
import { Zap } from "lucide-react";

function Auth() {
  // Google Login Handler
  const handleGoogleLogin = () => {
    signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-50 font-sans">
      

      <div className="absolute top-[-20%] left-[-20%] w-[500px] h-[500px] bg-purple-300/60 rounded-full filter blur-3xl animate-blob pointer-events-none"></div>
      <div className="absolute top-[-10%] right-[-20%] w-[400px] h-[400px] bg-cyan-300/60 rounded-full filter blur-3xl animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-blue-300/60 rounded-full filter blur-3xl animate-blob animation-delay-4000 pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-10%] w-[300px] h-[300px] bg-yellow-200/60 rounded-full filter blur-3xl animate-blob animation-delay-6000 pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md px-4 ">
        <div className="bg-white/70 backdrop-blur-xl border border-white/50 shadow-2xl shadow-purple-500/10 rounded-[2.5rem] p-10 w-full text-center">
          
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-tr from-purple-500 to-blue-500 p-4 rounded-full shadow-lg shadow-purple-500/30 animate-pulse">
              <Zap className="text-white w-10 h-10 fill-current" />
            </div>
          </div>
          
          {/* Title Text - Ab Dark Gradient hai */}
          <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-purple-700 via-blue-600 to-cyan-600 mb-3 tracking-tight">
            Quiz Rush
          </h2>
          {/* Subtitle Dark Gray */}
          <p className="text-gray-600 font-medium text-base mb-10">
            Compete, Learn, and Win! ⚡
          </p>

          {/* --- Google Button (Thoda sa shadow enhance kiya) --- */}
          <button
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-4 bg-white text-gray-800 border-2 border-gray-100 font-bold text-lg py-4 px-6 rounded-2xl shadow-md hover:shadow-xl hover:border-purple-100 transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
          >
            {/* Google SVG Icon */}
            <svg className="w-7 h-7" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Continue with Google
          </button>

          <p className="text-gray-400 font-medium text-xs mt-8">
            Secure login powered by Google.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;