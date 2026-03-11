"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Bell, Shield, Palette, Save, Camera, Globe } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { useToast } from "@/components/ui/Toast";

function Section({ title, sub, icon: Icon, children }: { title: string; sub: string; icon: any; children: React.ReactNode }) {
  return (
    <Card>
      <div className="flex items-start gap-3 mb-5">
        <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
          <Icon className="w-4 h-4 text-emerald-400" />
        </div>
        <div>
          <h2 className="text-base font-bold text-white/90">{title}</h2>
          <p className="text-xs text-white/35 mt-0.5">{sub}</p>
        </div>
      </div>
      {children}
    </Card>
  );
}

function Toggle({ label, sub, defaultChecked = false }: { label: string; sub: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between py-3 border-b border-white/[0.04] last:border-0">
      <div>
        <p className="text-sm text-white/75">{label}</p>
        <p className="text-xs text-white/35 mt-0.5">{sub}</p>
      </div>
      <button onClick={() => setOn(!on)}
        className="relative w-10 h-5.5 rounded-full transition-all duration-200 shrink-0"
        style={{ background: on ? "#10b981" : "rgba(255,255,255,0.1)", height: 22, width: 40 }}>
        <motion.div animate={{ x: on ? 20 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="absolute top-0.5 w-4.5 h-4.5 bg-white rounded-full shadow"
          style={{ width: 17, height: 17, top: 2.5 }} />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("John Smith");
  const [email, setEmail] = useState("john@example.com");
  const [company, setCompany] = useState("Acme Corp");
  const [website, setWebsite] = useState("https://acme.com");

  const save = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    toast("Profile updated successfully!", "success");
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tighter text-white/95">Settings</h1>
        <p className="text-sm text-white/40 mt-1">Manage your account preferences</p>
      </div>

      {/* Profile */}
      <Section title="Profile" sub="Your personal information" icon={User}>
        {/* Avatar */}
        <div className="flex items-center gap-4 mb-5">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white" style={{ background: "linear-gradient(135deg, #10b981, #14b8a6)" }}>J</div>
            <button className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-[#0c0c12] border border-white/10 flex items-center justify-center text-white/50 hover:text-white/80 transition-all">
              <Camera className="w-3 h-3" />
            </button>
          </div>
          <div>
            <p className="text-sm font-medium text-white/80">Profile Photo</p>
            <p className="text-xs text-white/35">JPG, PNG up to 2MB</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <Input label="Full Name" value={name} onChange={e => setName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <Input label="Company" value={company} onChange={e => setCompany(e.target.value)} />
          <Input label="Website" value={website} onChange={e => setWebsite(e.target.value)} icon={<Globe className="w-3.5 h-3.5" />} />
        </div>
        <Button variant="emerald" loading={saving} icon={<Save className="w-4 h-4" />} onClick={save}>Save Changes</Button>
      </Section>

      {/* Notifications */}
      <Section title="Notifications" sub="Control when you receive emails and alerts" icon={Bell}>
        <Toggle label="API Usage Alerts" sub="Notify when usage exceeds 80% of your limit" defaultChecked />
        <Toggle label="Payment Receipts" sub="Receive receipt emails after each payment" defaultChecked />
        <Toggle label="New Signups" sub="Daily digest of new user registrations" />
        <Toggle label="System Status" sub="Alerts for outages and maintenance" defaultChecked />
        <Toggle label="Product Updates" sub="Monthly newsletter with new features" />
        <div className="pt-3">
          <Button variant="emerald" icon={<Save className="w-4 h-4" />} onClick={() => toast("Notification preferences saved!", "success")}>Save Preferences</Button>
        </div>
      </Section>

      {/* Security */}
      <Section title="Security" sub="Manage your password and 2FA" icon={Shield}>
        <div className="space-y-4 mb-4">
          <Input label="Current Password" type="password" placeholder="••••••••" />
          <Input label="New Password" type="password" placeholder="••••••••" />
          <Input label="Confirm Password" type="password" placeholder="••••••••" />
        </div>
        <div className="flex items-center justify-between mb-4 p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
          <div>
            <p className="text-sm text-white/75">Two-Factor Authentication</p>
            <p className="text-xs text-white/35 mt-0.5">Add an extra layer of security</p>
          </div>
          <Button variant="outline" size="sm">Enable 2FA</Button>
        </div>
        <Button variant="emerald" icon={<Shield className="w-4 h-4" />} onClick={() => toast("Password updated!", "success")}>Update Password</Button>
      </Section>

      {/* Danger zone */}
      <Card className="border-red-500/20 bg-red-500/[0.02]">
        <h2 className="text-base font-bold text-red-400 mb-1">Danger Zone</h2>
        <p className="text-xs text-white/40 mb-4">Irreversible actions — proceed with caution</p>
        <div className="flex items-center justify-between p-3 rounded-xl border border-red-500/10">
          <div>
            <p className="text-sm text-white/70">Delete Account</p>
            <p className="text-xs text-white/30 mt-0.5">Permanently delete your account and all data</p>
          </div>
          <Button variant="danger" size="sm">Delete Account</Button>
        </div>
      </Card>
    </div>
  );
}
