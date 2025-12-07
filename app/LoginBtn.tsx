"use client";

import { LogIn } from "lucide-react";
import { signIn } from "next-auth/react";
import Image from "next/image";

export default function LoginBtn() {
  const handleLogin = async () => {
    try {
      console.log("Attempting Google sign-in...");
      await signIn("google", { 
        callbackUrl: "/./app/dashboard",
        redirect: true 
      });
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <button
      onClick={handleLogin}
      className="w-full flex items-center justify-center gap-3 p-4 bg-white border border-gray-300 rounded-xl hover:border-blue-400 hover:shadow-md transition-all duration-200 group"
    >
      <div className="relative">
        <Image 
          src="/googleIcon.png" 
          alt="Google" 
          width={24} 
          height={24}
          className="w-6 h-6"
        />
      </div>
      <span className="text-lg font-medium text-gray-700 group-hover:text-gray-900">
        Continuar com Google
      </span>
      <LogIn className="w-5 h-5 text-gray-400 group-hover:text-blue-500 ml-auto" />
    </button>
  );
}