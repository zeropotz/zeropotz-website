"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { buildBrandDirectoryHref } from "@/lib/seo";
import type { BrandFacets, DirectoryListSort } from "@/lib/types";

interface BrandFiltersProps {
  q: string;
  industry: string;
  sort: DirectoryListSort;
  facets: BrandFacets | null;
}

export function BrandFilters({ q, industry, sort, facets }: BrandFiltersProps) {
  const router = useRouter();
  const [searchValue, setSearchValue] = React.useState(q);
  const [industryValue, setIndustryValue] = React.useState(industry);
  const [sortValue, setSortValue] = React.useState<DirectoryListSort>(sort);

  React.useEffect(() => {
    setSearchValue(q);
    setIndustryValue(industry);
    setSortValue(sort);
  }, [q, industry, sort]);

  function applyFilters(next?: Partial<BrandFiltersProps>) {
    const href = buildBrandDirectoryHref({
      q: next?.q ?? searchValue,
      industry: next?.industry ?? industryValue,
      sort: next?.sort ?? sortValue,
      page: 1,
    });
    router.push(href);
  }

  function clearAll() {
    setSearchValue("");
    setIndustryValue("");
    setSortValue("az");
    router.push("/brands");
  }

  return (
    <section aria-label="Filter brands" className="rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          applyFilters();
        }}
        className="grid gap-2.5 md:grid-cols-12 md:items-end"
      >
        <div className="md:col-span-5">
          <label htmlFor="brand-search-q" className="mb-1 block text-[11px] font-medium text-slate-600">
            Search brands
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="brand-search-q"
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search brands..."
              maxLength={80}
              className="min-h-[44px] sm:min-h-[36px] sm:h-9 w-full rounded-xl border border-slate-200 bg-white pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-600/20"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="brand-filter-industry" className="mb-1 block text-[11px] font-medium text-slate-600">
            Industry
          </label>
          <select
            id="brand-filter-industry"
            value={industryValue}
            onChange={(e) => {
              setIndustryValue(e.target.value);
              applyFilters({ industry: e.target.value });
            }}
            className="min-h-[44px] sm:min-h-[36px] sm:h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
          >
            <option value="">All industries</option>
            {(facets?.industries ?? []).map((ind) => (
              <option key={ind.id} value={ind.id}>
                {ind.label}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor="brand-filter-sort" className="mb-1 block text-[11px] font-medium text-slate-600">
            Sort
          </label>
          <select
            id="brand-filter-sort"
            value={sortValue}
            onChange={(e) => {
              const nextSort = e.target.value === "relevance" ? "relevance" : "az";
              setSortValue(nextSort);
              applyFilters({ sort: nextSort });
            }}
            className="min-h-[44px] sm:min-h-[36px] sm:h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
          >
            <option value="az">Name (A–Z)</option>
            <option value="relevance">Relevance</option>
          </select>
        </div>

        <div className="flex items-center gap-2 md:col-span-2">
          <button
            type="submit"
            className={buttonVariants({ variant: "default", className: "flex-1" })}
          >
            Search
          </button>
          {q || industry || sort !== "az" ? (
            <button
              type="button"
              onClick={clearAll}
              className={buttonVariants({ variant: "outline" })}
            >
              Clear
            </button>
          ) : null}
        </div>
      </form>
    </section>
  );
}
