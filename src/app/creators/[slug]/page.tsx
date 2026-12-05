import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Languages,
  MapPin,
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

  const hasAbout = Boolean(creator.about || creator.summary);
  const hasMetrics = creator.metrics.length > 0;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creatorJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-3">
        <Link
          href="/creators"
          aria-label="Back to creators"
          className={buttonVariants({ variant: "ghost", size: "sm", className: "-ml-2 text-slate-600" })}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Creators
        </Link>
      </nav>

      <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 items-start gap-3.5 sm:gap-4">
            <EntityAvatar
              name={creator.displayName}
              image={creator.image}
              size="md"
              className="h-16 w-16 text-base"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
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

              {creator.categories.length > 0 ? (
                <p className="mt-1 text-sm font-medium text-indigo-700">
                  {creator.categories.map((c) => c.label).join(" · ")}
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

              {creator.platforms.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {creator.platforms.map((platform) => (
                    <Badge key={platform} variant="default">
                      {formatPlatformLabel(platform)}
                    </Badge>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
            <Link
              href={`/start-a-campaign?creator=${encodeURIComponent(creator.slug)}&creatorName=${encodeURIComponent(creator.displayName)}&creatorId=${encodeURIComponent(creator.publicId)}`}
              className={buttonVariants({ variant: "default" })}
            >
              Start campaign
            </Link>
            {creator.ownership.canRequestClaim ? (
              <a href={claimUrl} className={buttonVariants({ variant: "outline" })}>
                Claim profile
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            <ShareButton canonicalPath={canonicalPath} title={creator.displayName} />
          </div>
        </div>
      </section>

      {hasAbout || hasMetrics ? (
        <div
          className={
            hasAbout && hasMetrics
              ? "mt-4 grid gap-4 md:grid-cols-2"
              : "mt-4 space-y-4"
          }
        >
          {hasAbout ? (
            <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
              <h2 className="text-sm font-semibold text-slate-900">About</h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {creator.about || creator.summary}
              </p>
            </section>
          ) : null}

          {hasMetrics ? (
            <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
              <h2 className="text-sm font-semibold text-slate-900">Metrics</h2>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {creator.metrics.map((metric) => (
                  <div
                    key={`${metric.platform}-${metric.type}`}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3"
                  >
                    <div className="text-xs font-medium text-slate-500">
                      {metric.sourceLabel} · {metric.type}
                    </div>
                    <div className="mt-0.5 text-xl font-bold text-slate-900 tabular-nums">
                      {formatMetricCount(metric.value)}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      As of {new Date(metric.observedAt).toLocaleDateString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>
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
