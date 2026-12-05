import type { Metadata } from "next";
import Link from "next/link";
import { buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "Terms of Service",
    description: "Terms of service for using the zeropotz public creator and brand directory.",
    alternates: { canonical: buildCanonicalUrl("/terms") },
    robots: getStaticPageRobots(true),
  };
}

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Terms of Service</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-xs">
        <section>
          <h2 className="text-base font-semibold text-slate-900">1. Directory use</h2>
          <p className="mt-2">
            The zeropotz public directory is provided for discovering approved creators and brands.
            Automated scraping that exceeds published rate limits or misuses listing data is
            prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">2. Profile claims &amp; accuracy</h2>
          <p className="mt-2">
            Ownership claims require verification through the zeropotz app and agency review.
            Submitting false ownership claims or impersonating a creator or brand is prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">3. Listing updates</h2>
          <p className="mt-2">
            To request a correction or removal, visit{" "}
            <Link href="/listing-help" className="font-medium text-indigo-700 hover:underline">
              Listing help
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
