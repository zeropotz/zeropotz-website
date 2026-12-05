import { cn } from "@/lib/cn";

type ButtonVariant = "default" | "outline" | "secondary" | "ghost" | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs shadow-indigo-600/15",
  outline:
    "border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 shadow-2xs",
  secondary: "bg-indigo-50 text-indigo-700 hover:bg-indigo-100/80 border border-indigo-100",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  link: "text-indigo-600 underline-offset-4 hover:underline",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: "min-h-[44px] sm:min-h-[36px] sm:h-9 px-3.5 py-2",
  sm: "min-h-[44px] sm:min-h-[32px] sm:h-8 rounded-lg px-3 text-xs",
  lg: "min-h-[44px] sm:min-h-[40px] sm:h-10 rounded-xl px-4",
  icon: "min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] sm:h-9 sm:w-9",
};

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}
