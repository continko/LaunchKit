import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, ...props }, ref) => (
    <div className="w-full space-y-1.5">
      {label && <label className="text-xs font-medium text-white/50 uppercase tracking-wider">{label}</label>}
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">{icon}</span>}
        <input
          ref={ref}
          className={cn(
            "w-full rounded-xl border bg-white/[0.04] text-sm text-white/85 placeholder:text-white/20",
            "px-3 py-2.5 outline-none transition-all duration-200",
            "border-white/[0.08] focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10",
            icon && "pl-9",
            error && "border-red-500/40",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
);
Input.displayName = "Input";
