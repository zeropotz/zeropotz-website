import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Briefcase, ShieldCheck, Wallet } from "lucide-react";
import { buildAppSignInUrl, buildAppSignUpUrl } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "For Creators — Claim Your Listing & Collaborate",
    description:
      "Join zeropotz as a creator, claim your public directory profile, collaborate on brand campaigns, and coordinate deliverables and payouts.",
    alternates: { canonical: buildCanonicalUrl("/for-creators") },
    robots: getStaticPageRobots(true),
  };
}

export default function ForCreatorsPage() {
  const signUpUrl = buildAppSignUpUrl("creator");
  const signInUrl = buildAppSignInUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "For Creators", path: "/for-creators" },
  ]);

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          For Creators
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Showcase your work and manage brand campaigns in one place.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Find your profile in the zeropotz directory, claim ownership for agency review, and
          manage campaign opportunities, deliverable approvals, and payouts inside the zeropotz app.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={signUpUrl}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Create Creator Account
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <Link
            href="/creators"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Find Your Listing
          </Link>
        </div>
      </section>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <BadgeCheck className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900">Find or Claim a Listing</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            If your profile is already listed in the directory, open it and select{" "}
            <strong>Claim this creator profile</strong> to verify ownership in the zeropotz app.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <Briefcase className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900">Campaign Opportunities</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Receive agency-coordinated campaign briefs, review scope and deliverables, and submit
            content for approval in your creator workspace.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <Wallet className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900">Payout Coordination</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Maintain your private payout profile inside the app. Your rates, contact details, and
            payout records are never shown on public directory pages.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <ShieldCheck className="h-6 w-6 text-indigo-600" aria-hidden="true" />
          <h2 className="mt-3 text-lg font-semibold text-slate-900">Control Your Listing</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Already have an account?{" "}
            <a href={signInUrl} className="font-medium text-indigo-700 hover:underline">
              Sign in
            </a>{" "}
            or use{" "}
            <Link href="/listing-help" className="font-medium text-indigo-700 hover:underline">
              Listing Help
            </Link>{" "}
            to request corrections or removal anytime.
          </p>
        </section>
      </div>
    </div>
  );
}
