import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Building2 } from "lucide-react";
import { getBrandFacets, listBrands } from "@/lib/directory-api";
import {
  buildBrandDirectoryHref,
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  getDirectoryRobots,
  hasBrandFiltersOrSearch,
} from "@/lib/seo";
import type { DirectoryListSort } from "@/lib/types";
import { BrandCard } from "@/components/directory/brand-card";
import { BrandFilters } from "@/components/directory/brand-filters";
import { DirectoryPaginationBar } from "@/components/directory/pagination";
import { OutageBanner } from "@/components/directory/outage-banner";
import { EmptyState } from "@/components/ui/empty-state";

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pickFirst(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0]?.trim() ?? "";
  return value?.trim() ?? "";
}

function parseParams(raw: Record<string, string | string[] | undefined>) {
  const q = pickFirst(raw.q).slice(0, 80);
  const industry = pickFirst(raw.industry);
  const rawSort = pickFirst(raw.sort);
  const sort: DirectoryListSort = rawSort === "relevance" ? "relevance" : "az";
  const rawPage = pickFirst(raw.page);
  const parsedPage = rawPage ? Number(rawPage) : 1;
  const page = Number.isInteger(parsedPage) && parsedPage >= 1 && parsedPage <= 200 ? parsedPage : 1;

  return { q, industry, sort, page, rawPage };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = parseParams(await searchParams);
  const hasFilters = hasBrandFiltersOrSearch(params);
  const robots = getDirectoryRobots({ hasFiltersOrSort: hasFilters });
  const canonicalPath = buildBrandDirectoryHref({
    page: params.page > 1 ? params.page : undefined,
  });

  return {
    title: params.page > 1 ? `Browse Brands — Page ${params.page}` : "Browse Brands by Industry",
    description: "Explore approved brand profiles by industry on zeropotz.",
    alternates: hasFilters ? undefined : { canonical: buildCanonicalUrl(canonicalPath) },
    robots,
  };
}

export default async function BrandsDirectoryPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const raw = await searchParams;
  const params = parseParams(raw);

  if (params.rawPage === "1") {
    redirect(
      buildBrandDirectoryHref({
        q: params.q,
        industry: params.industry,
        sort: params.sort,
      })
    );
  }

  const [listRes, facetsRes] = await Promise.all([
    listBrands({
      q: params.q || undefined,
      industry: params.industry || undefined,
      sort: params.sort,
      page: params.page,
      limit: 24,
    }),
    getBrandFacets(),
  ]);

  const facets = facetsRes.status === "ok" ? facetsRes.data.data : null;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Brands", path: "/brands" },
  ]);

  const prevHref =
    params.page > 1
      ? buildBrandDirectoryHref({
          ...params,
          page: params.page - 1 > 1 ? params.page - 1 : undefined,
        })
      : null;

  const nextHref =
    listRes.status === "ok" && listRes.data.pagination.hasNext
      ? buildBrandDirectoryHref({
          ...params,
          page: params.page + 1,
        })
      : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Explore brands
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
          Browse approved brand profiles by name and industry.
        </p>
      </div>

      <BrandFilters q={params.q} industry={params.industry} sort={params.sort} facets={facets} />

      <div className="mt-6">
        {listRes.status === "unavailable" ? (
          <OutageBanner />
        ) : listRes.status !== "ok" ? (
          <EmptyState
            icon={Building2}
            title="No brands match these filters."
            description="Try a different name or clear a filter."
            actionLabel="Clear filters"
            actionHref="/brands"
          />
        ) : listRes.data.data.length === 0 ? (
          <EmptyState
            icon={Building2}
            title="No brands match these filters."
            description="Try a different name or clear a filter."
            actionLabel="Clear filters"
            actionHref="/brands"
          />
        ) : (
          <>
            <p className="mb-4 text-xs font-medium text-slate-500" aria-live="polite">
              Showing {listRes.data.data.length} brand
              {listRes.data.data.length === 1 ? "" : "s"} on page {params.page}
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {listRes.data.data.map((brand) => (
                <BrandCard key={brand.publicId} brand={brand} />
              ))}
            </div>
            <DirectoryPaginationBar
              page={params.page}
              hasNext={listRes.data.pagination.hasNext}
              prevHref={prevHref}
              nextHref={nextHref}
            />
          </>
        )}
      </div>
    </div>
  );
}
