import Link from "next/link";
import { Building2, MapPin, ArrowRight } from "lucide-react";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { Badge } from "@/components/ui/badge";
import { VerificationBadge } from "@/components/ui/verification-badge";
import { ShareButton } from "@/components/directory/share-button";
import type { PublicBrandListItem } from "@/lib/types";

export function BrandCard({ brand }: { brand: PublicBrandListItem }) {
  const href = `/brands/${brand.slug}`;

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-shadow hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <EntityAvatar name={brand.displayName} image={brand.image} size="md" />
            <div className="min-w-0">
              <h2 className="flex items-center gap-1.5 text-base font-semibold text-slate-900">
                <Link
                  href={href}
                  className="truncate rounded-sm hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                >
                  {brand.displayName}
                </Link>
                <VerificationBadge badge={brand.verificationBadge} size="sm" />
              </h2>
              {brand.industry ? (
                <p className="mt-0.5 truncate text-xs font-medium text-indigo-700">
                  {brand.industry.label}
                </p>
              ) : null}
            </div>
          </div>

          <ShareButton
            canonicalPath={href}
            title={brand.displayName}
            label="Share brand"
            compact
          />
        </div>

        {brand.summary ? (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
            {brand.summary}
          </p>
        ) : null}

        <dl className="mt-3.5 space-y-1.5 text-xs text-slate-600">
          {brand.industry ? (
            <div className="flex items-center gap-1.5">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <dt className="sr-only">Industry</dt>
              <dd className="truncate">{brand.industry.label}</dd>
            </div>
          ) : null}
          {brand.operatingRegion ? (
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <dt className="sr-only">Operating region</dt>
              <dd className="truncate">{brand.operatingRegion}</dd>
            </div>
          ) : null}
        </dl>

        {brand.industry ? (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            <Badge variant="secondary">{brand.industry.label}</Badge>
          </div>
        ) : null}
      </div>

      <div className="mt-5 border-t border-slate-100 pt-3.5">
        <Link
          href={href}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-slate-50 px-3.5 text-sm font-medium text-slate-900 transition-colors hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          View brand
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
