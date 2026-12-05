import * as React from "react";
import { cn } from "@/lib/cn";

const badgeVariants = {
  default: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
  secondary: "bg-slate-100 text-slate-700 border-slate-200",
  outline: "bg-white text-slate-700 border-slate-200",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
} as const;

export function Badge({
  children,
  variant = "secondary",
  className,
}: {
  children: React.ReactNode;
  variant?: keyof typeof badgeVariants;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
