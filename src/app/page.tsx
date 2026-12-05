import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Search, ShieldCheck, Sparkles, Users } from "lucide-react";
import { listBrands, listCreators } from "@/lib/directory-api";
import { buildCanonicalUrl, buildOrganizationJsonLd, getStaticPageRobots } from "@/lib/seo";
import { CreatorCard } from "@/components/directory/creator-card";
import { BrandCard } from "@/components/directory/brand-card";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  return {
    title: "Influencer campaigns, managed by zeropotz",
    description:
      "Influencer campaigns, managed by zeropotz. Browse approved creators and brands, submit a campaign inquiry, or claim your public listing.",
    alternates: {
      canonical: buildCanonicalUrl("/"),
    },
    robots: getStaticPageRobots(true),
  };
}

export default async function HomePage() {
  const orgJsonLd = buildOrganizationJsonLd();

  const [creatorsRes, brandsRes] = await Promise.all([
    listCreators({ page: 1, limit: 3 }),
    listBrands({ page: 1, limit: 3 }),
  ]);

  const previewCreators = creatorsRes.status === "ok" ? creatorsRes.data.data : [];
  const previewBrands = brandsRes.status === "ok" ? brandsRes.data.data : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      <section className="rounded-3xl border border-slate-200/90 bg-white/90 p-6 shadow-sm sm:p-10 lg:p-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Managed Campaigns &amp; Public Directory
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Influencer campaigns, managed by zeropotz.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Browse approved creators and brands by platform, category, or location. When you are
            ready, our team handles creator coordination, quotes, approvals, and reporting.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/start-a-campaign"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Start a Campaign
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/creators"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Explore Creators
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <form
            action="/creators"
            method="GET"
            className="mx-auto mt-8 flex max-w-2xl flex-col gap-2.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-2 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="home-search-q" className="sr-only">
                Search creators
              </label>
              <input
                id="home-search-q"
                name="q"
                type="search"
                maxLength={80}
                placeholder="Search creators by name, niche, or city..."
                className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-600/20"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {previewCreators.length > 0 ? (
        <section className="mt-12" aria-labelledby="home-creators-heading">
          <div className="flex items-center justify-between gap-4">
            <h2 id="home-creators-heading" className="text-xl font-bold text-slate-900">
              Featured creators
            </h2>
            <Link
              href="/creators"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:underline"
            >
              View all creators
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {previewCreators.map((creator) => (
              <CreatorCard key={creator.publicId} creator={creator} />
            ))}
          </div>
        </section>
      ) : null}

      {previewBrands.length > 0 ? (
        <section className="mt-12" aria-labelledby="home-brands-heading">
          <div className="flex items-center justify-between gap-4">
            <h2 id="home-brands-heading" className="text-xl font-bold text-slate-900">
              Featured brands
            </h2>
            <Link
              href="/brands"
              className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:underline"
            >
              View all brands
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {previewBrands.map((brand) => (
              <BrandCard key={brand.publicId} brand={brand} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-12 grid gap-6 md:grid-cols-3" aria-label="Managed workflow">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Users className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">1. Share your brief</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Tell us your campaign goal, target market, and optional creator preferences without
            needing an account first.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">2. Agency coordination</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Our team qualifies leads, onboards brands, coordinates creator selection, and handles
            quotes, deliverables, and payments.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">3. Claim &amp; standards</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Public profiles follow strict{" "}
            <Link href="/directory-standards" className="font-medium text-indigo-700 hover:underline">
              directory standards
            </Link>{" "}
            with verified claims and fast removal support.
          </p>
        </div>
      </section>
    </div>
  );
}
