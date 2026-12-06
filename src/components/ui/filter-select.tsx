import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FilterSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  active?: boolean;
}

export function FilterSelect({
  id,
  label,
  active = false,
  className,
  children,
  ...props
}: FilterSelectProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block pl-1 text-xs font-medium text-slate-600"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          className={cn(
            "h-10 w-full appearance-none cursor-pointer rounded-full border bg-white pl-4 pr-10 text-sm text-slate-900 shadow-2xs transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/25",
            active
              ? "border-indigo-500/60 bg-indigo-50/40 font-medium"
              : "border-slate-200/90 hover:border-slate-300",
            className
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
