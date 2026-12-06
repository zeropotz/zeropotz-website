import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { VerificationBadge } from "@/components/ui/verification-badge";
import { ShareButton } from "@/components/directory/share-button";
import { SocialIconLinks } from "@/components/directory/social-icon-links";
import { formatLocationLabel, formatMetricCount, formatPlatformLabel } from "@/lib/seo";
import type { PublicCreatorListItem } from "@/lib/types";

export function CreatorCard({
  creator,
  headingAs = "h2",
}: {
  creator: PublicCreatorListItem;
  headingAs?: "h2" | "h3" | "h4";
}) {
  const href = `/creators/${creator.slug}`;
  const locationLabel = formatLocationLabel(creator.creatorLocation);
  const Heading = headingAs;
  const hasStats =
    creator.followersCount !== null && creator.followersCount !== undefined;

  return (
    <article className="relative flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs transition-all duration-150 hover:border-indigo-200 hover:shadow-md hover:shadow-slate-200/50">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <EntityAvatar name={creator.displayName} image={creator.image} size="md" />
            <div className="min-w-0">
              <Heading className="flex items-center gap-1 text-sm font-semibold text-slate-900">
                <Link
                  href={href}
                  className="truncate rounded-sm after:absolute after:inset-0 after:z-0 hover:text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  {creator.displayName}
                </Link>
                <VerificationBadge badge={creator.verificationBadge} size="xs" />
              </Heading>
              <p className="truncate text-xs text-slate-500">
                {creator.primaryHandle ||
                  creator.creatorType ||
                  (creator.categories.length > 0
                    ? creator.categories.map((c) => c.label).join(" · ")
                    : "Creator")}
              </p>
            </div>
          </div>

          <ShareButton
            canonicalPath={href}
            title={creator.displayName}
            label="Share"
            compact
            className="relative z-10 sm:h-8 sm:w-8 sm:min-h-[32px] sm:min-w-[32px]"
          />
        </div>

        {(creator.categories.length > 0 || creator.languages.length > 0) && (
          <div className="flex flex-wrap gap-1 min-h-[22px]">
            {creator.categories.slice(0, 2).map((c) => (
              <Badge key={c.id} variant="secondary" className="text-[11px]">
                {c.label}
              </Badge>
            ))}
            {creator.languages.slice(0, 2).map((l) => (
              <Badge key={l.id} variant="outline" className="text-[11px]">
                {l.label}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1 text-xs text-slate-500 min-h-[16px]">
          <MapPin className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate">
            {locationLabel || "Location not specified"}
          </span>
        </div>

        {hasStats ? (
          <div className="grid grid-cols-2 gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 text-xs tabular-nums">
            <div>
              <p className="text-[10px] text-slate-500">Followers</p>
              <p className="font-semibold text-slate-900">
                {formatMetricCount(String(creator.followersCount))}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500">Engagement Rate</p>
              <p className="font-semibold text-slate-900">
                {creator.engagementRate !== null && creator.engagementRate !== undefined
                  ? `${creator.engagementRate.toFixed(1)}%`
                  : "—"}
              </p>
            </div>
          </div>
        ) : creator.summary ? (
          <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
            {creator.summary}
          </p>
        ) : null}
      </div>

      <div className="mt-3.5 space-y-2.5">
        {creator.socialLinks && creator.socialLinks.length > 0 ? (
          <SocialIconLinks links={creator.socialLinks} entityName={creator.displayName} />
        ) : creator.platforms.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {creator.platforms.map((platform) => (
              <Badge key={platform} variant="secondary" className="px-2 py-0 text-[11px]">
                {formatPlatformLabel(platform)}
              </Badge>
            ))}
          </div>
        ) : null}

        <div className="border-t border-slate-100 pt-3">
          <Link
            href={href}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "relative z-10 w-full bg-slate-50/70",
            })}
          >
            View profile
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
