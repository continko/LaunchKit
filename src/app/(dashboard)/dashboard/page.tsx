"use client";
import { motion } from "framer-motion";
import { TrendingUp, Users, Zap, ArrowUpRight, ArrowDownRight, Activity, Download, MoreHorizontal, RefreshCw } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const STATS = [
  { title: "Monthly Revenue", value: "$12,840", change: 18.2, icon: TrendingUp, color: "#10b981", sub: "$2,340 this week" },
  { title: "Active Users", value: "2,391", change: 7.4, icon: Users, color: "#818cf8", sub: "+47 today" },
  { title: "API Usage", value: "847K", change: -3.1, icon: Zap, color: "#f59e0b", sub: "84.7% of limit" },
];

const CHART_DATA = [
  { m: "Jul", r: 4200 }, { m: "Aug", r: 5800 }, { m: "Sep", r: 5200 },
  { m: "Oct", r: 7100 }, { m: "Nov", r: 8900 }, { m: "Dec", r: 7600 },
  { m: "Jan", r: 9800 }, { m: "Feb", r: 11200 }, { m: "Mar", r: 12840 },
];

const ACTIVITY = [
  { event: "New PRO subscription", user: "alex@startup.io", time: "2m ago", type: "success" },
  { event: "API limit warning (80%)", user: "dev@acme.com", time: "14m ago", type: "amber" },
  { event: "New project created", user: "mike@builder.dev", time: "1h ago", type: "blue" },
  { event: "Payment failed", user: "john@example.com", time: "3h ago", type: "red" },
  { event: "New signup", user: "sarah@growth.co", time: "5h ago", type: "success" },
  { event: "Webhook delivered", user: "api@techco.dev", time: "6h ago", type: "blue" },
];

function StatCard({ title, value, change, icon: Icon, color, sub, i }: any) {
  const pos = change >= 0;
  const max = 12840; const chartH = 36; const w = 80;
  const pts = [0.32,0.45,0.40,0.55,0.69,0.59,0.76,0.87,1];
  const step = w / (pts.length - 1);
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${i * step},${chartH - p * chartH}`).join(" ");
  const area = path + ` L${w},${chartH} L0,${chartH} Z`;

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
      className="rounded-2xl p-6 border border-white/[0.05] bg-[#0c0c12] group hover:border-white/10 transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wider text-white/35 mb-1">{title}</p>
          <h3 className="text-3xl font-black tracking-tighter text-white/92">{value}</h3>
          <p className="text-xs text-white/30 mt-0.5">{sub}</p>
        </div>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
      </div>
      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center gap-0.5 rounded-full px-2 py-0.5" style={{ background: pos ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)" }}>
          {pos ? <ArrowUpRight className="w-3 h-3 text-emerald-400" /> : <ArrowDownRight className="w-3 h-3 text-red-400" />}
          <span className="text-xs font-semibold" style={{ color: pos ? "#10b981" : "#ef4444" }}>{Math.abs(change)}%</span>
        </div>
        <span className="text-xs text-white/30">vs last month</span>
      </div>
      <svg viewBox={`0 0 ${w} ${chartH}`} className="w-full" style={{ height: 36 }} preserveAspectRatio="none">
        <defs>
          <linearGradient id={`g${i}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#g${i})`} />
        <motion.path d={path} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.4 + i * 0.1 }} />
      </svg>
    </motion.div>
  );
}

function RevenueChart() {
  const max = Math.max(...CHART_DATA.map(d => d.r));
  const H = 160; const W = 560; const pad = 8; const inner = H - 24;
  const step = (W - pad) / (CHART_DATA.length - 1);
  const pts = CHART_DATA.map((d, i) => ({ x: pad + i * step, y: inner - (d.r / max) * inner }));
  const smooth = pts.reduce((a, p, i, arr) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const prev = arr[i - 1]; const cpx = (prev.x + p.x) / 2;
    return `${a} C${cpx},${prev.y} ${cpx},${p.y} ${p.x},${p.y}`;
  }, "");
  const area = smooth + ` L${pts[pts.length - 1].x},${inner} L${pad},${inner} Z`;

  return (
    <Card className="!p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-white/90 tracking-tight">Revenue Overview</h2>
          <p className="text-xs text-white/35 mt-0.5">Last 9 months · MRR</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" icon={<Download className="w-3.5 h-3.5" />}>Export</Button>
          <Button size="sm"><MoreHorizontal className="w-3.5 h-3.5" /></Button>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 160 }} preserveAspectRatio="none">
        <defs>
          <linearGradient id="revGrad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        {[0.25, 0.5, 0.75, 1].map(p => (
          <line key={p} x1={pad} x2={W} y1={inner - p * inner} y2={inner - p * inner} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        ))}
        <motion.path d={area} fill="url(#revGrad)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} />
        <motion.path d={smooth} fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" filter="url(#glow)"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }} />
        {pts.map((p, i) => (
          <motion.circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#050508" stroke="#10b981" strokeWidth="2"
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8 + i * 0.07 }} />
        ))}
        {CHART_DATA.map((d, i) => (
          <text key={i} x={pad + i * step} y={H - 4} textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.22)" fontFamily="Inter">{d.m}</text>
        ))}
      </svg>
    </Card>
  );
}

function ActivityFeed() {
  const dot: Record<string, string> = { success: "#10b981", amber: "#f59e0b", red: "#ef4444", blue: "#818cf8" };
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-bold text-white/90 tracking-tight">Live Activity</h2>
          <p className="text-xs text-white/35 mt-0.5">Real-time events</p>
        </div>
        <Button size="sm" icon={<RefreshCw className="w-3 h-3" />}>Refresh</Button>
      </div>
      <div className="space-y-2">
        {ACTIVITY.map((a, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.06 }}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 bg-white/[0.02] hover:bg-white/[0.04] transition-all cursor-default">
            <div className="w-2 h-2 rounded-full shrink-0" style={{ background: dot[a.type], boxShadow: `0 0 6px ${dot[a.type]}` }} />
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-white/75">{a.event}</p>
              <p className="text-[11px] text-white/30 truncate">{a.user}</p>
            </div>
            <span className="text-[11px] text-white/25 shrink-0">{a.time}</span>
          </motion.div>
        ))}
      </div>
      <button className="w-full mt-3 py-2 text-xs text-white/30 rounded-xl hover:bg-white/[0.03] transition-all border border-white/[0.04]">
        View all activity →
      </button>
    </Card>
  );
}

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="emerald"><Activity className="w-2.5 h-2.5" /> Live</Badge>
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-white/95">Overview</h1>
          <p className="text-sm text-white/40 mt-1">Welcome back, John. Here's your SaaS at a glance.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost">Mar 2024</Button>
          <Button variant="emerald" icon={<Download className="w-4 h-4" />}>Export Report</Button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {STATS.map((s, i) => <StatCard key={s.title} {...s} i={i} />)}
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3"><RevenueChart /></div>
        <div className="lg:col-span-2"><ActivityFeed /></div>
      </div>
    </div>
  );
}
