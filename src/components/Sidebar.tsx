"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, FolderOpen, Key, BarChart3, Settings, CreditCard, ChevronLeft, Zap, LogOut, ExternalLink } from "lucide-react";
import { UpgradeBanner } from "@/components/UpgradeBanner";
import { signOut } from "next-auth/react";

const NAV = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", href: "/dashboard/projects", icon: FolderOpen },
  { label: "API Keys", href: "/dashboard/api-keys", icon: Key },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3, badge: "New" },
];
const BOTTOM_NAV = [
  { label: "Billing", href: "/dashboard/settings/billing", icon: CreditCard },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

interface SidebarProps { collapsed: boolean; onToggle: () => void; user?: { name?: string | null; email?: string | null; plan?: string }; }

export function Sidebar({ collapsed, onToggle, user }: SidebarProps) {
  const pathname = usePathname();
  const isActive = (href: string) => href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(href);

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative flex flex-col h-screen shrink-0 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0c0c12 0%, #080810 100%)", borderRight: "1px solid rgba(255,255,255,0.05)" }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(16,185,129,0.25), transparent)" }} />

      {/* Logo */}
      <div className="flex items-center h-16 px-4 shrink-0 relative">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #10b981, #14b8a6)", boxShadow: "0 0 20px rgba(16,185,129,0.4)" }}>
            <Zap className="w-4 h-4 text-white" fill="white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
                className="font-black text-white text-lg tracking-tighter whitespace-nowrap">
                LaunchKit
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <button onClick={onToggle}
          className="absolute right-3 w-6 h-6 rounded-md flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/[0.08] transition-all duration-150"
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <ChevronLeft className="w-3.5 h-3.5" />
          </motion.div>
        </button>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto overflow-x-hidden">
        {NAV.map((item, i) => {
          const active = isActive(item.href);
          return (
            <motion.div key={item.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
              <Link href={item.href}
                className="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-150"
                style={{ background: active ? "rgba(16,185,129,0.1)" : "transparent", border: active ? "1px solid rgba(16,185,129,0.18)" : "1px solid transparent" }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "transparent"; }}}
              >
                {active && <motion.div layoutId="nav-active" className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r-full bg-emerald-500" />}
                <item.icon style={{ width: 17, height: 17, color: active ? "#10b981" : "rgba(255,255,255,0.4)", flexShrink: 0 }} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center justify-between flex-1 overflow-hidden">
                      <span className="text-sm font-medium whitespace-nowrap" style={{ color: active ? "#10b981" : "rgba(255,255,255,0.65)" }}>{item.label}</span>
                      {(item as any).badge && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">{(item as any).badge}</span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>
          );
        })}

        <div className="my-2 mx-1 h-px bg-white/[0.05]" />

        {BOTTOM_NAV.map(item => {
          const active = isActive(item.href);
          return (
            <Link key={item.href} href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-150"
              style={{ background: active ? "rgba(16,185,129,0.08)" : "transparent", border: "1px solid transparent" }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = "transparent"; }}
            >
              <item.icon style={{ width: 17, height: 17, color: active ? "#10b981" : "rgba(255,255,255,0.35)", flexShrink: 0 }} />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-sm font-medium whitespace-nowrap" style={{ color: active ? "#10b981" : "rgba(255,255,255,0.5)" }}>
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Upgrade banner */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-3 pb-3">
            <UpgradeBanner />
          </motion.div>
        )}
      </AnimatePresence>

      {/* User */}
      <div className="px-3 pb-4 pt-2 border-t border-white/[0.05]">
        <div className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-white/[0.03] group">
          <div className="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-black text-white" style={{ background: "linear-gradient(135deg, #10b981, #14b8a6)" }}>
            {user?.name?.[0]?.toUpperCase() ?? "U"}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-white/85 truncate">{user?.name ?? "User"}</p>
                <p className="text-[11px] text-white/35 truncate">{user?.plan ?? "FREE"} Plan</p>
              </motion.div>
            )}
          </AnimatePresence>
          {!collapsed && (
            <button onClick={() => signOut({ callbackUrl: "/login" })} className="text-white/20 hover:text-white/50 transition-colors opacity-0 group-hover:opacity-100">
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
