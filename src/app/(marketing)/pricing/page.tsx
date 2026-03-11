"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Zap, HelpCircle, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";

const PLANS = [
  {
    id: "free", name: "Free", monthlyPrice: 0, yearlyPrice: 0,
    description: "Perfect to get started",
    features: [
      "3 projects", "1,000 API calls/month", "Basic analytics dashboard",
      "2 team members", "Community support", "Standard rate limits",
    ],
    cta: "Get Started Free", href: "/register", highlight: false,
  },
  {
    id: "pro", name: "PRO", monthlyPrice: 29, yearlyPrice: 279,
    description: "For growing SaaS products",
    badge: "Most Popular",
    features: [
      "Unlimited projects", "100,000 API calls/month", "Advanced analytics + exports",
      "Unlimited team members", "Priority support (24h)", "Custom domains",
      "Webhook integrations", "Higher rate limits",
    ],
    cta: "Start PRO Trial", href: "/register?plan=pro", highlight: true,
  },
  {
    id: "enterprise", name: "Enterprise", monthlyPrice: null, yearlyPrice: null,
    description: "For scale-up teams",
    features: [
      "Everything in PRO", "Dedicated infrastructure", "99.99% SLA guarantee",
      "SSO / SAML auth", "Custom contracts & billing", "24/7 dedicated support",
      "Custom rate limits", "On-premise option",
    ],
    cta: "Contact Sales", href: "mailto:sales@launchkit.dev", highlight: false,
  },
];

const FAQS = [
  { q: "Can I change plans at any time?", a: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and are prorated." },
  { q: "What payment methods do you accept?", a: "We accept all major credit cards (Visa, Mastercard, Amex) through Stripe. Enterprise plans can be invoiced." },
  { q: "Is there a free trial for PRO?", a: "Yes! PRO comes with a 14-day free trial. No credit card required to start." },
  { q: "What happens when I hit my API limit?", a: "We'll notify you at 80% usage. Once you hit the limit, requests return 429 Too Many Requests until the next billing cycle." },
  { q: "Can I export my data?", a: "Absolutely. PRO and Enterprise plans include full data exports in JSON, CSV, and other formats." },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen" style={{ background: "#050508" }}>
      {/* Header */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/[0.05]">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #10b981, #14b8a6)", boxShadow: "0 0 15px rgba(16,185,129,0.3)" }}>
            <Zap className="w-4 h-4 text-white" fill="white" />
          </div>
          <span className="font-black text-white text-lg tracking-tighter">LaunchKit</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-white/50 hover:text-white/80 transition-colors">Sign in</Link>
          <Button variant="emerald" size="sm" href="/register">Get started free</Button>
        </div>
      </nav>

      {/* Hero */}
      <div className="text-center pt-20 pb-12 px-4 relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(16,185,129,0.08), transparent 70%)" }} />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs font-semibold text-emerald-400 mb-6">
            <Star className="w-3 h-3" fill="currentColor" /> Simple, transparent pricing
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white/95 mb-4">
            Start free.<br />
            <span className="text-gradient">Scale when ready.</span>
          </h1>
          <p className="text-lg text-white/45 max-w-md mx-auto mb-8">
            No hidden fees. No surprise bills. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
            <button onClick={() => setAnnual(false)}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{ background: !annual ? "rgba(16,185,129,0.15)" : "transparent", color: !annual ? "#10b981" : "rgba(255,255,255,0.4)" }}>
              Monthly
            </button>
            <button onClick={() => setAnnual(true)}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2"
              style={{ background: annual ? "rgba(16,185,129,0.15)" : "transparent", color: annual ? "#10b981" : "rgba(255,255,255,0.4)" }}>
              Annual
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/25">-20%</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Pricing cards */}
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <motion.div key={plan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 border transition-all duration-200 ${plan.highlight
                ? "border-emerald-500/30 bg-emerald-500/[0.04]"
                : "border-white/[0.06] bg-white/[0.02]"}`}
            >
              {plan.highlight && (
                <div className="absolute -top-px left-0 right-0 h-px rounded-t-2xl" style={{ background: "linear-gradient(90deg, transparent, #10b981, transparent)" }} />
              )}
              {(plan as any).badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full text-white" style={{ background: "linear-gradient(135deg, #10b981, #14b8a6)" }}>{(plan as any).badge}</span>
                </div>
              )}

              <div className="mb-5">
                <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">{plan.name}</p>
                <div className="flex items-baseline gap-1 mb-1">
                  {plan.monthlyPrice === null ? (
                    <span className="text-3xl font-black tracking-tighter text-white/95">Custom</span>
                  ) : (
                    <>
                      <span className="text-3xl font-black tracking-tighter text-white/95">
                        ${annual ? Math.round((plan.yearlyPrice ?? 0) / 12) : plan.monthlyPrice}
                      </span>
                      <span className="text-sm text-white/35">/month</span>
                    </>
                  )}
                </div>
                {annual && plan.yearlyPrice !== null && plan.yearlyPrice !== 0 && (
                  <p className="text-xs text-emerald-400">${plan.yearlyPrice}/year · save ${plan.monthlyPrice! * 12 - plan.yearlyPrice!}</p>
                )}
                <p className="text-xs text-white/40 mt-1">{plan.description}</p>
              </div>

              <ul className="space-y-2.5 mb-6">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/60">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-emerald-400" strokeWidth={3} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>

              <a href={plan.href}>
                <Button variant={plan.highlight ? "emerald" : "outline"} className="w-full" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                  {plan.cta}
                </Button>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Trust signals */}
        <div className="flex items-center justify-center gap-8 mt-12 flex-wrap">
          {["No credit card required", "14-day free trial", "Cancel anytime", "GDPR compliant"].map(t => (
            <div key={t} className="flex items-center gap-2 text-xs text-white/35">
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              {t}
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className="mt-20 max-w-2xl mx-auto">
          <h2 className="text-2xl font-black tracking-tighter text-white/90 text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <motion.div key={i} layout className="rounded-xl border border-white/[0.06] overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-white/75 hover:text-white/90 hover:bg-white/[0.02] transition-all">
                  <span>{faq.q}</span>
                  <HelpCircle className="w-4 h-4 text-white/30 shrink-0 ml-4" />
                </button>
                {openFaq === i && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-5 pb-4 text-sm text-white/45 leading-relaxed border-t border-white/[0.04]" style={{ paddingTop: 12 }}>
                    {faq.a}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
