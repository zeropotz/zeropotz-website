import type { Metadata } from "next";
import Link from "next/link";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "Directory Standards",
    description:
      "How zeropotz reviews public creator and brand listings, badge meanings, metric observation dates, corrections, and withdrawals.",
    alternates: { canonical: buildCanonicalUrl("/directory-standards") },
    robots: getStaticPageRobots(true),
  };
}

export default function DirectoryStandardsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Directory Standards", path: "/directory-standards" },
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Directory Standards</h1>
      <p className="mt-3 text-base text-slate-600">
        Transparency rules for how public creator and brand profiles are published, updated,
        claimed, and withdrawn on zeropotz.
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-xs">
        <section>
          <h2 className="text-base font-semibold text-slate-900">1. Publication review</h2>
          <p className="mt-2">
            Every public listing is a narrow, agency-reviewed snapshot. Private contact details,
            creator rates, quotations, bank or tax records, and private campaign files are excluded
            from all public routes.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">2. Claimed badge meaning</h2>
          <p className="mt-2">
            A <strong>Claimed</strong> badge indicates that an authorized creator or brand
            representative has verified ownership of the listing through the zeropotz app and agency
            review.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Platform metrics &amp; observation dates
          </h2>
          <p className="mt-2">
            When shown, platform counts (such as YouTube subscribers or Instagram followers) are
            displayed per platform with their source label and observation date. We do not publish
            cross-platform sums or unverified estimates.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">4. Corrections &amp; withdrawal</h2>
          <p className="mt-2">
            Anyone can request a factual correction or listing removal via{" "}
            <Link href="/listing-help" className="font-medium text-indigo-700 hover:underline">
              Listing Help
            </Link>
            . Withdrawn listings and their public media assets are disabled immediately at the
            origin.
          </p>
        </section>
      </div>
    </div>
  );
}
