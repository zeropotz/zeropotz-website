import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  MapPin,
} from "lucide-react";
import { getBrandBySlug } from "@/lib/directory-api";
import { buildAppClaimStartUrl, buildAppListingHelpUrl } from "@/lib/env";
import {
  buildBrandJsonLd,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  getProfileRobots,
} from "@/lib/seo";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { VerificationBadge } from "@/components/ui/verification-badge";
import { ShareButton } from "@/components/directory/share-button";
import { SocialIconLinks } from "@/components/directory/social-icon-links";
import { OutageBanner } from "@/components/directory/outage-banner";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const result = await getBrandBySlug(slug);

  if (result.status !== "ok") {
    return {
      title: "Brand profile",
      robots: { index: false, follow: false },
    };
  }

  const brand = result.data.data;
  const description =
    brand.summary ||
    brand.about ||
    `View ${brand.displayName}'s approved brand profile on zeropotz.`;

  return {
    title: `${brand.displayName} Brand Profile`,
    description,
    alternates: {
      canonical: buildCanonicalUrl(`/brands/${brand.slug}`),
    },
    robots: getProfileRobots(brand.indexEligible),
  };
}

export default async function BrandProfilePage({ params }: { params: Params }) {
  const { slug } = await params;
  const result = await getBrandBySlug(slug);

  if (result.status === "alias") {
    permanentRedirect(`/brands/${result.canonicalSlug}`);
  }
  if (result.status === "not_found" || result.status === "invalid") {
    notFound();
  }
  if (result.status === "withdrawn") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <h1 className="text-xl font-bold text-slate-900">Listing unavailable</h1>
          <p className="mt-2 text-sm text-slate-600">
            This brand profile has been withdrawn from the public zeropotz directory.
          </p>
          <div className="mt-5">
            <Link href="/brands" className={buttonVariants({ variant: "default" })}>
              Brands
            </Link>
          </div>
        </div>
      </div>
    );
  }
  if (result.status === "unavailable") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <OutageBanner />
      </div>
    );
  }

  const brand = result.data.data;
  const claimUrl = buildAppClaimStartUrl(brand.publicId);
  const helpUrl = buildAppListingHelpUrl(brand.publicId);
  const canonicalPath = `/brands/${brand.slug}`;
  const brandJsonLd = buildBrandJsonLd(brand);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Brands", path: "/brands" },
    { name: brand.displayName, path: canonicalPath },
  ]);

  const hasAbout = Boolean(brand.about || brand.summary);

  return (
    <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-5 sm:py-7">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-3">
        <Link
          href="/brands"
          aria-label="Back to brands"
          className={buttonVariants({ variant: "ghost", size: "sm", className: "-ml-2 text-slate-600" })}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Brands
        </Link>
      </nav>

      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
            <EntityAvatar
              name={brand.displayName}
              image={brand.image}
              size="md"
              className="h-16 w-16 text-base"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                  {brand.displayName}
                </h1>
                <VerificationBadge badge={brand.verificationBadge} size="md" />
                {brand.ownership.claimed ? (
                  <Badge variant="success">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Claimed
                  </Badge>
                ) : null}
              </div>

                {brand.primaryHandle ? (
                  <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                    {brand.primaryHandle}
                  </p>
                ) : null}
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 sm:text-sm">
                {brand.industry ? (
                  <span className="inline-flex items-center gap-1.5 font-medium text-indigo-700">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {brand.industry.label}
                  </span>
                ) : null}
                {brand.operatingRegion ? (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {brand.operatingRegion}
                  </span>
                ) : null}
              </div>
              <SocialIconLinks
                links={brand.socialLinks}
                website={brand.website}
                entityName={brand.displayName}
                className="mt-3"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
            <Link href="/start-a-campaign" className={buttonVariants({ variant: "default" })}>
              Start campaign
            </Link>
            {brand.ownership.canRequestClaim ? (
              <a href={claimUrl} className={buttonVariants({ variant: "outline" })}>
                Claim profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <ShareButton canonicalPath={canonicalPath} title={brand.displayName} />
          </div>
        </div>
      </section>

      {hasAbout ? (
        <section className="mt-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <h2 className="text-sm font-semibold text-slate-900">About</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
            {brand.about || brand.summary}
          </p>
        </section>
      ) : null}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-slate-500">
        <span>Need a correction or removal? Submit a private request.</span>
        <a href={helpUrl} className="font-medium text-indigo-700 hover:underline">
          Listing help
        </a>
      </div>
    </div>
  );
}
