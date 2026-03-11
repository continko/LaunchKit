"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Key, Copy, Eye, EyeOff, Trash2, Check, AlertTriangle, Shield, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";

const MOCK_KEYS = [
  { id: "1", name: "Production Key", key: "lk_live_aK9mX2vBnQwEpR7sLdF3jT6uY1cH8oN5", scopes: ["read", "write"], isActive: true, lastUsedAt: "2024-03-09T10:30:00Z", requestCount: 48200, rateLimit: 100, project: "SaaS Dashboard" },
  { id: "2", name: "Mobile App", key: "lk_live_bP4qW8xZmRtYsC2dG6kU9vI0aE5nJ7oM", scopes: ["read"], isActive: true, lastUsedAt: "2024-03-09T08:15:00Z", requestCount: 12500, rateLimit: 60, project: "Mobile API" },
  { id: "3", name: "Testing", key: "lk_live_cD1hN6lXfSgO3yB5rV9uT4wQ8zK2iAj7", scopes: ["read", "write", "admin"], isActive: false, lastUsedAt: "2024-02-20T14:00:00Z", requestCount: 890, rateLimit: 10, project: null },
];

function KeyRow({ apiKey }: { apiKey: typeof MOCK_KEYS[0] }) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const { toast } = useToast();

  const masked = apiKey.key.slice(0, 12) + "••••••••••••••••••••••••••••••••" + apiKey.key.slice(-4);
  const copy = () => { navigator.clipboard.writeText(apiKey.key); setCopied(true); setTimeout(() => setCopied(false), 2000); toast("API key copied!", "success"); };
  const formatDate = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

  return (
    <motion.div layout className={`rounded-xl p-4 border transition-all duration-200 ${apiKey.isActive ? "bg-white/[0.02] border-white/[0.06] hover:border-white/10" : "bg-white/[0.01] border-white/[0.04] opacity-60"}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Key className="w-3 h-3 text-emerald-400" />
            </div>
            <span className="text-sm font-semibold text-white/85">{apiKey.name}</span>
            <Badge variant={apiKey.isActive ? "emerald" : "default"}>{apiKey.isActive ? "Active" : "Revoked"}</Badge>
            {apiKey.project && <Badge variant="blue">{apiKey.project}</Badge>}
          </div>

          {/* Key display */}
          <div className="flex items-center gap-2 mb-3">
            <code className="text-xs font-mono text-white/40 bg-white/[0.04] px-3 py-1.5 rounded-lg flex-1 truncate">
              {revealed ? apiKey.key : masked}
            </code>
            <button onClick={() => setRevealed(!revealed)} className="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-white/30 hover:text-white/60 transition-all shrink-0">
              {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
            <button onClick={copy} className="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-white/30 hover:text-emerald-400 transition-all shrink-0">
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Scopes */}
          <div className="flex items-center gap-1.5 flex-wrap mb-2">
            {apiKey.scopes.map(s => (
              <span key={s} className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.06] text-white/40 flex items-center gap-1">
                <Shield className="w-2.5 h-2.5" />{s}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 text-[11px] text-white/25">
            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Last used {formatDate(apiKey.lastUsedAt)}</span>
            <span>{apiKey.requestCount.toLocaleString()} requests</span>
            <span>{apiKey.rateLimit} req/min</span>
          </div>
        </div>

        {apiKey.isActive && (
          <button onClick={() => setDeleting(true)} className="w-8 h-8 rounded-lg bg-transparent hover:bg-red-500/10 flex items-center justify-center text-white/20 hover:text-red-400 transition-all shrink-0">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </motion.div>
  );
}

function CreateKeyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState("");
  const [scopes, setScopes] = useState<string[]>(["read"]);
  const [created, setCreated] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const toggleScope = (s: string) => setScopes(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s]);
  const handleCreate = async () => {
    if (!name.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const key = `lk_live_${Array.from({ length: 48 }, () => "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random() * 62)]).join("")}`;
    setLoading(false); setCreated(key);
  };
  const copyKey = () => { if (created) { navigator.clipboard.writeText(created); toast("Key copied to clipboard!", "success"); }};

  return (
    <Modal open={open} onClose={onClose} title="Create API Key" size="md">
      {!created ? (
        <div className="space-y-4">
          <Input label="Key Name" placeholder="e.g. Production, Mobile App" value={name} onChange={e => setName(e.target.value)} />
          <div className="space-y-2">
            <label className="text-xs font-medium text-white/50 uppercase tracking-wider">Permissions</label>
            {["read", "write", "admin"].map(scope => (
              <label key={scope} className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.06] hover:border-white/10 cursor-pointer transition-all">
                <input type="checkbox" checked={scopes.includes(scope)} onChange={() => toggleScope(scope)} className="accent-emerald-500" />
                <div>
                  <p className="text-sm font-medium text-white/80 capitalize">{scope}</p>
                  <p className="text-[11px] text-white/35">{scope === "read" ? "Read-only access to all resources" : scope === "write" ? "Create and modify resources" : "Full access including deletion"}</p>
                </div>
              </label>
            ))}
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="ghost" className="flex-1" onClick={onClose}>Cancel</Button>
            <Button variant="emerald" className="flex-1" loading={loading} onClick={handleCreate}>Generate Key</Button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 flex gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-400/80 leading-relaxed">Copy this key now. You won't be able to see it again after closing this dialog.</p>
          </div>
          <div>
            <label className="text-xs font-medium text-white/50 uppercase tracking-wider block mb-1.5">Your API Key</label>
            <div className="flex items-center gap-2">
              <code className="text-xs font-mono text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 px-3 py-2.5 rounded-xl flex-1 break-all leading-relaxed">{created}</code>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" className="flex-1" onClick={onClose}>Done</Button>
            <Button variant="emerald" icon={<Copy className="w-4 h-4" />} className="flex-1" onClick={copyKey}>Copy Key</Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default function APIKeysPage() {
  const [showCreate, setShowCreate] = useState(false);
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter text-white/95">API Keys</h1>
          <p className="text-sm text-white/40 mt-1">{MOCK_KEYS.filter(k => k.isActive).length} active keys · manage access to your resources</p>
        </div>
        <Button variant="emerald" icon={<Plus className="w-4 h-4" />} onClick={() => setShowCreate(true)}>New API Key</Button>
      </div>

      {/* Docs callout */}
      <Card className="!p-4 !bg-white/[0.02]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <Key className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white/80">Authentication</p>
            <p className="text-xs text-white/40">Pass your key in the <code className="text-emerald-400/70">Authorization: Bearer {'<key>'}</code> header</p>
          </div>
          <a href="#" className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors">View docs →</a>
        </div>
      </Card>

      {/* Keys list */}
      <div className="space-y-3">
        <AnimatePresence>
          {MOCK_KEYS.map((k, i) => (
            <motion.div key={k.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
              <KeyRow apiKey={k} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <CreateKeyModal open={showCreate} onClose={() => setShowCreate(false)} />
    </div>
  );
}
