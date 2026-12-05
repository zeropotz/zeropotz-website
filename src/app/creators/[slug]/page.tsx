import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Languages,
  MapPin,
  ShieldQuestion,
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
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <h1 className="text-2xl font-bold text-slate-900">This listing is no longer available</h1>
          <p className="mt-2 text-sm text-slate-600">
            This creator profile has been withdrawn from the public zeropotz directory.
          </p>
          <div className="mt-6">
            <Link
              href="/creators"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Browse creators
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

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creatorJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-5">
        <Link
          href="/creators"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to creators
        </Link>
      </nav>

      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <EntityAvatar name={creator.displayName} image={creator.image} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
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

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600">
                {locationLabel ? (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    {locationLabel}
                  </span>
                ) : null}
                {creator.languages.length > 0 ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Languages className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    {creator.languages.map((l) => l.label).join(" and ")}
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <ShareButton canonicalPath={canonicalPath} title={creator.displayName} />
            <Link
              href={`/start-a-campaign?creator=${encodeURIComponent(creator.slug)}&creatorName=${encodeURIComponent(creator.displayName)}&creatorId=${encodeURIComponent(creator.publicId)}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Discuss a Campaign with This Creator
            </Link>
            {creator.ownership.canRequestClaim ? (
              <a
                href={claimUrl}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Claim this creator profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        {creator.platforms.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
            {creator.platforms.map((platform) => (
              <Badge key={platform} variant="default">
                {formatPlatformLabel(platform)}
              </Badge>
            ))}
          </div>
        ) : null}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {creator.about || creator.summary ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-semibold text-slate-900">About {creator.displayName}</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {creator.about || creator.summary}
              </p>
            </section>
          ) : null}

          {creator.metrics.length > 0 ? (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <h2 className="text-lg font-semibold text-slate-900">Approved platform figures</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {creator.metrics.map((metric) => (
                  <div
                    key={`${metric.platform}-${metric.type}`}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                  >
                    <div className="text-xs font-medium text-slate-500">
                      {metric.sourceLabel} · {metric.type}
                    </div>
                    <div className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                      {formatMetricCount(metric.value)}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Observed {new Date(metric.observedAt).toLocaleDateString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-semibold text-slate-900">
              Continue in the zeropotz app
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Sign in or create an account to start a campaign with zeropotz or request ownership of
              this profile.
            </p>
            {creator.ownership.canRequestClaim ? (
              <a
                href={claimUrl}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
              >
                Claim this creator profile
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
