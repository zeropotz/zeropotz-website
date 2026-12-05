import { cn } from "@/lib/cn";
import type { PublicDirectoryImage } from "@/lib/types";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ZP";
  if (parts.length === 1) return parts[0]!.slice(0, 2).toUpperCase();
  return `${parts[0]![0] ?? ""}${parts[1]![0] ?? ""}`.toUpperCase();
}

export function EntityAvatar({
  name,
  image,
  size = "md",
  className,
}: {
  name: string;
  image: PublicDirectoryImage | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass =
    size === "lg"
      ? "h-20 w-20 text-xl"
      : size === "sm"
      ? "h-10 w-10 text-xs"
      : "h-12 w-12 text-sm";

  if (image?.assetId) {
    return (
      <img
        src={`/api/public-media/${encodeURIComponent(image.assetId)}`}
        alt={name}
        width={image.width ?? 64}
        height={image.height ?? 64}
        loading="lazy"
        className={cn(
          "shrink-0 rounded-full border border-slate-200 bg-slate-100 object-cover",
          sizeClass,
          className
        )}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full border border-indigo-200/80 bg-indigo-50 font-semibold text-indigo-700",
        sizeClass,
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}
