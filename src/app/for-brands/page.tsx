import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, FileBarChart2, ShieldCheck } from "lucide-react";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "For Brands — Managed Influencer Campaigns",
    description:
      "Learn how zeropotz manages influencer campaigns for brands from brief and creator shortlists through approvals, execution, and reporting.",
    alternates: { canonical: buildCanonicalUrl("/for-brands") },
    robots: getStaticPageRobots(true),
  };
}

export default function ForBrandsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "For Brands", path: "/for-brands" },
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          For Brands
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Managed influencer campaigns, from brief to report.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          zeropotz handles creator outreach, pricing negotiations, deliverable tracking, and
          campaign reporting so your brand team reviews curated options and clear outcomes.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/start-a-campaign"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Start a Campaign
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/creators"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Explore Creators
          </Link>
        </div>
      </section>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <ClipboardList className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900">1. Brief &amp; Shortlist</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Submit your campaign goal, target market, and timeline. Our agency team qualifies your
            inquiry, onboards your brand workspace, and prepares an agency-reviewed creator
            shortlist.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <CheckCircle2 className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900">2. Quotes &amp; Approvals</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Review agency quotations, confirm creators, and approve deliverables inside your
            zeropotz brand portal while we coordinate creator communications and scheduling.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <ShieldCheck className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900">3. Payments &amp; Execution</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            zeropotz manages commercial invoicing, creator payouts, and deliverable verification
            without exposing private creator contacts or rate-card negotiations.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <FileBarChart2 className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900">4. Campaign Reporting</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Track campaign progress and review verified deliverable reports in the zeropotz app once
            content goes live.
          </p>
        </section>
      </div>
    </div>
  );
}
