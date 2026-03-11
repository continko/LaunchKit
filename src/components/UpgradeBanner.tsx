"use client";
import { motion } from "framer-motion";
import { Zap, ArrowRight, Check } from "lucide-react";
import { useState } from "react";

export function UpgradeBanner() {
  const [hovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}
      className="relative rounded-2xl overflow-hidden cursor-pointer"
      style={{ border: "1px solid rgba(16,185,129,0.2)" }}
      whileHover={{ scale: 1.01 }}
    >
      {/* Gradient BG */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.12) 0%, rgba(20,184,166,0.08) 100%)" }} />
      {/* Top shimmer */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.5), transparent)" }} />

      <div className="relative p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)", boxShadow: "0 0 15px rgba(16,185,129,0.4)" }}>
            <Zap className="w-3.5 h-3.5 text-white" fill="white" />
          </div>
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider">Upgrade to PRO</span>
        </div>

        <p className="text-xs text-white/50 mb-3 leading-relaxed">
          Unlock unlimited projects, 100K API calls/mo and priority support.
        </p>

        <div className="space-y-1.5 mb-4">
          {["Unlimited projects", "100K API calls/mo", "Priority support"].map(f => (
            <div key={f} className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <Check className="w-2 h-2 text-emerald-400" strokeWidth={3} />
              </div>
              <span className="text-[11px] text-white/50">{f}</span>
            </div>
          ))}
        </div>

        <motion.a href="/pricing"
          className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)" }}
          whileTap={{ scale: 0.97 }}
        >
          <motion.span className="absolute inset-0 bg-white/0" animate={{ backgroundColor: hovered ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0)" }} />
          <span>Get PRO — $29/mo</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </motion.a>
      </div>
    </motion.div>
  );
}
