"use client";

import * as React from "react";
import { Check, Share2 } from "lucide-react";
import { cn } from "@/lib/cn";

export function ShareButton({
  canonicalPath,
  title,
  label = "Share profile",
  compact = false,
  className,
}: {
  canonicalPath: string;
  title: string;
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  async function handleShare() {
    const url =
      typeof window !== "undefined"
        ? new URL(canonicalPath, window.location.origin).toString()
        : canonicalPath;

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to clipboard.
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in insecure contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={compact ? `${label}: ${title}` : undefined}
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
        compact && "min-w-[44px] px-2.5",
        className
      )}
    >
      {copied ? (
        <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
      ) : (
        <Share2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
      )}
      {!compact ? <span>{copied ? "Link copied" : label}</span> : null}
      <span className="sr-only" aria-live="polite">
        {copied ? "Canonical link copied to clipboard" : ""}
      </span>
    </button>
  );
}
