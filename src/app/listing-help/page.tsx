import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldAlert } from "lucide-react";
import { buildAppListingHelpUrl } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "Correct or remove a listing",
    description:
      "Request a correction, update, or removal of a creator or brand profile in the zeropotz public directory.",
    alternates: { canonical: buildCanonicalUrl("/listing-help") },
    robots: getStaticPageRobots(true),
  };
}

export default function ListingHelpPage() {
  const intakeUrl = buildAppListingHelpUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Listing help", path: "/listing-help" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <ShieldAlert className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Correct or remove a listing
        </h1>
      </div>

      <p className="mt-4 text-base leading-relaxed text-slate-600">
        If you are a creator, brand representative, or authorized agent and need to correct factual
        details or withdraw a public listing, you can submit a request without creating an account.
      </p>

      <div className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">What information to include</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
            <li>The public profile URL or name of the creator or brand listing.</li>
            <li>Whether you are requesting a factual correction, ownership review, or removal.</li>
            <li>An email address where our team can send your private reference update.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">Submit a request</h2>
          <p className="mt-2 text-sm text-slate-600">
            Requests are handled through our private intake form on the zeropotz app, which provides
            an immediate reference number.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={intakeUrl}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Open listing help request
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/privacy"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Read privacy policy
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
