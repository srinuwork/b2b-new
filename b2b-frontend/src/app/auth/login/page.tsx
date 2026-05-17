"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLogin() {
    setIsLoading(true);
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.ok) {
        window.location.href = "/admin/dashboard";
      } else {
        alert("Invalid credentials");
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex items-start justify-center min-h-screen bg-slate-50 p-6 pt-32">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-slate-200 w-full max-w-md border border-slate-100">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-orange-500 rounded-2xl mx-auto mb-6 shadow-lg shadow-orange-500/20 flex items-center justify-center text-white">
             <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
          </div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Welcome Back</h1>
          <p className="text-slate-500 mt-2 font-medium">Please enter your details to sign in</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Email Address</label>
            <input
              type="email"
              placeholder="admin@gmail.com"
              className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-orange-500 focus:bg-white transition-all outline-none text-slate-900 font-medium placeholder:text-slate-300"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2 ml-1">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl focus:border-orange-500 focus:bg-white transition-all outline-none text-slate-900 font-medium placeholder:text-slate-300"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            onClick={handleLogin}
            disabled={isLoading}
            className={`
              w-full py-5 rounded-[1.5rem] font-black text-lg transition-all duration-300
              flex items-center justify-center gap-3 mt-4
              ${isLoading 
                ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                : "bg-orange-500 text-white hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30 active:scale-[0.97] shadow-lg shadow-orange-500/20"}
            `}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-6 w-6 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

