"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { CreditCard, Zap, Check, ArrowUpRight, Download, Receipt, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";

const INVOICES = [
  { id: "INV-2024-003", date: "Mar 1, 2024", amount: "$29.00", status: "Paid", plan: "PRO Monthly" },
  { id: "INV-2024-002", date: "Feb 1, 2024", amount: "$29.00", status: "Paid", plan: "PRO Monthly" },
  { id: "INV-2024-001", date: "Jan 1, 2024", amount: "$29.00", status: "Paid", plan: "PRO Monthly" },
  { id: "INV-2023-012", date: "Dec 1, 2023", amount: "$29.00", status: "Paid", plan: "PRO Monthly" },
];

const PLANS = [
  {
    id: "free", name: "Free", price: "$0", period: "/forever", badge: null,
    features: ["3 projects", "1,000 API calls/month", "Community support", "Basic analytics"],
    current: false,
  },
  {
    id: "pro", name: "PRO", price: "$29", period: "/month", badge: "Current Plan",
    features: ["Unlimited projects", "100,000 API calls/month", "Priority support", "Advanced analytics", "Custom domains", "Webhook support"],
    current: true,
  },
  {
    id: "enterprise", name: "Enterprise", price: "Custom", period: "", badge: null,
    features: ["Everything in PRO", "Dedicated infrastructure", "SLA guarantee", "Custom contracts", "SSO / SAML", "24/7 support"],
    current: false,
  },
];

function UsageBar({ label, used, total, color = "#10b981" }: { label: string; used: number; total: number; color?: string }) {
  const pct = Math.min((used / total) * 100, 100);
  const warn = pct > 80;
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-white/60">{label}</span>
        <span className="text-white/40">{used.toLocaleString()} / {total === -1 ? "∞" : total.toLocaleString()}</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: total === -1 ? "5%" : `${pct}%` }}
          transition={{ duration: 0.8 }} className="h-full rounded-full"
          style={{ background: warn ? "#f59e0b" : color }} />
      </div>
      {warn && total !== -1 && <p className="text-[10px] text-amber-400 mt-1">⚠ Over 80% used. Consider upgrading.</p>}
    </div>
  );
}

export default function BillingPage() {
  const [annual, setAnnual] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handlePortal = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    toast("Opening billing portal...", "info");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tighter text-white/95">Billing</h1>
        <p className="text-sm text-white/40 mt-1">Manage your subscription and payment details</p>
      </div>

      {/* Current plan summary */}
      <Card glow>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #10b981, #14b8a6)", boxShadow: "0 0 20px rgba(16,185,129,0.3)" }}>
              <Zap className="w-5 h-5 text-white" fill="white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white/90">PRO Plan</h2>
                <Badge variant="emerald">Active</Badge>
              </div>
              <p className="text-xs text-white/40 mt-0.5">Renews Apr 1, 2024 · $29.00/month</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm">Cancel Plan</Button>
            <Button variant="ghost" size="sm" loading={loading} onClick={handlePortal} icon={<ArrowUpRight className="w-3.5 h-3.5" />}>Manage Billing</Button>
          </div>
        </div>

        {/* Usage */}
        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.05] space-y-4">
          <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">Current Usage · March 2024</p>
          <UsageBar label="API Calls" used={84700} total={100000} />
          <UsageBar label="Projects" used={3} total={-1} />
          <UsageBar label="Storage" used={1.2} total={10} color="#818cf8" />
        </div>

        {/* Payment method */}
        <div className="flex items-center gap-3 mt-4 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
          <div className="w-10 h-7 rounded bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
            <CreditCard className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-white/75">Visa ending in <strong>4242</strong></p>
            <p className="text-xs text-white/35">Expires 12/2026</p>
          </div>
          <Button variant="ghost" size="sm">Update</Button>
        </div>
      </Card>

      {/* Plan picker */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-white/90">Available Plans</h2>
          {/* Annual toggle */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">Monthly</span>
            <button onClick={() => setAnnual(!annual)}
              className="relative w-10 rounded-full transition-all"
              style={{ background: annual ? "#10b981" : "rgba(255,255,255,0.1)", height: 22, width: 40 }}>
              <motion.div animate={{ x: annual ? 20 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute bg-white rounded-full shadow"
                style={{ width: 17, height: 17, top: 2.5 }} />
            </button>
            <span className="text-xs text-white/40">Annual <span className="text-emerald-400">-20%</span></span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANS.map((plan, i) => (
            <motion.div key={plan.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className={`rounded-2xl p-5 border transition-all duration-200 ${plan.current ? "border-emerald-500/30 bg-emerald-500/[0.04]" : "border-white/[0.06] bg-white/[0.02] hover:border-white/10"}`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-1">{plan.name}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black tracking-tighter text-white/95">
                      {plan.price === "Custom" ? "Custom" : annual && plan.price !== "$0" ? `$${parseInt(plan.price.slice(1)) * 0.8 * 12}` : plan.price}
                    </span>
                    {plan.period && <span className="text-xs text-white/35">{annual && plan.price !== "$0" && plan.price !== "Custom" ? "/year" : plan.period}</span>}
                  </div>
                </div>
                {plan.badge && <Badge variant="emerald">{plan.badge}</Badge>}
              </div>

              <ul className="space-y-2 mb-5">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs text-white/55">
                    <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center shrink-0">
                      <Check className="w-2 h-2 text-emerald-400" strokeWidth={3} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              {plan.current ? (
                <div className="text-center text-xs text-emerald-400/70 py-2">✓ Current plan</div>
              ) : (
                <Button variant={plan.id === "enterprise" ? "outline" : "emerald"} className="w-full" size="sm"
                  onClick={() => toast(plan.id === "enterprise" ? "Contact sales team" : `Switching to ${plan.name}...`, "info")}>
                  {plan.id === "enterprise" ? "Contact Sales" : plan.price === "$0" ? "Downgrade" : "Upgrade"}
                </Button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Invoices */}
      <Card>
        <CardHeader>
          <CardTitle sub="Your payment history">Invoices</CardTitle>
          <Button variant="ghost" size="sm" icon={<Download className="w-3.5 h-3.5" />}>Download All</Button>
        </CardHeader>
        <div className="space-y-2">
          {INVOICES.map((inv, i) => (
            <motion.div key={inv.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.06 }}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.03] transition-all">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0">
                <Receipt className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white/75">{inv.plan}</p>
                <p className="text-xs text-white/30">{inv.date} · {inv.id}</p>
              </div>
              <span className="text-sm font-semibold text-white/70">{inv.amount}</span>
              <Badge variant="emerald">{inv.status}</Badge>
              <button className="text-white/25 hover:text-white/60 transition-colors"><Download className="w-3.5 h-3.5" /></button>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
}
