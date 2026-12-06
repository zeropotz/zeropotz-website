import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildAppSignInUrl } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "Help & Contact",
    description:
      "Get help with brand campaigns, zeropotz app accounts, public directory listings, or privacy and data deletion requests.",
    alternates: { canonical: buildCanonicalUrl("/help") },
    robots: getStaticPageRobots(true),
  };
}

export default function HelpPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Help & Contact", path: "/help" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Help &amp; Contact</h1>
      <p className="mt-3 text-base text-slate-600">
        Choose the path that matches your question so it reaches the right zeropotz team.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-slate-900">Campaign inquiries</h2>
          <p className="mt-2 text-sm text-slate-600">
            Want to launch a brand campaign or discuss working with a listed creator?
          </p>
          <Link
            href="/start-a-campaign"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
          >
            Start a Campaign
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-slate-900">Account &amp; workspace access</h2>
          <p className="mt-2 text-sm text-slate-600">
            Need help signing in, resetting your password, or managing an existing campaign?
          </p>
          <a
            href={buildAppSignInUrl()}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
          >
            Sign in to zeropotz app
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-slate-900">Directory corrections &amp; removal</h2>
          <p className="mt-2 text-sm text-slate-600">
            Report inaccurate details, duplicate profiles, impersonation, or request withdrawal.
          </p>
          <Link
            href="/listing-help"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
          >
            Open Listing Help
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-semibold text-slate-900">Privacy &amp; data deletion</h2>
          <p className="mt-2 text-sm text-slate-600">
            Disconnect social accounts, delete stored account data, or review our privacy policy.
          </p>
          <Link
            href="/data-deletion"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
          >
            Data Deletion instructions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
