"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Waves, Loader2, Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

export default function AdminLoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success("Welcome back!");
      router.push("/admin");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Login failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <Toaster position="top-center" toastOptions={{ style: { background: "#1a1a1a", color: "#F8F4E9", border: "1px solid rgba(255,255,255,0.1)" } }} />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest-green/10 via-charcoal to-charcoal" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-sun-yellow/5 rounded-full blur-3xl" />

      {/* Nature decoration */}
      {["🌿", "🍃", "🌊", "🌿"].map((emoji, i) => (
        <div
          key={i}
          className="absolute text-3xl opacity-10 pointer-events-none"
          style={{
            left: `${10 + i * 25}%`,
            top: `${15 + (i % 2) * 60}%`,
            animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.7}s`,
          }}
        >
          {emoji}
        </div>
      ))}

      {/* Card */}
      <div className="relative z-10 w-full max-w-sm">
        <div className="glass-card p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-sun-yellow rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-yellow-glow">
              <Waves className="w-7 h-7 text-charcoal" />
            </div>
            <h1 className="font-display font-bold text-2xl text-cream">Admin Portal</h1>
            <p className="text-cream/40 text-sm mt-1">Kithulgala Rafting Adventures</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-cream/60 text-sm mb-1.5 block">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@kithulgalarafting.com"
                required
                className="input-field"
              />
            </div>
            <div>
              <label className="text-cream/60 text-sm mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="input-field pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cream/30 hover:text-cream/60 transition-colors"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center mt-2"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="river-divider mt-6" />
          <p className="text-center text-cream/20 text-xs">
            Restricted access — authorized personnel only
          </p>
        </div>
      </div>
    </div>
  );
}
