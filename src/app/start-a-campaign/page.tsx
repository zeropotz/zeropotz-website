import type { Metadata } from "next";
import { buildAppSignUpUrl } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";
import { CampaignInquiryForm } from "@/components/directory/campaign-inquiry-form";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pickFirst(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

export function generateMetadata(): Metadata {
  return {
    title: "Start a Campaign",
    description:
      "Submit a signed-out campaign inquiry to the zeropotz agency team with your goals, target market, and optional creator preferences.",
    alternates: { canonical: buildCanonicalUrl("/start-a-campaign") },
    robots: getStaticPageRobots(true),
  };
}

export default async function StartACampaignPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const raw = await searchParams;
  const creatorSlug = pickFirst(raw.creator);
  const creatorPublicId = pickFirst(raw.creatorId);
  const creatorName = pickFirst(raw.creatorName);
  const topic = pickFirst(raw.topic);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Start a Campaign", path: "/start-a-campaign" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mb-8">
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          Agency Intake
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Start a campaign with zeropotz
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Share your campaign brief below. Our team will qualify your goals, onboard your brand,
          and coordinate creator selection, quotes, and execution.
        </p>
      </div>

      <CampaignInquiryForm
        initialCreatorSlug={creatorSlug}
        initialCreatorPublicId={creatorPublicId}
        initialCreatorName={creatorName}
        initialTopic={topic}
        fallbackBrandSignUpUrl={buildAppSignUpUrl("brand")}
      />
    </div>
  );
}
