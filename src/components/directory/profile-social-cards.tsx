import * as React from "react";
import { ExternalLink, Facebook, Globe, Instagram, Youtube } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatMetricCount } from "@/lib/seo";
import type { PublicDirectorySocialLink } from "@/lib/types";

const META: Record<
  string,
  {
    label: string;
    metricLabel: string;
    iconClass: string;
    bgClass: string;
    hoverClass: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  instagram: {
    label: "Instagram",
    metricLabel: "Followers",
    iconClass: "text-[#E1306C]",
    bgClass: "bg-pink-50/80",
    hoverClass: "hover:border-pink-300 hover:bg-pink-50/30",
    Icon: Instagram,
  },
  youtube: {
    label: "YouTube",
    metricLabel: "Subscribers",
    iconClass: "text-[#FF0000]",
    bgClass: "bg-red-50/80",
    hoverClass: "hover:border-red-300 hover:bg-red-50/30",
    Icon: Youtube,
  },
  facebook: {
    label: "Facebook",
    metricLabel: "Followers",
    iconClass: "text-[#1877F2]",
    bgClass: "bg-blue-50/80",
    hoverClass: "hover:border-blue-300 hover:bg-blue-50/30",
    Icon: Facebook,
  },
};

export function ProfileSocialCards({
  links,
  website,
  entityName,
  layout = "stack",
}: {
  links?: PublicDirectorySocialLink[] | null;
  website?: string | null;
  entityName: string;
  layout?: "row" | "stack";
}) {
  const validLinks = (links ?? []).filter((l) => Boolean(l.profileUrl));
  if (validLinks.length === 0 && !website) return null;

  return (
    <div
      className={
        layout === "stack"
          ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1"
          : "grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-stretch"
      }
    >
      {validLinks.map((link) => {
        const key = link.platform.toLowerCase();
        const meta = META[key];
        if (!meta || !link.profileUrl) return null;
        const { Icon, label, metricLabel, iconClass, bgClass, hoverClass } = meta;
        const handleText = link.username
          ? `@${link.username.replace(/^@/, "")}`
          : entityName;

        return (
          <a
            key={`${key}-${link.profileUrl}`}
            href={link.profileUrl}
            target="_blank"
            rel="noreferrer"
            title={`Open ${entityName} on ${label}`}
            className={cn(
              "flex min-w-[155px] flex-col justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F39F6]",
              hoverClass
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "inline-flex h-7 w-7 items-center justify-center rounded-lg",
                    bgClass,
                    iconClass
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-slate-900">{label}</span>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            </div>

            <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
              <span className="min-w-0 flex-1 truncate text-slate-500">{handleText}</span>
              {link.followersCount !== null && link.followersCount !== undefined ? (
                <span className="shrink-0 whitespace-nowrap font-bold text-slate-900">
                  {formatMetricCount(String(link.followersCount))}{" "}
                  <span className="font-normal text-[11px] text-slate-500">{metricLabel}</span>
                </span>
              ) : null}
            </div>
          </a>
        );
      })}

      {website ? (
        <a
          href={website}
          target="_blank"
          rel="noreferrer"
          title={`Visit ${entityName} website`}
          className="flex min-w-[155px] flex-col justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 transition-colors hover:border-indigo-300 hover:bg-indigo-50/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F39F6]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <Globe className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold text-slate-900">Website</span>
            </div>
            <ExternalLink className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </div>
          <span className="max-w-[140px] truncate text-xs text-slate-500">
            {website.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "")}
          </span>
        </a>
      ) : null}
    </div>
  );
}
