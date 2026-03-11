"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, User, Mail, Lock, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const strength = [password.length >= 8, /[A-Z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
  const strengthColor = ["#ef4444", "#f59e0b", "#f59e0b", "#10b981", "#10b981"][strength];
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][strength];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    window.location.href = "/dashboard";
  };

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center mb-8">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background: "linear-gradient(135deg, #10b981, #14b8a6)", boxShadow: "0 0 30px rgba(16,185,129,0.4)" }}>
          <Zap className="w-6 h-6 text-white" fill="white" />
        </div>
        <h1 className="text-2xl font-black tracking-tighter text-white/95">Create your account</h1>
        <p className="text-sm text-white/40 mt-1">Start shipping faster with LaunchKit</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="rounded-2xl p-6 border border-white/[0.07] bg-[#0c0c12]">
        {/* Features */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          {["Free forever plan", "No credit card", "Setup in 5 min"].map(f => (
            <div key={f} className="flex items-center gap-1.5 text-[11px] text-white/45">
              <Check className="w-3 h-3 text-emerald-400 shrink-0" />
              {f}
            </div>
          ))}
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <Input label="Full Name" placeholder="John Smith" value={name} onChange={e => setName(e.target.value)} icon={<User className="w-3.5 h-3.5" />} required />
          <Input label="Email" type="email" placeholder="john@company.com" value={email} onChange={e => setEmail(e.target.value)} icon={<Mail className="w-3.5 h-3.5" />} required />
          <div className="space-y-1.5">
            <Input label="Password" type="password" placeholder="Min. 8 characters" value={password} onChange={e => setPassword(e.target.value)} icon={<Lock className="w-3.5 h-3.5" />} required />
            {password && (
              <div className="space-y-1">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="flex-1 h-1 rounded-full transition-all duration-300" style={{ background: i <= strength ? strengthColor : "rgba(255,255,255,0.08)" }} />
                  ))}
                </div>
                <p className="text-[11px]" style={{ color: strengthColor }}>{strengthLabel}</p>
              </div>
            )}
          </div>

          <Button variant="emerald" type="submit" className="w-full" loading={loading} size="lg">Create Free Account</Button>
        </form>

        <p className="text-center text-[11px] text-white/30 mt-4">
          By signing up, you agree to our{" "}
          <a href="/terms" className="text-white/50 hover:text-white/70 underline">Terms</a> and{" "}
          <a href="/privacy" className="text-white/50 hover:text-white/70 underline">Privacy Policy</a>
        </p>

        <p className="text-center text-xs text-white/35 mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-emerald-400 hover:text-emerald-300 transition-colors">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
