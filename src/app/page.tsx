import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Users } from "lucide-react";
import { listBrands, listCreators } from "@/lib/directory-api";
import { buildCanonicalUrl, buildOrganizationJsonLd, getStaticPageRobots } from "@/lib/seo";
import { CreatorCard } from "@/components/directory/creator-card";
import { BrandCard } from "@/components/directory/brand-card";
import { HeroPlannerSearch } from "@/components/directory/hero-planner-search";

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
    listCreators({ page: 1, limit: 4 }),
    listBrands({ page: 1, limit: 4 }),
  ]);

  const previewCreators = creatorsRes.status === "ok" ? creatorsRes.data.data : [];
  const previewBrands = brandsRes.status === "ok" ? brandsRes.data.data : [];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />

      {/* Full-bleed fluid gradient hero (skipping logo strip below) */}
      <section className="zp-fluid-hero overflow-hidden rounded-b-[28px] px-4 pt-28 pb-20 sm:rounded-b-[36px] sm:px-6 sm:pt-36 sm:pb-28">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Influencer campaigns,
            <br />
            managed by zeropotz.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-indigo-100/85 sm:text-base">
            Browse approved creators and brands by platform, category, or location. Share your
            brief and our team handles selection, quotes, approvals, and reporting.
          </p>

          <HeroPlannerSearch />
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8">
        {previewCreators.length > 0 ? (
          <section aria-labelledby="home-creators-heading">
            <div className="flex items-center justify-between gap-4">
              <h2 id="home-creators-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
                Featured creators
              </h2>
              <Link
                href="/creators"
                className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:underline"
              >
                Explore creators
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {previewCreators.map((creator) => (
                <CreatorCard key={creator.publicId} creator={creator} />
              ))}
            </div>
          </section>
        ) : null}

        {previewBrands.length > 0 ? (
          <section className="mt-10" aria-labelledby="home-brands-heading">
            <div className="flex items-center justify-between gap-4">
              <h2 id="home-brands-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
                Featured brands
              </h2>
              <Link
                href="/brands"
                className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 hover:underline"
              >
                Explore brands
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {previewBrands.map((brand) => (
                <BrandCard key={brand.publicId} brand={brand} />
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-12 grid gap-4 md:grid-cols-3" aria-label="Managed workflow">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Users className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-sm font-semibold text-slate-900">1. Share your brief</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Tell us your campaign goal, target market, and optional creator preferences without
              needing an account first.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-sm font-semibold text-slate-900">2. Agency coordination</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Our team qualifies leads, onboards brands, coordinates creator selection, and handles
              quotes, deliverables, and payments.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </div>
            <h2 className="mt-3 text-sm font-semibold text-slate-900">3. Claim &amp; standards</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Public profiles follow strict{" "}
              <Link href="/directory-standards" className="font-medium text-indigo-700 hover:underline">
                directory standards
              </Link>{" "}
              with verified claims and fast removal support.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
