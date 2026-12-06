import Link from "next/link";
import { MapPin, Languages, ArrowRight } from "lucide-react";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { VerificationBadge } from "@/components/ui/verification-badge";
import { ShareButton } from "@/components/directory/share-button";
import { formatLocationLabel, formatPlatformLabel } from "@/lib/seo";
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

  return (
    <article className="relative flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-2xs transition-all duration-150 hover:border-indigo-200 hover:shadow-md hover:shadow-slate-200/50">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <EntityAvatar name={creator.displayName} image={creator.image} size="sm" />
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
              {creator.categories.length > 0 ? (
                <p className="truncate text-xs text-slate-500">
                  {creator.categories.map((c) => c.label).join(" · ")}
                </p>
              ) : null}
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

        {creator.summary ? (
          <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
            {creator.summary}
          </p>
        ) : null}

        {locationLabel || creator.languages.length > 0 ? (
          <dl className="space-y-1 text-xs text-slate-600">
            {locationLabel ? (
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                <dt className="sr-only">Creator location</dt>
                <dd className="truncate">{locationLabel}</dd>
              </div>
            ) : null}
            {creator.languages.length > 0 ? (
              <div className="flex items-center gap-1.5">
                <Languages className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                <dt className="sr-only">Content languages</dt>
                <dd className="truncate">{creator.languages.map((l) => l.label).join(" · ")}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}

        {creator.platforms.length > 0 ? (
          <div className="flex flex-wrap gap-1">
            {creator.platforms.map((platform) => (
              <Badge key={platform} variant="secondary" className="px-2 py-0 text-[11px]">
                {formatPlatformLabel(platform)}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>

      <div className="mt-3 border-t border-slate-100 pt-2.5">
        <Link
          href={href}
          className={buttonVariants({ variant: "outline", size: "sm", className: "w-full bg-slate-50/70" })}
        >
          View profile
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
