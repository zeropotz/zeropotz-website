import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { VerificationBadge } from "@/components/ui/verification-badge";
import { ShareButton } from "@/components/directory/share-button";
import { SocialIconLinks } from "@/components/directory/social-icon-links";
import type { PublicBrandListItem } from "@/lib/types";

export function BrandCard({
  brand,
  headingAs = "h2",
}: {
  brand: PublicBrandListItem;
  headingAs?: "h2" | "h3" | "h4";
}) {
  const href = `/brands/${brand.slug}`;
  const Heading = headingAs;

  return (
    <article className="relative flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs transition-all duration-150 hover:border-indigo-200 hover:shadow-md hover:shadow-slate-200/50">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-3">
            <EntityAvatar name={brand.displayName} image={brand.image} size="md" />
            <div className="min-w-0">
              <Heading className="flex items-center gap-1 text-sm font-semibold text-slate-900">
                <Link
                  href={href}
                  className="truncate rounded-sm after:absolute after:inset-0 after:z-0 hover:text-indigo-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  {brand.displayName}
                </Link>
                <VerificationBadge badge={brand.verificationBadge} size="xs" />
              </Heading>
              {brand.primaryHandle ? (
                <p className="truncate text-xs text-slate-500">{brand.primaryHandle}</p>
              ) : null}
            </div>
          </div>

          <ShareButton
            canonicalPath={href}
            title={brand.displayName}
            label="Share"
            compact
            className="relative z-10 sm:h-8 sm:w-8 sm:min-h-[32px] sm:min-w-[32px]"
          />
        </div>

        {brand.industry ? (
          <div className="flex flex-wrap gap-1 min-h-[22px]">
            <Badge variant="secondary" className="text-[11px]">
              {brand.industry.label}
            </Badge>
          </div>
        ) : null}

        <div className="flex items-center gap-1 text-xs text-slate-500 min-h-[16px]">
          <MapPin className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate">{brand.operatingRegion || "Global"}</span>
        </div>

        {brand.summary ? (
          <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
            {brand.summary}
          </p>
        ) : null}
      </div>

      <div className="mt-3.5 space-y-2.5">
        <SocialIconLinks
          links={brand.socialLinks}
          website={brand.website}
          entityName={brand.displayName}
        />

        <div className="border-t border-slate-100 pt-3">
          <Link
            href={href}
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "relative z-10 w-full bg-slate-50/70",
            })}
          >
            View brand
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
