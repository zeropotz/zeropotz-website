import type { Metadata } from "next";
import Link from "next/link";
import { buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "Privacy Policy",
    description: "Privacy policy for the zeropotz public creator and brand directory.",
    alternates: { canonical: buildCanonicalUrl("/privacy") },
    robots: getStaticPageRobots(true),
  };
}

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Privacy Policy</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: December 2026</p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-xs">
        <section>
          <h2 className="text-base font-semibold text-slate-900">1. Public directory scope</h2>
          <p className="mt-2">
            The zeropotz public directory displays only agency-approved profile snapshots for
            creators and brands. Private contact details, commercial pricing, quotations, bank or
            tax records, and private campaign files are never published on this website.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">2. Corrections and removal</h2>
          <p className="mt-2">
            Individuals, brands, or authorized representatives may request a factual correction or
            listing withdrawal at any time through{" "}
            <Link href="/listing-help" className="font-medium text-indigo-700 hover:underline">
              Listing help
            </Link>
            . Withdrawn listings and associated public media assets are disabled immediately at the
            origin.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">3. Authentication and accounts</h2>
          <p className="mt-2">
            Account sign-in, sign-up, and profile ownership claims take place on the zeropotz app,
            using host-scoped session cookies and explicit user confirmation.
          </p>
        </section>
      </div>
    </div>
  );
}
