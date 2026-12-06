import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Briefcase,
  Clock,
  ExternalLink,
  Facebook,
  HelpCircle,
  Instagram,
  Languages,
  Layers,
  MapPin,
  Megaphone,
  Users,
  Youtube,
} from "lucide-react";
import { getCreatorBySlug, listCreators } from "@/lib/directory-api";
import type { PublicCreatorListItem } from "@/lib/types";
import { buildAppClaimStartUrl, buildAppListingHelpUrl } from "@/lib/env";
import {
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildCreatorJsonLd,
  buildFaqPageJsonLd,
  formatLocationLabel,
  formatMetricCount,
  formatPlatformLabel,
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
import { FollowerGrowthPanel } from "@/components/directory/follower-growth-panel";
import { CreatorCard } from "@/components/directory/creator-card";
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

  const primaryCategory = creator.categories[0] ?? null;
  let relatedCreators: PublicCreatorListItem[] = [];
  const seenRelatedIds = new Set<string>([creator.publicId]);
  try {
    if (primaryCategory) {
      const catRes = await listCreators({ category: primaryCategory.id, limit: 7 });
      if (catRes.status === "ok") {
        for (const item of catRes.data.data) {
          if (!seenRelatedIds.has(item.publicId) && relatedCreators.length < 6) {
            seenRelatedIds.add(item.publicId);
            relatedCreators.push(item);
          }
        }
      }
    }
    if (relatedCreators.length < 6) {
      const fallbackRes = await listCreators({ limit: 10 });
      if (fallbackRes.status === "ok") {
        for (const item of fallbackRes.data.data) {
          if (!seenRelatedIds.has(item.publicId) && relatedCreators.length < 6) {
            seenRelatedIds.add(item.publicId);
            relatedCreators.push(item);
          }
        }
      }
    }
  } catch {
    relatedCreators = [];
  }

  const approvedBio = creator.about || creator.summary;
  const hasOverview = Boolean(approvedBio || creator.originalBio);
  const platformStats = creator.platformStats ?? [];
  const hasPlatformStats = platformStats.length > 0 || creator.metrics.length > 0;
  const followerHistory = creator.followerHistory ?? [];
  const hasGrowth = followerHistory.length > 0;
  const portfolio = creator.portfolio ?? [];
  const hasCollaborations = portfolio.length > 0;
  const faqs = creator.faqs ?? [];
  const hasFaqs = faqs.length > 0;
  const faqJsonLd = buildFaqPageJsonLd(canonicalPath, faqs);
  const hasRelated = relatedCreators.length > 0;

  const groupedCollaborations = portfolio.reduce<
    Array<{ brandName: string; brandSlug?: string | null; items: typeof portfolio }>
  >((acc, item) => {
    const existing = acc.find(
      (g) => g.brandName.toLowerCase() === item.brandName.toLowerCase()
    );
    if (existing) {
      if (!existing.brandSlug && item.brandSlug) existing.brandSlug = item.brandSlug;
      existing.items.push(item);
    } else {
      acc.push({ brandName: item.brandName, brandSlug: item.brandSlug, items: [item] });
    }
    return acc;
  }, []);

  const sectionLinks = [
    hasOverview ? { id: "overview", label: "Overview", Icon: Layers } : null,
    hasPlatformStats ? { id: "platform-stats", label: "Platform stats", Icon: BarChart3 } : null,
    hasGrowth ? { id: "growth", label: "Growth", Icon: BarChart3 } : null,
    hasCollaborations ? { id: "brands", label: "Brand collaborations", Icon: Briefcase } : null,
    hasFaqs ? { id: "faqs", label: "FAQs", Icon: HelpCircle } : null,
    hasRelated ? { id: "related-creators", label: "Related creators", Icon: Users } : null,
  ].filter((x): x is NonNullable<typeof x> => Boolean(x));

  return (
    <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(creatorJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(faqJsonLd) }}
        />
      ) : null}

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
        {/* Identity Card (Full width in main column, Admin-panel style) */}
        <section className="rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] sm:p-6 md:col-start-1">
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
                <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">
                  {[creator.primaryHandle, creator.creatorType].filter(Boolean).join(" · ")}
                </p>
              ) : null}

              {locationLabel || creator.languages.length > 0 ? (
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 sm:text-sm">
                  {locationLabel ? (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {locationLabel}
                    </span>
                  ) : null}
                  {creator.languages.length > 0 ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Languages className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      {creator.languages.map((l) => l.label).join(" · ")}
                    </span>
                  ) : null}
                </div>
              ) : null}

              {(creator.categories.length > 0 ||
                (!creator.socialLinks?.length && creator.platforms.length > 0)) && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {creator.categories.map((c) => (
                    <Badge key={c.id} variant="secondary" className="text-[11px]">
                      {c.label}
                    </Badge>
                  ))}
                  {!creator.socialLinks?.length &&
                    creator.platforms.map((platform) => (
                      <Badge key={platform} variant="outline" className="text-[11px]">
                        {formatPlatformLabel(platform)}
                      </Badge>
                    ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Updated {new Date(creator.publicUpdatedAt).toLocaleDateString("en-IN")}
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
          </div>

          {creator.socialLinks && creator.socialLinks.length > 0 ? (
            <div className="rounded-[16px] border border-slate-200/90 bg-white p-4 shadow-2xs sm:rounded-[18px] sm:p-5">
              <h2 className="mb-3 text-base font-bold text-slate-900">Social channels</h2>
              <ProfileSocialCards
                links={creator.socialLinks}
                entityName={creator.displayName}
                layout="stack"
              />
            </div>
          ) : null}
        </aside>

        {/* Server-rendered, anchor-linked sections */}
        <div className="md:col-start-1 space-y-4">
          {sectionLinks.length > 1 ? (
            <nav
              aria-label="Profile sections"
              className="flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200/90 bg-white p-1.5 shadow-2xs"
            >
              {sectionLinks.map(({ id, label, Icon }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F39F6]"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {label}
                </a>
              ))}
            </nav>
          ) : null}

          {hasOverview ? (
            <section
              id="overview"
              className="scroll-mt-24 rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] space-y-4"
            >
              {approvedBio ? (
                <div>
                  <h2 className="text-base font-bold text-slate-900">Overview</h2>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {approvedBio}
                  </p>
                </div>
              ) : null}
              {creator.originalBio ? (
                <div className={approvedBio ? "border-t border-slate-100 pt-3.5" : ""}>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Original Social Bio
                  </h3>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                    {creator.originalBio}
                  </p>
                </div>
              ) : null}
            </section>
          ) : null}

          {hasPlatformStats ? (
            <section
              id="platform-stats"
              className="scroll-mt-24 rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] space-y-3"
            >
              <h2 className="text-base font-bold text-slate-900">Platform stats</h2>
              {platformStats.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {platformStats.map((ps, idx) => {
                    const key = ps.platform.toLowerCase();
                    const PlatformIcon =
                      key === "instagram"
                        ? Instagram
                        : key === "youtube"
                          ? Youtube
                          : key === "facebook"
                            ? Facebook
                            : BarChart3;
                    const metricTitle =
                      key === "youtube"
                        ? "YouTube subscribers"
                        : key === "facebook"
                          ? "Facebook Page followers"
                          : key === "instagram"
                            ? "Instagram followers"
                            : `${formatPlatformLabel(ps.platform)} followers`;

                    return (
                      <div
                        key={ps.accountKey || `${key}-${idx}`}
                        className="rounded-[14px] border border-slate-200/80 bg-slate-50/70 p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-100 bg-indigo-50/80 text-[#4F39F6]">
                              <PlatformIcon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900">{metricTitle}</p>
                              {ps.username ? (
                                <p className="truncate text-[11px] text-slate-500">
                                  @{ps.username.replace(/^@/, "")}
                                </p>
                              ) : null}
                            </div>
                          </div>
                          {ps.profileUrl ? (
                            <a
                              href={ps.profileUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Open ${creator.displayName} on ${formatPlatformLabel(ps.platform)}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200/60 hover:text-slate-700"
                            >
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : null}
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                          <div>
                            <p className="text-[11px] text-slate-500">
                              {key === "youtube" ? "Subscribers" : "Followers"}
                            </p>
                            <p className="mt-0.5 text-lg font-extrabold text-slate-950">
                              {formatMetricCount(String(ps.followersCount))}
                            </p>
                          </div>
                          {ps.engagementRate !== null && ps.engagementRate !== undefined ? (
                            <div>
                              <p className="text-[11px] text-slate-500">Engagement rate</p>
                              <p className="mt-0.5 text-lg font-extrabold text-slate-950">
                                {ps.engagementRate.toFixed(2)}%
                              </p>
                            </div>
                          ) : null}
                          {ps.mediaCount !== null && ps.mediaCount !== undefined ? (
                            <div>
                              <p className="text-[11px] text-slate-500">
                                {key === "youtube" ? "Videos" : "Posts"}
                              </p>
                              <p className="font-bold text-slate-900">
                                {formatMetricCount(String(ps.mediaCount))}
                              </p>
                            </div>
                          ) : null}
                          {ps.channelViews !== null && ps.channelViews !== undefined ? (
                            <div>
                              <p className="text-[11px] text-slate-500">Channel views</p>
                              <p className="font-bold text-slate-900">
                                {formatMetricCount(String(ps.channelViews))}
                              </p>
                            </div>
                          ) : null}
                        </div>

                        {ps.lastRefreshedAt ? (
                          <p className="text-[11px] text-slate-500">
                            As of {new Date(ps.lastRefreshedAt).toLocaleDateString("en-IN")}
                          </p>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {creator.metrics.map((metric) => {
                    const platformKey = metric.platform.toLowerCase();
                    const PlatformIcon =
                      platformKey === "instagram"
                        ? Instagram
                        : platformKey === "youtube"
                          ? Youtube
                          : platformKey === "facebook"
                            ? Facebook
                            : BarChart3;

                    return (
                      <div
                        key={`${metric.platform}-${metric.type}`}
                        className="flex items-start gap-3 rounded-[14px] border border-slate-200/80 bg-slate-50/70 px-4 py-3.5"
                      >
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-indigo-100 bg-indigo-50/80 text-[#4F39F6]">
                          <PlatformIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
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
              )}
            </section>
          ) : null}

          {hasGrowth ? (
            <section
              id="growth"
              className="scroll-mt-24 rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] space-y-3"
            >
              <h2 className="text-base font-bold text-slate-900">Growth</h2>
              <FollowerGrowthPanel
                platformStats={platformStats}
                followerHistory={followerHistory}
              />
            </section>
          ) : null}

          {hasCollaborations ? (
            <section
              id="brands"
              className="scroll-mt-24 rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] space-y-4"
            >
              <div>
                <h2 className="text-base font-bold text-slate-900">Brand collaborations</h2>
                <p className="text-xs text-slate-500">
                  Disclosed brand work and public content links
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {groupedCollaborations.map((group) => (
                  <div
                    key={group.brandName}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 space-y-2.5"
                  >
                    {group.brandSlug ? (
                      <Link
                        href={`/brands/${group.brandSlug}`}
                        className="inline-flex items-center gap-1 text-sm font-bold text-slate-900 hover:text-[#4F39F6] hover:underline"
                      >
                        {group.brandName}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    ) : (
                      <p className="text-sm font-bold text-slate-900">{group.brandName}</p>
                    )}
                    <ul className="space-y-2">
                      {group.items.map((item) => (
                        <li
                          key={item.id}
                          className="border-t border-slate-200/60 pt-2 text-xs first:border-t-0 first:pt-0"
                        >
                          {item.campaignTitle ? (
                            <p className="font-medium text-slate-700">{item.campaignTitle}</p>
                          ) : null}
                          <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                            <span>
                              {item.collaboratedAt
                                ? new Date(item.collaboratedAt).toLocaleDateString("en-IN")
                                : "Disclosed collaboration"}
                            </span>
                            {item.contentUrl ? (
                              <a
                                href={item.contentUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-semibold text-[#4F39F6] hover:underline"
                              >
                                View content
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </a>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          <ProfileFaqsSection items={faqs} />

        </div>
      </div>

      {hasRelated ? (
        <section
          id="related-creators"
          className="mt-4 scroll-mt-24 rounded-[16px] border border-slate-200/90 bg-white p-5 shadow-2xs sm:rounded-[18px] space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">Related creators</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCreators.map((rel) => (
              <CreatorCard key={rel.publicId} creator={rel} headingAs="h3" />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
