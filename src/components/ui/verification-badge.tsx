import type { PublicDirectoryVerificationBadge } from "@/lib/types";

const TIER_FILL: Record<1 | 2 | 3, { fill: string; label: string }> = {
  1: { fill: "#343A40", label: "Basic Verified" },
  2: { fill: "#2878D0", label: "Multi Verified" },
  3: { fill: "#D6A52C", label: "Gold Verified" },
};

export function VerificationBadge({
  badge,
  size = "sm",
}: {
  badge?: PublicDirectoryVerificationBadge | null;
  size?: "xs" | "sm" | "md";
}) {
  if (!badge || !badge.level) return null;

  const meta = TIER_FILL[badge.level];
  const fill = badge.fill || meta.fill;
  const label = badge.label || meta.label;
  const iconPx = size === "xs" ? 14 : size === "md" ? 18 : 16;

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className="inline-flex shrink-0 items-center align-middle"
    >
      <svg
        width={iconPx}
        height={iconPx}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_0_1px_rgba(255,255,255,0.9)]"
      >
        <path
          d="M12 2L14.9 3.7L18.2 3.8L19.9 6.7L22 9.2L21.3 12.4L22 15.6L19.9 18.1L18.2 21L14.9 21.1L12 22.8L9.1 21.1L5.8 21L4.1 18.1L2 15.6L2.7 12.4L2 9.2L4.1 6.7L5.8 3.8L9.1 3.7L12 2Z"
          fill={fill}
          stroke="#FFFFFF"
          strokeWidth="1.25"
        />
        <path
          d="M8.5 12.3L10.8 14.6L15.6 9.8"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
