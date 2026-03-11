"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, BarChart3, Globe, Zap, Clock, Users, AlertCircle } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const RANGES = ["24h", "7d", "30d", "90d"];

const ENDPOINTS = [
  { path: "/api/v1/users", calls: 48200, p99: "124ms", errors: "0.2%", trend: 12 },
  { path: "/api/v1/projects", calls: 31500, p99: "89ms", errors: "0.1%", trend: 8 },
  { path: "/api/v1/analytics", calls: 18900, p99: "340ms", errors: "0.5%", trend: -3 },
  { path: "/api/v1/billing", calls: 9200, p99: "210ms", errors: "0.0%", trend: 15 },
  { path: "/api/v1/webhooks", calls: 4100, p99: "55ms", errors: "1.2%", trend: -8 },
];

const COUNTRIES = [
  { name: "United States", pct: 42, calls: 39900 },
  { name: "Germany", pct: 18, calls: 17100 },
  { name: "United Kingdom", pct: 12, calls: 11400 },
  { name: "France", pct: 9, calls: 8550 },
  { name: "Canada", pct: 7, calls: 6650 },
  { name: "Other", pct: 12, calls: 11400 },
];

const HOURLY = [12,18,24,32,28,19,15,22,38,52,61,58,54,49,55,63,71,68,55,42,33,26,18,14];
const DAILY_REV = [320,480,420,560,640,580,720,850,790,910,840,960,1020,880,940,1100,980,1050,1200,1150,1080,1300,1240,1180,1350,1290,1410,1520,1380,1460];

function HourlyBar({ value, max, hour }: { value: number; max: number; hour: number }) {
  const pct = (value / max) * 100;
  return (
    <div className="flex flex-col items-center gap-1 flex-1">
      <div className="w-full flex flex-col justify-end rounded-sm overflow-hidden" style={{ height: 80 }}>
        <motion.div
          initial={{ height: 0 }} animate={{ height: `${pct}%` }}
          transition={{ duration: 0.6, delay: hour * 0.02 }}
          className="w-full rounded-sm"
          style={{ background: pct > 70 ? "#10b981" : pct > 40 ? "rgba(16,185,129,0.5)" : "rgba(255,255,255,0.08)" }}
        />
      </div>
      {hour % 6 === 0 && <span className="text-[9px] text-white/25">{hour}:00</span>}
    </div>
  );
}

function StatTile({ label, value, sub, icon: Icon, color = "#10b981", trend }: any) {
  return (
    <div className="rounded-xl p-4 bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.09] transition-all">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] text-white/35 uppercase tracking-wider">{label}</span>
        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${color}15` }}>
          <Icon className="w-3.5 h-3.5" style={{ color }} />
        </div>
      </div>
      <p className="text-2xl font-black tracking-tighter text-white/90">{value}</p>
      {sub && <p className="text-xs text-white/35 mt-0.5">{sub}</p>}
      {trend !== undefined && (
        <div className="flex items-center gap-1 mt-1.5">
          {trend >= 0 ? <TrendingUp className="w-3 h-3 text-emerald-400" /> : <TrendingDown className="w-3 h-3 text-red-400" />}
          <span className="text-[11px] font-semibold" style={{ color: trend >= 0 ? "#10b981" : "#ef4444" }}>{Math.abs(trend)}%</span>
          <span className="text-[11px] text-white/25">vs last period</span>
        </div>
      )}
    </div>
  );
}

export default function AnalyticsPage() {
  const [range, setRange] = useState("30d");
  const maxH = Math.max(...HOURLY);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="emerald">New</Badge>
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-white/95">Analytics</h1>
          <p className="text-sm text-white/40 mt-1">Deep insights into your API usage and performance</p>
        </div>
        {/* Range picker */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.06]">
          {RANGES.map(r => (
            <button key={r} onClick={() => setRange(r)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150"
              style={{ background: range === r ? "rgba(16,185,129,0.15)" : "transparent", color: range === r ? "#10b981" : "rgba(255,255,255,0.4)", border: range === r ? "1px solid rgba(16,185,129,0.2)" : "1px solid transparent" }}
            >{r}</button>
          ))}
        </div>
      </div>

      {/* Summary tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatTile label="Total Requests" value="95.1K" sub="last 30 days" icon={Zap} color="#10b981" trend={22} />
        <StatTile label="Avg Response" value="147ms" sub="p50 latency" icon={Clock} color="#818cf8" trend={-8} />
        <StatTile label="Error Rate" value="0.38%" sub="5xx errors" icon={AlertCircle} color="#f59e0b" trend={-15} />
        <StatTile label="Unique Consumers" value="284" sub="unique API consumers" icon={Users} color="#2dd4bf" trend={11} />
      </div>

      {/* Hourly traffic */}
      <Card>
        <CardHeader>
          <CardTitle sub="Requests per hour · today">Hourly Traffic</CardTitle>
        </CardHeader>
        <div className="flex items-end gap-0.5 w-full">
          {HOURLY.map((v, i) => <HourlyBar key={i} value={v} max={maxH} hour={i} />)}
        </div>
        <div className="flex items-center justify-between mt-3 text-xs text-white/25">
          <span>Peak: {Math.max(...HOURLY)}K req at 16:00</span>
          <span>Total today: {HOURLY.reduce((a, b) => a + b, 0)}K requests</span>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top Endpoints */}
        <Card>
          <CardHeader>
            <CardTitle sub="By request volume">Top Endpoints</CardTitle>
          </CardHeader>
          <div className="space-y-2">
            {ENDPOINTS.map((e, i) => (
              <motion.div key={e.path} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/[0.03] transition-all">
                <span className="text-[11px] text-white/25 w-4 shrink-0">{i + 1}</span>
                <code className="text-xs text-white/60 flex-1 truncate">{e.path}</code>
                <div className="flex items-center gap-3 text-[11px] shrink-0">
                  <span className="text-white/40">{(e.calls / 1000).toFixed(1)}K</span>
                  <span className="text-white/30">{e.p99}</span>
                  <Badge variant={parseFloat(e.errors) > 0.5 ? "amber" : "emerald"}>{e.errors}</Badge>
                  <div className="flex items-center gap-0.5">
                    {e.trend >= 0 ? <TrendingUp className="w-3 h-3 text-emerald-400" /> : <TrendingDown className="w-3 h-3 text-red-400" />}
                    <span style={{ color: e.trend >= 0 ? "#10b981" : "#ef4444" }}>{Math.abs(e.trend)}%</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Geographic */}
        <Card>
          <CardHeader>
            <CardTitle sub="By country"><div className="flex items-center gap-2"><Globe className="w-4 h-4 text-white/40" /> Geographic Split</div></CardTitle>
          </CardHeader>
          <div className="space-y-3">
            {COUNTRIES.map((c, i) => (
              <motion.div key={c.name} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-white/65">{c.name}</span>
                  <div className="flex items-center gap-2 text-white/35">
                    <span>{c.calls.toLocaleString()}</span>
                    <span className="font-semibold text-white/60">{c.pct}%</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${c.pct}%` }} transition={{ duration: 0.8, delay: 0.3 + i * 0.07 }}
                    className="h-full rounded-full"
                    style={{ background: i === 0 ? "#10b981" : i === 1 ? "#818cf8" : i === 2 ? "#2dd4bf" : i === 3 ? "#f59e0b" : "rgba(255,255,255,0.2)" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
