import { cn } from "@/lib/utils";

interface CardProps { children: React.ReactNode; className?: string; hover?: boolean; glow?: boolean; }

export function Card({ children, className, hover, glow }: CardProps) {
  return (
    <div className={cn(
      "rounded-2xl p-6 border",
      "bg-[#0c0c12] border-white/[0.05]",
      hover && "transition-all duration-200 hover:border-white/10 hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(0,0,0,0.5)]",
      glow && "shadow-[0_0_30px_rgba(16,185,129,0.08)]",
      className
    )}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex items-center justify-between mb-5", className)}>{children}</div>;
}

export function CardTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div>
      <h2 className="text-base font-bold text-white/90 tracking-tight">{children}</h2>
      {sub && <p className="text-xs text-white/35 mt-0.5">{sub}</p>}
    </div>
  );
}
