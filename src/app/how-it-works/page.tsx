import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildAppSignInUrl, buildAppSignUpUrl } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "How zeropotz works",
    description:
      "Browse public creator and brand profiles, request a campaign in the zeropotz app, or claim a listing for agency review.",
    alternates: { canonical: buildCanonicalUrl("/how-it-works") },
    robots: getStaticPageRobots(true),
  };
}

export default function HowItWorksPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "How it works", path: "/how-it-works" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <h1 className="text-3xl font-bold tracking-tight text-slate-900">How zeropotz works</h1>
      <p className="mt-3 text-base text-slate-600">
        Discover approved creators and brands publicly, then continue in the zeropotz app for
        campaigns, quotations, and profile ownership.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
            Step 1 · Browse
          </span>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">Explore the directory</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Search creators by platform, content category, language, or creator location, or browse
            approved brand profiles by industry.
          </p>
          <Link
            href="/creators"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
          >
            Browse creators
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
            Step 2 · Collaborate
          </span>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">Request a campaign</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Sign in to the zeropotz app as a brand to build shortlists, request agency quotations,
            and manage campaign execution.
          </p>
          <a
            href={buildAppSignUpUrl("brand")}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
          >
            Create a brand account
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
            Step 3 · Claim
          </span>
          <h2 className="mt-2 text-lg font-semibold text-slate-900">Claim or update a listing</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Open your profile and select Claim to continue in the zeropotz app and send ownership
            evidence for agency review. Use listing help for corrections or removal.
          </p>
          <a
            href={buildAppSignInUrl()}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
          >
            Sign in to app
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </div>
  );
}
