import * as React from "react";
import { Facebook, Globe, Instagram, Youtube } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PublicDirectorySocialLink } from "@/lib/types";

const PLATFORM_META: Record<
  string,
  { label: string; colorClass: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  instagram: {
    label: "Instagram",
    colorClass: "text-pink-600 hover:bg-pink-50",
    Icon: Instagram,
  },
  youtube: {
    label: "YouTube",
    colorClass: "text-red-600 hover:bg-red-50",
    Icon: Youtube,
  },
  facebook: {
    label: "Facebook",
    colorClass: "text-[#1877F2] hover:bg-blue-50",
    Icon: Facebook,
  },
};

export function SocialIconLinks({
  links,
  website,
  entityName,
  className,
}: {
  links?: PublicDirectorySocialLink[] | null;
  website?: string | null;
  entityName: string;
  className?: string;
}) {
  const validLinks = (links ?? []).filter((l) => Boolean(l.profileUrl));
  if (validLinks.length === 0 && !website) return null;

  return (
    <div className={cn("relative z-10 flex items-center gap-1.5", className)}>
      {validLinks.map((link) => {
        const key = link.platform.toLowerCase();
        const meta = PLATFORM_META[key];
        if (!meta || !link.profileUrl) return null;
        const { Icon, label, colorClass } = meta;
        return (
          <a
            key={`${key}-${link.profileUrl}`}
            href={link.profileUrl}
            target="_blank"
            rel="noreferrer"
            title={`Open ${entityName} on ${label}`}
            aria-label={`Open ${entityName} on ${label}`}
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40",
              colorClass
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </a>
        );
      })}
      {website ? (
        <a
          href={website}
          target="_blank"
          rel="noreferrer"
          title={`Visit ${entityName} website`}
          aria-label={`Visit ${entityName} website`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
        >
          <Globe className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}
