"use client";

import * as React from "react";
import { Check, Share2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function ShareButton({
  canonicalPath,
  title,
  label = "Share",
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
      aria-label={compact ? `${label} ${title}` : undefined}
      className={cn(
        buttonVariants({ variant: "outline", size: compact ? "icon" : "default" }),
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
        {copied ? "Link copied" : ""}
      </span>
    </button>
  );
}
