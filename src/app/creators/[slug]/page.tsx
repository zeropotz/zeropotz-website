import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  Facebook,
  Instagram,
  Languages,
  MapPin,
  Megaphone,
  Youtube,
} from "lucide-react";
import { getCreatorBySlug } from "@/lib/directory-api";
import { buildAppClaimStartUrl, buildAppListingHelpUrl } from "@/lib/env";
import {
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildCreatorJsonLd,
  formatLocationLabel,
  formatMetricCount,
  formatPlatformLabel,
  getProfileRobots,
} from "@/lib/seo";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { VerificationBadge } from "@/components/ui/verification-badge";
import { ShareButton } from "@/components/directory/share-button";
import { ProfileSocialCards } from "@/components/directory/profile-social-cards";
import { CreatorInsightsTabs } from "@/components/directory/creator-insights-tabs";
import { OutageBanner } from "@/components/directory/outage-banner";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const result = await getCreatorBySlug(slug);

  if (result.status !== "ok") {
    return {
      title: "Creator profile",
      robots: { index: false, follow: false },
    };
  }

  const creator = result.data.data;
  const categoryLabel = creator.categories[0]?.label;
  const title = categoryLabel
    ? `${creator.displayName}, ${categoryLabel} Creator`
    : creator.displayName;
  const description =
    creator.summary ||
    creator.about ||
    `View ${creator.displayName}'s approved creator profile on zeropotz.`;

  return {
    title,
    description,
    alternates: {
      canonical: buildCanonicalUrl(`/creators/${creator.slug}`),
    },
    robots: getProfileRobots(creator.indexEligible),
  };
}

export default async function CreatorProfilePage({ params }: { params: Params }) {
  const { slug } = await params;
  const result = await getCreatorBySlug(slug);

  if (result.status === "alias") {
    permanentRedirect(`/creators/${result.canonicalSlug}`);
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
            This creator profile has been withdrawn from the public zeropotz directory.
          </p>
          <div className="mt-5">
            <Link href="/creators" className={buttonVariants({ variant: "default" })}>
              Creators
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

  const creator = result.data.data;
  const locationLabel = formatLocationLabel(creator.creatorLocation);
  const claimUrl = buildAppClaimStartUrl(creator.publicId);
  const helpUrl = buildAppListingHelpUrl(creator.publicId);
  const canonicalPath = `/creators/${creator.slug}`;
  const creatorJsonLd = buildCreatorJsonLd(creator);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Creators", path: "/creators" },
    { name: creator.displayName, path: canonicalPath },
  ]);

  const hasMetrics = creator.metrics.length > 0;

  return (
    <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creatorJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-4">
        <Link
          href="/creators"
          className="inline-flex items-center gap-1.5 rounded-full px-1 py-1 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F39F6] sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to creators
        </Link>
      </nav>

      <div className="space-y-4 md:grid md:grid-cols-[minmax(0,1fr)_248px] md:items-start md:gap-5 md:space-y-0 min-[1101px]:grid-cols-[minmax(0,1fr)_310px] min-[1101px]:gap-6">
        {/* Identity Card (Admin-panel style, no cover banner) */}
        <section className="rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] sm:p-6 md:col-start-1">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <EntityAvatar
                name={creator.displayName}
                image={creator.image}
                size="md"
                className="h-16 w-16 shrink-0 text-base ring-2 ring-indigo-100"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
                    {creator.displayName}
                  </h1>
                  <VerificationBadge badge={creator.verificationBadge} size="md" />
                  {creator.ownership.claimed ? (
                    <Badge variant="success">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Claimed
                    </Badge>
                  ) : null}
                </div>

                {creator.primaryHandle || creator.creatorType ? (
                  <p className="mt-0.5 text-xs font-medium text-slate-500 sm:text-sm">
                    {[creator.primaryHandle, creator.creatorType].filter(Boolean).join(" · ")}
                  </p>
                ) : null}

                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                  {locationLabel ? (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {locationLabel}
                    </span>
                  ) : null}
                  {creator.languages.length > 0 ? (
                    <span className="inline-flex items-center gap-1">
                      <Languages className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {creator.languages.map((l) => l.label).join(" · ")}
                    </span>
                  ) : null}
                </div>

                {(creator.categories.length > 0 || creator.languages.length > 0) && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {creator.categories.map((c) => (
                      <Badge key={c.id} variant="secondary" className="text-[11px]">
                        {c.label}
                      </Badge>
                    ))}
                    {creator.languages.map((l) => (
                      <Badge key={l.id} variant="outline" className="text-[11px]">
                        {l.label}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="shrink-0">
              {creator.socialLinks && creator.socialLinks.length > 0 ? (
                <ProfileSocialCards
                  links={creator.socialLinks}
                  entityName={creator.displayName}
                />
              ) : creator.platforms.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {creator.platforms.map((platform) => (
                    <Badge key={platform} variant="secondary" className="px-2.5 py-0.5 text-[11px]">
                      {formatPlatformLabel(platform)}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Updated {new Date(creator.publicUpdatedAt).toLocaleDateString("en-IN")}
            </span>
          </div>
        </section>

        {/* Profile Actions Rail (Mobile: right after identity; Tablet/Desktop: sticky right rail) */}
        <aside
          aria-label="Profile actions"
          className="rounded-[16px] border border-slate-200/90 bg-white p-4 shadow-2xs sm:rounded-[18px] sm:p-5 md:col-start-2 md:row-span-3 md:row-start-1 md:sticky md:top-24 md:max-h-[calc(100vh-7rem)] md:overflow-y-auto"
        >
          <h2 className="text-base font-bold text-slate-900">Profile actions</h2>

          <div className="mt-3.5 space-y-2.5">
            <Link
              href={`/start-a-campaign?creator=${encodeURIComponent(creator.slug)}&creatorName=${encodeURIComponent(creator.displayName)}&creatorId=${encodeURIComponent(creator.publicId)}`}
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
                creator.ownership.canRequestClaim
                  ? "grid grid-cols-2 gap-2 md:grid-cols-1"
                  : "grid grid-cols-1 gap-2"
              }
            >
              {creator.ownership.canRequestClaim ? (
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
                title={creator.displayName}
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
        </aside>

        {/* Revamped Overview, Bio, Social Stats & Graphs, Starting Rates, Campaigns & Portfolio */}
        <div className="md:col-start-1 space-y-4">
          <CreatorInsightsTabs
            about={creator.about || creator.summary}
            originalBio={creator.originalBio}
            platformStats={creator.platformStats}
            followerHistory={creator.followerHistory}
            startingRates={creator.startingRates}
            portfolio={creator.portfolio}
            campaignSummary={creator.campaignSummary}
          />

          {hasMetrics ? (
            <section className="rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px]">
              <h2 className="text-base font-bold text-slate-900">Metrics</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {creator.metrics.map((metric) => {
                  const platformKey = metric.platform.toLowerCase();
                  const PlatformIcon =
                    platformKey === "instagram"
                      ? Instagram
                      : platformKey === "youtube"
                        ? Youtube
                        : platformKey === "facebook"
                          ? Facebook
                          : null;

                  return (
                    <div
                      key={`${metric.platform}-${metric.type}`}
                      className="flex items-start gap-3 rounded-[14px] border border-slate-200/80 bg-slate-50/70 px-4 py-3.5"
                    >
                      {PlatformIcon ? (
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-indigo-100 bg-indigo-50/80 text-[#4F39F6]">
                          <PlatformIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      ) : null}
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-slate-500">
                          {metric.sourceLabel} {metric.type}
                        </div>
                        <div className="mt-0.5 text-2xl font-extrabold text-slate-950 tabular-nums">
                          {formatMetricCount(metric.value)}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500">
                          As of {new Date(metric.observedAt).toLocaleDateString("en-IN")}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
