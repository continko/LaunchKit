import { cn } from "@/lib/utils";

type BadgeVariant = "emerald" | "amber" | "red" | "blue" | "purple" | "default";

const styles: Record<BadgeVariant, string> = {
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  red: "bg-red-500/10 text-red-400 border-red-500/20",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  default: "bg-white/[0.06] text-white/50 border-white/[0.08]",
};

export function Badge({ children, variant = "default", className }: {
  children: React.ReactNode; variant?: BadgeVariant; className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border", styles[variant], className)}>
      {children}
    </span>
  );
}
