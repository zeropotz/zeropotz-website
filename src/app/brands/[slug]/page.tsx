import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Clock,
  MapPin,
  Megaphone,
} from "lucide-react";
import { getBrandBySlug } from "@/lib/directory-api";
import { buildAppClaimStartUrl, buildAppListingHelpUrl } from "@/lib/env";
import {
  buildBrandJsonLd,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildFaqPageJsonLd,
  getProfileRobots,
  safeJsonLdStringify,
} from "@/lib/seo";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { VerificationBadge } from "@/components/ui/verification-badge";
import { ShareButton } from "@/components/directory/share-button";
import { ProfileSocialCards } from "@/components/directory/profile-social-cards";
import { ProfileFaqsSection } from "@/components/directory/profile-faqs-section";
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
  const faqs = brand.faqs ?? [];
  const faqJsonLd = buildFaqPageJsonLd(canonicalPath, faqs);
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
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(brandJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(faqJsonLd) }}
        />
      ) : null}

      <nav aria-label="Breadcrumb" className="mb-4">
        <Link
          href="/brands"
          className="inline-flex items-center gap-1.5 rounded-full px-1 py-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F39F6] sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to brands
        </Link>
      </nav>

      <div className="space-y-4 md:grid md:grid-cols-[minmax(0,1fr)_248px] md:items-start md:gap-5 md:space-y-0 min-[1101px]:grid-cols-[minmax(0,1fr)_310px] min-[1101px]:gap-6">
        {/* Brand Identity Card (Full width in main column, Admin-panel style) */}
        <section className="rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] sm:p-6 md:col-start-1">
          <div className="flex min-w-0 items-start gap-4">
            <EntityAvatar
              name={brand.displayName}
              image={brand.image}
              size="md"
              className="h-16 w-16 shrink-0 text-base ring-2 ring-indigo-100"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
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
                <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                  {brand.primaryHandle}
                </p>
              ) : null}

              {brand.operatingRegion ? (
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    {brand.operatingRegion}
                  </span>
                </div>
              ) : null}

              {brand.industry ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="inline-flex items-center gap-1 text-[11px]">
                    <Building2 className="h-3 w-3" aria-hidden="true" />
                    {brand.industry.label}
                  </Badge>
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Updated {new Date(brand.publicUpdatedAt).toLocaleDateString("en-IN")}
            </span>
          </div>
        </section>

        {/* Right Sidebar: Profile Actions + Social Channels */}
        <aside
          aria-label="Profile actions and social channels"
          className="space-y-4 md:col-start-2 md:row-span-2 md:row-start-1 md:sticky md:top-24"
        >
          <div className="rounded-[16px] border border-slate-200/90 bg-white p-4 shadow-2xs sm:rounded-[18px] sm:p-5">
            <h2 className="text-base font-bold text-slate-900">Profile actions</h2>

            <div className="mt-3.5 space-y-2.5">
              <Link
                href="/start-a-campaign"
                className={buttonVariants({
                  variant: "default",
                  className:
                    "min-h-[44px] w-full bg-[#4F39F6] text-sm font-semibold text-white hover:bg-[#432DD7]",
                })}
              >
                <Megaphone className="h-4 w-4" aria-hidden="true" />
                Start campaign
              </Link>

              <div
                className={
                  brand.ownership.canRequestClaim
                    ? "grid grid-cols-2 gap-2 md:grid-cols-1"
                    : "grid grid-cols-1 gap-2"
                }
              >
                {brand.ownership.canRequestClaim ? (
                  <a
                    href={claimUrl}
                    className={buttonVariants({
                      variant: "outline",
                      className: "min-h-[42px] w-full text-xs sm:text-sm",
                    })}
                  >
                    <span>Claim profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                <ShareButton
                  canonicalPath={canonicalPath}
                  title={brand.displayName}
                  className="min-h-[42px] w-full text-xs sm:text-sm"
                />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs">
              <span className="text-slate-500">Need a correction or removal?</span>
              <a
                href={helpUrl}
                className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#4F39F6] hover:underline"
              >
                Listing help
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {((brand.socialLinks && brand.socialLinks.length > 0) || brand.website) ? (
            <div className="rounded-[16px] border border-slate-200/90 bg-white p-4 shadow-2xs sm:rounded-[18px] sm:p-5">
              <h2 className="mb-3 text-base font-bold text-slate-900">Social channels</h2>
              <ProfileSocialCards
                links={brand.socialLinks}
                website={brand.website}
                entityName={brand.displayName}
                layout="stack"
              />
            </div>
          ) : null}
        </aside>

        {/* About Section */}
        {hasAbout ? (
          <section className="rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] md:col-start-1">
            <h2 className="text-base font-bold text-slate-900">About</h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {brand.about || brand.summary}
            </p>
          </section>
        ) : null}

        <ProfileFaqsSection items={faqs} className="md:col-start-1" />
      </div>
    </div>
  );
}
