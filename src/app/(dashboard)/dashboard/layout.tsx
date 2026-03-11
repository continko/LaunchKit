"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Bell, Search, ExternalLink } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";

function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-white/[0.05] shrink-0" style={{ background: "rgba(5,5,8,0.85)", backdropFilter: "blur(12px)" }}>
      <div className="flex items-center gap-2.5 flex-1 max-w-sm">
        <div className="flex items-center gap-2 rounded-xl px-3 py-2 flex-1 bg-white/[0.04] border border-white/[0.07] transition-all focus-within:border-emerald-500/30">
          <Search className="w-3.5 h-3.5 text-white/25 shrink-0" />
          <input type="text" placeholder="Search... ⌘K" className="bg-transparent text-sm outline-none flex-1 text-white/75 placeholder:text-white/20" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <a href="https://docs.launchkit.dev" target="_blank" rel="noreferrer"
          className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07] text-white/45 hover:text-white/70 transition-all">
          <ExternalLink className="w-3 h-3" /> Docs
        </a>
        <button className="relative w-9 h-9 rounded-xl flex items-center justify-center bg-white/[0.04] border border-white/[0.07] hover:bg-white/[0.07] transition-all">
          <Bell className="w-4 h-4 text-white/45" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ boxShadow: "0 0 6px #10b981" }} />
        </button>
      </div>
    </header>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const mockUser = { name: "John Smith", plan: "PRO" };

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#050508" }}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} user={mockUser} />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto relative">
          <div className="fixed inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 40% at 60% -10%, rgba(16,185,129,0.04) 0%, transparent 70%)" }} />
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="relative z-10 p-6">
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
