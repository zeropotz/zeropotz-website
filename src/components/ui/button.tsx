import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "default"
  | "outline"
  | "secondary"
  | "onDark"
  | "destructive"
  | "ghost"
  | "link";
export type ButtonSize = "default" | "sm" | "lg" | "icon" | "icon-sm";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  default:
    "bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs shadow-indigo-600/20",
  outline:
    "border border-slate-200/90 bg-white text-slate-800 hover:bg-slate-50 hover:text-slate-950 hover:border-slate-300 shadow-2xs",
  secondary:
    "bg-indigo-50 text-indigo-700 hover:bg-indigo-100/80 border border-indigo-100",
  onDark:
    "border border-white/20 bg-white/10 text-white hover:bg-white/15 hover:border-white/35 focus-visible:ring-indigo-300",
  destructive:
    "bg-red-600 text-white hover:bg-red-700 shadow-xs shadow-red-600/15",
  ghost: "text-slate-700 hover:bg-slate-100 hover:text-slate-950",
  link: "text-indigo-600 underline-offset-4 hover:underline",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: "min-h-[44px] sm:min-h-[36px] sm:h-9 px-4 py-2 text-sm",
  sm: "min-h-[40px] sm:min-h-[32px] sm:h-8 px-3 text-xs",
  lg: "min-h-[44px] sm:h-11 px-5 text-sm",
  icon: "min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] sm:h-9 sm:w-9",
  "icon-sm": "h-8 w-8",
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
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] cursor-pointer",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}
