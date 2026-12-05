import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  MapPin,
  ShieldQuestion,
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
import { VerificationBadge } from "@/components/ui/verification-badge";
import { ShareButton } from "@/components/directory/share-button";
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
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <h1 className="text-2xl font-bold text-slate-900">This listing is no longer available</h1>
          <p className="mt-2 text-sm text-slate-600">
            This brand profile has been withdrawn from the public zeropotz directory.
          </p>
          <div className="mt-6">
            <Link
              href="/brands"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Browse brands
            </Link>
          </div>
        </div>
      </div>
    );
  }
  if (result.status === "unavailable") {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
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

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-5">
        <Link
          href="/brands"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to brands
        </Link>
      </nav>

      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <EntityAvatar name={brand.displayName} image={brand.image} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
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

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600">
                {brand.industry ? (
                  <span className="inline-flex items-center gap-1.5 font-medium text-indigo-700">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    {brand.industry.label}
                  </span>
                ) : null}
                {brand.operatingRegion ? (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    {brand.operatingRegion}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <ShareButton canonicalPath={canonicalPath} title={brand.displayName} label="Share brand" />
            {brand.ownership.canRequestClaim ? (
              <a
                href={claimUrl}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Claim this brand profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {brand.about || brand.summary ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-semibold text-slate-900">About {brand.displayName}</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {brand.about || brand.summary}
              </p>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-semibold text-slate-900">
              Continue in the zeropotz app
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Sign in or create an account to request ownership of this brand listing or manage your
              workspace.
            </p>
            {brand.ownership.canRequestClaim ? (
              <a
                href={claimUrl}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
              >
                Claim this brand profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            <a
              href={helpUrl}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <ShieldQuestion className="h-4 w-4" aria-hidden="true" />
              Correct or remove listing
            </a>
          </section>
        </aside>
      </div>
    </div>
  );
}
