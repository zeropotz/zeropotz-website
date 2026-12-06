import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Users } from "lucide-react";
import { getCreatorFacets, listCreators } from "@/lib/directory-api";
import {
  buildBreadcrumbJsonLd,
  buildCanonicalUrl,
  buildCreatorDirectoryHref,
  getDirectoryRobots,
  hasCreatorFiltersOrSearch,
} from "@/lib/seo";
import type { DirectoryListSort } from "@/lib/types";
import { CreatorCard } from "@/components/directory/creator-card";
import { CreatorFilters } from "@/components/directory/creator-filters";
import { DirectoryHero } from "@/components/directory/directory-hero";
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
  const platform = pickFirst(raw.platform);
  const category = pickFirst(raw.category);
  const language = pickFirst(raw.language);
  const location = pickFirst(raw.location);
  const rawSort = pickFirst(raw.sort);
  const sort: DirectoryListSort = rawSort === "relevance" ? "relevance" : "az";
  const rawPage = pickFirst(raw.page);
  const parsedPage = rawPage ? Number(rawPage) : 1;
  const page = Number.isInteger(parsedPage) && parsedPage >= 1 && parsedPage <= 200 ? parsedPage : 1;

  return { q, platform, category, language, location, sort, page, rawPage };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: SearchParams;
}): Promise<Metadata> {
  const params = parseParams(await searchParams);
  const hasFilters = hasCreatorFiltersOrSearch(params);
  const robots = getDirectoryRobots({ hasFiltersOrSort: hasFilters });
  const canonicalPath = buildCreatorDirectoryHref({
    page: params.page > 1 ? params.page : undefined,
  });

  return {
    title:
      params.page > 1
        ? `Browse Creators — Page ${params.page}`
        : "Browse Creators by Platform and Category",
    description:
      "Explore approved creator profiles by platform, content category, content language, and creator location on zeropotz.",
    alternates: hasFilters ? undefined : { canonical: buildCanonicalUrl(canonicalPath) },
    robots,
  };
}

export default async function CreatorsDirectoryPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const raw = await searchParams;
  const params = parseParams(raw);

  if (params.rawPage === "1") {
    redirect(
      buildCreatorDirectoryHref({
        q: params.q,
        platform: params.platform,
        category: params.category,
        language: params.language,
        location: params.location,
        sort: params.sort,
      })
    );
  }

  const [listRes, facetsRes] = await Promise.all([
    listCreators({
      q: params.q || undefined,
      platform: params.platform || undefined,
      category: params.category || undefined,
      language: params.language || undefined,
      location: params.location || undefined,
      sort: params.sort,
      page: params.page,
      limit: 24,
    }),
    getCreatorFacets(),
  ]);

  const facets = facetsRes.status === "ok" ? facetsRes.data.data : null;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Creators", path: "/creators" },
  ]);

  const prevHref =
    params.page > 1
      ? buildCreatorDirectoryHref({
          ...params,
          page: params.page - 1 > 1 ? params.page - 1 : undefined,
        })
      : null;

  const nextHref =
    listRes.status === "ok" && listRes.data.pagination.hasNext
      ? buildCreatorDirectoryHref({
          ...params,
          page: params.page + 1,
        })
      : null;

  const hasAppliedQueryOrFilters = hasCreatorFiltersOrSearch(params);
  const count = listRes.status === "ok" ? listRes.data.data.length : 0;
  const resultsLabel =
    listRes.status === "ok" ? (
      count > 0 ? (
        <span>
          <strong className="font-bold text-slate-900">
            {count} creator{count === 1 ? "" : "s"}
          </strong>{" "}
          <span className="text-xs text-slate-500">on page {params.page}</span>
        </span>
      ) : (
        <span className="font-semibold text-slate-700">0 creators</span>
      )
    ) : (
      <span className="font-semibold text-slate-700">Creators</span>
    );

  return (
    <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-6 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <DirectoryHero
        mode="creators"
        q={params.q}
        appliedFacets={{
          platform: params.platform,
          category: params.category,
          language: params.language,
          location: params.location,
          sort: params.sort,
        }}
      />

      <CreatorFilters
        q={params.q}
        platform={params.platform}
        category={params.category}
        language={params.language}
        location={params.location}
        sort={params.sort}
        facets={facets}
        resultsLabel={resultsLabel}
      >
        {listRes.status === "unavailable" ? (
          <OutageBanner />
        ) : listRes.status !== "ok" || listRes.data.data.length === 0 ? (
          <EmptyState
            icon={Users}
            title={
              hasAppliedQueryOrFilters
                ? "No creators match your search or filters"
                : "No creators published yet"
            }
            description={
              hasAppliedQueryOrFilters
                ? "Try a different creator name or clear your active filters."
                : "Approved creator profiles will appear here once published."
            }
            actionLabel={hasAppliedQueryOrFilters ? "Clear filters" : undefined}
            actionHref={hasAppliedQueryOrFilters ? "/creators" : undefined}
          />
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {listRes.data.data.map((creator) => (
                <CreatorCard key={creator.publicId} creator={creator} />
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
      </CreatorFilters>
    </div>
  );
}
