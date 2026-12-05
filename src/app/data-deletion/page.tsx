import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { buildAppListingHelpUrl, buildAppSignInUrl } from "@/lib/env";
import { buildBreadcrumbJsonLd, buildCanonicalUrl, getStaticPageRobots } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return {
    title: "Data Deletion",
    description:
      "How to disconnect connected social accounts, request account or data deletion, or remove a public directory listing on zeropotz.",
    alternates: { canonical: buildCanonicalUrl("/data-deletion") },
    robots: getStaticPageRobots(true),
  };
}

export default function DataDeletionPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Data Deletion", path: "/data-deletion" },
  ]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Data Deletion</h1>
      <p className="mt-3 text-base text-slate-600">
        How to disconnect social accounts, delete stored account data, or remove a public directory
        listing from zeropotz.
      </p>

      <div className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-xs">
        <section>
          <h2 className="text-base font-semibold text-slate-900">
            1. Disconnect connected social accounts
          </h2>
          <p className="mt-2">
            Creators with an active zeropotz account can sign in to their workspace settings to
            revoke YouTube, Instagram, or Facebook OAuth connections at any time.
          </p>
          <a
            href={buildAppSignInUrl()}
            className="mt-3 inline-flex items-center gap-1.5 font-medium text-indigo-700 hover:underline"
          >
            Sign in to manage account settings
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            2. Remove a public directory listing
          </h2>
          <p className="mt-2">
            To withdraw a public creator or brand profile (including its public media assets) from
            this directory without signing in, submit a removal request via Listing Help.
          </p>
          <div className="mt-3 flex flex-wrap gap-4">
            <a
              href={buildAppListingHelpUrl()}
              className="inline-flex items-center gap-1.5 font-medium text-indigo-700 hover:underline"
            >
              Submit removal request
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/listing-help"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:underline"
            >
              Read Listing Help guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-base font-semibold text-slate-900">
            3. Delete stored account data
          </h2>
          <p className="mt-2">
            If you need full deletion of stored account or campaign records (subject to statutory
            invoicing/tax retention rules), submit a request through the private intake form with
            your registered email address.
          </p>
        </section>
      </div>
    </div>
  );
}
