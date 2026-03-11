"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { ButtonHTMLAttributes, AnchorHTMLAttributes, forwardRef } from "react";

type ButtonBaseProps = {
  variant?: "emerald" | "ghost" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  href?: string;
};

type ButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps>;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = "ghost", size = "md", loading, icon, children, className, disabled, href, ...props }, ref) => {
    const base = "relative inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden";
    const variants = {
      emerald: "text-white shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:-translate-y-px",
      ghost: "bg-white/[0.04] border border-white/[0.07] text-white/60 hover:bg-white/[0.07] hover:text-white/85",
      outline: "border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10",
      danger: "bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20",
    };
    const sizes = { sm: "text-xs px-3 py-1.5", md: "text-sm px-4 py-2.5", lg: "text-base px-6 py-3" };
    const emeraldStyle = variant === "emerald" ? { background: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)" } : undefined;
    const classes = cn(base, variants[variant], sizes[size], className);
    const inner = (
      <>
        {variant === "emerald" && <span className="absolute inset-0 bg-white/0 hover:bg-white/10 transition-colors duration-200" />}
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : icon}
        {children}
      </>
    );

    if (href) {
      return (
        <motion.a
          href={href}
          whileTap={{ scale: 0.97 }}
          className={classes}
          style={emeraldStyle}
          ref={ref as any}
          {...(props as any)}
        >
          {inner}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref as any}
        whileTap={{ scale: 0.97 }}
        className={classes}
        disabled={disabled || loading}
        style={emeraldStyle}
        {...(props as any)}
      >
        {inner}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
