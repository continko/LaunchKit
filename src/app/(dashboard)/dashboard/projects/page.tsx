"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, FolderOpen, Globe, MoreHorizontal, Zap, TrendingUp, Search, Archive, Pause, Trash2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";

const MOCK_PROJECTS = [
  { id: "1", name: "SaaS Dashboard", slug: "saas-dashboard", description: "Main product dashboard with analytics", status: "ACTIVE", domain: "app.myproduct.com", totalRequests: 48200, totalRevenue: 4200, apiKeys: 3, createdAt: "2024-01-15" },
  { id: "2", name: "Marketing Site", slug: "marketing-site", description: "Public landing page and blog", status: "ACTIVE", domain: "myproduct.com", totalRequests: 12500, totalRevenue: 0, apiKeys: 1, createdAt: "2024-01-20" },
  { id: "3", name: "Mobile API", slug: "mobile-api", description: "REST API for mobile applications", status: "ACTIVE", domain: null, totalRequests: 95300, totalRevenue: 8600, apiKeys: 5, createdAt: "2024-02-01" },
  { id: "4", name: "Legacy Backend", slug: "legacy-backend", description: "Old backend being phased out", status: "PAUSED", domain: null, totalRequests: 1200, totalRevenue: 0, apiKeys: 2, createdAt: "2023-11-10" },
];

const statusBadge: Record<string, any> = {
  ACTIVE: { label: "Active", variant: "emerald" },
  PAUSED: { label: "Paused", variant: "amber" },
  ARCHIVED: { label: "Archived", variant: "default" },
};

function formatNum(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
}

function ProjectCard({ project, onMenu }: { project: typeof MOCK_PROJECTS[0]; onMenu: () => void }) {
  const { label, variant } = statusBadge[project.status];
  return (
    <motion.div whileHover={{ y: -2 }} className="rounded-2xl p-5 bg-[#0c0c12] border border-white/[0.05] hover:border-white/10 transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-black" style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(20,184,166,0.1))", border: "1px solid rgba(16,185,129,0.2)" }}>
            {project.name[0]}
          </div>
          <div>
            <h3 className="text-sm font-bold text-white/90">{project.name}</h3>
            <code className="text-[11px] text-white/30">/{project.slug}</code>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={variant as any}>{label}</Badge>
          <button onClick={onMenu} className="w-7 h-7 rounded-lg bg-transparent hover:bg-white/[0.06] flex items-center justify-center text-white/30 hover:text-white/60 transition-all opacity-0 group-hover:opacity-100">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {project.description && (
        <p className="text-xs text-white/40 mb-4 leading-relaxed">{project.description}</p>
      )}

      {project.domain && (
        <div className="flex items-center gap-1.5 text-xs text-white/30 mb-4">
          <Globe className="w-3 h-3" />
          <a href={`https://${project.domain}`} target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors flex items-center gap-1">
            {project.domain} <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 mt-3 pt-3 border-t border-white/[0.04]">
        <div>
          <p className="text-[10px] text-white/25 uppercase tracking-wider mb-0.5">Requests</p>
          <p className="text-sm font-bold text-white/75">{formatNum(project.totalRequests)}</p>
        </div>
        <div>
          <p className="text-[10px] text-white/25 uppercase tracking-wider mb-0.5">Revenue</p>
          <p className="text-sm font-bold text-white/75">${project.totalRevenue.toLocaleString()}</p>
        </div>
        <div>
          <p className="text-[10px] text-white/25 uppercase tracking-wider mb-0.5">API Keys</p>
          <p className="text-sm font-bold text-white/75">{project.apiKeys}</p>
        </div>
      </div>
    </motion.div>
  );
}

function CreateProjectModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState(""); const [desc, setDesc] = useState(""); const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const handleCreate = async () => {
    if (!name.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000)); // mock API
    setLoading(false); onClose();
    toast(`Project "${name}" created!`, "success");
    setName(""); setDesc("");
  };
  return (
    <Modal open={open} onClose={onClose} title="Create New Project">
      <div className="space-y-4">
        <Input label="Project Name" placeholder="My Awesome SaaS" value={name} onChange={e => setName(e.target.value)} />
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Description</label>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="What does this project do?"
            className="w-full rounded-xl border bg-white/[0.04] text-sm text-white/85 placeholder:text-white/20 px-3 py-2.5 outline-none transition-all border-white/[0.08] focus:border-emerald-500/40 resize-none h-20"
          />
        </div>
        <Input label="Custom Domain (optional)" placeholder="app.myproduct.com" />
        <div className="flex gap-3 pt-2">
          <Button variant="ghost" className="flex-1" onClick={onClose}>Cancel</Button>
          <Button variant="emerald" className="flex-1" loading={loading} onClick={handleCreate}>Create Project</Button>
        </div>
      </div>
    </Modal>
  );
}

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const filtered = MOCK_PROJECTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  const active = MOCK_PROJECTS.filter(p => p.status === "ACTIVE").length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white/95">Projects</h1>
          <p className="text-sm text-white/40 mt-1">{active} active · {MOCK_PROJECTS.length} total (3 of 3 FREE limit used)</p>
        </div>
        <Button variant="emerald" icon={<Plus className="w-4 h-4" />} onClick={() => setShowCreate(true)}>
          New Project
        </Button>
      </div>

      {/* FREE plan warning */}
      <div className="rounded-xl p-4 border border-amber-500/20 bg-amber-500/5 flex items-center gap-3">
        <Zap className="w-4 h-4 text-amber-400 shrink-0" />
        <p className="text-sm text-amber-400/80">You've used <strong>3/3</strong> projects on the FREE plan. <a href="/pricing" className="underline text-amber-400 hover:text-amber-300">Upgrade to PRO</a> for unlimited projects.</p>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 max-w-sm">
        <div className="flex items-center gap-2 flex-1 rounded-xl px-3 py-2 bg-white/[0.04] border border-white/[0.07]">
          <Search className="w-3.5 h-3.5 text-white/25" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..." className="bg-transparent text-sm outline-none flex-1 text-white/75 placeholder:text-white/20" />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((p, i) => (
          <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
            <ProjectCard project={p} onMenu={() => {}} />
          </motion.div>
        ))}

        {/* Empty slot card */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}
          className="rounded-2xl border border-dashed border-white/[0.08] flex flex-col items-center justify-center py-12 gap-3 hover:border-emerald-500/20 hover:bg-emerald-500/[0.02] transition-all cursor-pointer group"
          onClick={() => setShowCreate(true)}
        >
          <div className="w-10 h-10 rounded-xl bg-white/[0.04] group-hover:bg-emerald-500/10 flex items-center justify-center transition-all">
            <Plus className="w-5 h-5 text-white/20 group-hover:text-emerald-400" />
          </div>
          <p className="text-sm text-white/25 group-hover:text-white/50 transition-colors">New Project</p>
        </motion.div>
      </div>

      <CreateProjectModal open={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
}
