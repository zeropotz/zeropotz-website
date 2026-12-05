"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { buildCreatorDirectoryHref, formatLocationLabel, formatPlatformLabel } from "@/lib/seo";
import type { CreatorFacets, DirectoryListSort } from "@/lib/types";

interface CreatorFiltersProps {
  q: string;
  platform: string;
  category: string;
  language: string;
  location: string;
  sort: DirectoryListSort;
  facets: CreatorFacets | null;
}

export function CreatorFilters({
  q,
  platform,
  category,
  language,
  location,
  sort,
  facets,
}: CreatorFiltersProps) {
  const router = useRouter();
  const [searchValue, setSearchValue] = React.useState(q);
  const [platformValue, setPlatformValue] = React.useState(platform);
  const [categoryValue, setCategoryValue] = React.useState(category);
  const [languageValue, setLanguageValue] = React.useState(language);
  const [locationValue, setLocationValue] = React.useState(location);
  const [sortValue, setSortValue] = React.useState<DirectoryListSort>(sort);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  React.useEffect(() => {
    setSearchValue(q);
    setPlatformValue(platform);
    setCategoryValue(category);
    setLanguageValue(language);
    setLocationValue(location);
    setSortValue(sort);
  }, [q, platform, category, language, location, sort]);

  React.useEffect(() => {
    if (!sheetOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSheetOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sheetOpen]);

  const appliedCount = [platform, category, language, location].filter(Boolean).length;

  const locationOptions = React.useMemo(() => {
    if (!facets?.locations) return [];
    const seen = new Set<string>();
    const items: Array<{ value: string; label: string }> = [];
    for (const loc of facets.locations) {
      const label = formatLocationLabel(loc);
      const value = loc.city || loc.region || loc.countryCode || "";
      if (label && value && !seen.has(value)) {
        seen.add(value);
        items.push({ value, label });
      }
    }
    return items;
  }, [facets]);

  function applyFilters(next?: Partial<CreatorFiltersProps>) {
    const href = buildCreatorDirectoryHref({
      q: next?.q ?? searchValue,
      platform: next?.platform ?? platformValue,
      category: next?.category ?? categoryValue,
      language: next?.language ?? languageValue,
      location: next?.location ?? locationValue,
      sort: next?.sort ?? sortValue,
      page: 1,
    });
    setSheetOpen(false);
    router.push(href);
  }

  function clearAll() {
    setSearchValue("");
    setPlatformValue("");
    setCategoryValue("");
    setLanguageValue("");
    setLocationValue("");
    setSortValue("az");
    setSheetOpen(false);
    router.push("/creators");
  }

  return (
    <section aria-label="Filter creators" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          applyFilters();
        }}
        className="flex flex-col gap-3"
      >
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="creator-search-q" className="sr-only">
              Search creators by name
            </label>
            <input
              id="creator-search-q"
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search creators by name or topic..."
              maxLength={80}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-2 focus:outline-indigo-600/20"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:flex-none md:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filters
              {appliedCount > 0 ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-semibold text-white">
                  {appliedCount}
                </span>
              ) : null}
            </button>

            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              Search
            </button>

            {q || appliedCount > 0 || sort !== "az" ? (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                Reset
              </button>
            ) : null}
          </div>
        </div>

        <div className="hidden grid-cols-2 gap-2.5 md:grid lg:grid-cols-5">
          <div>
            <label htmlFor="filter-platform" className="mb-1 block text-xs font-medium text-slate-600">
              Platform
            </label>
            <select
              id="filter-platform"
              value={platformValue}
              onChange={(e) => {
                setPlatformValue(e.target.value);
                applyFilters({ platform: e.target.value });
              }}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
            >
              <option value="">All platforms</option>
              {(facets?.platforms ?? ["instagram", "youtube", "facebook"]).map((p) => (
                <option key={p} value={p}>
                  {formatPlatformLabel(p)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-category" className="mb-1 block text-xs font-medium text-slate-600">
              Content categories
            </label>
            <select
              id="filter-category"
              value={categoryValue}
              onChange={(e) => {
                setCategoryValue(e.target.value);
                applyFilters({ category: e.target.value });
              }}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
            >
              <option value="">All categories</option>
              {(facets?.categories ?? []).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-language" className="mb-1 block text-xs font-medium text-slate-600">
              Content languages
            </label>
            <select
              id="filter-language"
              value={languageValue}
              onChange={(e) => {
                setLanguageValue(e.target.value);
                applyFilters({ language: e.target.value });
              }}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
            >
              <option value="">All languages</option>
              {(facets?.languages ?? []).map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-location" className="mb-1 block text-xs font-medium text-slate-600">
              Creator location
            </label>
            <select
              id="filter-location"
              value={locationValue}
              onChange={(e) => {
                setLocationValue(e.target.value);
                applyFilters({ location: e.target.value });
              }}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
            >
              <option value="">All locations</option>
              {locationOptions.map((loc) => (
                <option key={loc.value} value={loc.value}>
                  {loc.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-sort" className="mb-1 block text-xs font-medium text-slate-600">
              Sort
            </label>
            <select
              id="filter-sort"
              value={sortValue}
              onChange={(e) => {
                const nextSort = e.target.value === "relevance" ? "relevance" : "az";
                setSortValue(nextSort);
                applyFilters({ sort: nextSort });
              }}
              className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900"
            >
              <option value="az">Name (A–Z)</option>
              <option value="relevance">Relevance</option>
            </select>
          </div>
        </div>
      </form>

      {sheetOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Creator filters"
          className="fixed inset-0 z-50 flex items-end bg-slate-900/40 md:hidden"
        >
          <div className="w-full rounded-t-3xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h2 className="text-base font-semibold text-slate-900">Filter creators</h2>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close filters"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="mobile-platform" className="mb-1 block text-xs font-medium text-slate-600">
                  Platform
                </label>
                <select
                  id="mobile-platform"
                  value={platformValue}
                  onChange={(e) => setPlatformValue(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="">All platforms</option>
                  {(facets?.platforms ?? ["instagram", "youtube", "facebook"]).map((p) => (
                    <option key={p} value={p}>
                      {formatPlatformLabel(p)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="mobile-category" className="mb-1 block text-xs font-medium text-slate-600">
                  Content categories
                </label>
                <select
                  id="mobile-category"
                  value={categoryValue}
                  onChange={(e) => setCategoryValue(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="">All categories</option>
                  {(facets?.categories ?? []).map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="mobile-language" className="mb-1 block text-xs font-medium text-slate-600">
                  Content languages
                </label>
                <select
                  id="mobile-language"
                  value={languageValue}
                  onChange={(e) => setLanguageValue(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="">All languages</option>
                  {(facets?.languages ?? []).map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="mobile-location" className="mb-1 block text-xs font-medium text-slate-600">
                  Creator location
                </label>
                <select
                  id="mobile-location"
                  value={locationValue}
                  onChange={(e) => setLocationValue(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="">All locations</option>
                  {locationOptions.map((loc) => (
                    <option key={loc.value} value={loc.value}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={clearAll}
                className="min-h-[44px] flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => applyFilters()}
                className="min-h-[44px] flex-1 rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white"
              >
                Apply filters
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
