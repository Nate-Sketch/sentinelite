
"use client";

import { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    alert("Login interface working! Authentication will be connected later.");
  }

  return (
    <main className="min-h-screen bg-[#080D19] text-white flex items-center justify-center px-6 py-12 relative overflow-hidden">

      {/* Background effects */}
      <div className="absolute top-[-150px] left-[-100px] w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-150px] right-[-100px] w-96 h-96 bg-violet-600/20 blur-[120px] rounded-full" />

      <div className="relative z-10 w-full max-w-md">

        {/* Branding */}
        <div className="text-center mb-10">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center mb-5">
            <span className="text-3xl">◈</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Sentinel<span className="text-blue-400">Lite</span>
          </h1>

          <p className="text-slate-500 text-sm mt-2">
            Security Monitoring Platform
          </p>
        </div>

        {/* Login card */}
        <div className="bg-[#111827]/90 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">

          <div className="mb-8">
            <h2 className="text-2xl font-semibold">
              Welcome back
            </h2>

            <p className="text-slate-400 text-sm mt-2">
              Sign in to access your security dashboard.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="text-sm text-slate-300 block mb-2">
                Email address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#080D19] border border-slate-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition"
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm text-slate-300">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full bg-[#080D19] border border-slate-700 rounded-xl px-4 py-3 pr-20 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-400">
                <input
                  type="checkbox"
                  className="accent-blue-500"
                />
                Remember me
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl py-3 transition shadow-lg shadow-blue-600/20"
            >
              Sign in
            </button>

          </form>

          <div className="mt-8 pt-6 border-t border-slate-800 text-center text-sm">
            <span className="text-slate-400">
              Don't have an account?
            </span>

            <a
              href="/register"
              className="text-blue-400 hover:text-blue-300 ml-1 font-medium"
            >
              Create account
            </a>
          </div>

        </div>

        <p className="text-center text-xs text-slate-600 mt-8">
          Protected by SentinelLite security infrastructure.
        </p>

      </div>
    </main>
  );
}
