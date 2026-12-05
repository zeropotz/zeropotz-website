import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildAppSignUpUrl } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "About zeropotz",
    description:
      "Learn about the zeropotz public creator and brand directory, agency-reviewed listings, and how campaigns run in the zeropotz app.",
    alternates: { canonical: buildCanonicalUrl("/about") },
    robots: getStaticPageRobots(true),
  };
}

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">About zeropotz</h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        zeropotz connects brands and creators through agency-managed workflows. This public
        directory makes it easy to discover approved creator and brand profiles without signing in.
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">What appears in the directory</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Listings show only agency-approved public summaries, categories, languages, verified
            creator locations, and approved platform figures. Private contact details, pricing,
            quotations, and campaign records remain strictly inside the zeropotz app.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">Agency-managed collaboration</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Brands use the zeropotz app to shortlist creators, request quotations, and track
            campaign deliverables. Creators use the app to claim their profile, manage social
            connections, and collaborate with brands.
          </p>
        </section>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/creators"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Explore creators
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={buildAppSignUpUrl()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Open zeropotz app
          </a>
        </div>
      </div>
    </div>
  );
}
