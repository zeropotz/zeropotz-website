"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { buildCreatorDirectoryHref, formatLocationLabel, formatPlatformLabel } from "@/lib/seo";
import type { CreatorFacets, DirectoryListSort } from "@/lib/types";
import { DirectoryFilterLayout } from "@/components/directory/directory-filter-layout";
import { FilterSelect } from "@/components/ui/filter-select";

interface CreatorFiltersProps {
  q: string;
  platform: string;
  category: string;
  language: string;
  location: string;
  sort: DirectoryListSort;
  facets: CreatorFacets | null;
  resultsLabel: React.ReactNode;
  children: React.ReactNode;
}

export function CreatorFilters({
  q,
  platform,
  category,
  language,
  location,
  sort,
  facets,
  resultsLabel,
  children,
}: CreatorFiltersProps) {
  const router = useRouter();
  const [platformValue, setPlatformValue] = React.useState(platform);
  const [categoryValue, setCategoryValue] = React.useState(category);
  const [languageValue, setLanguageValue] = React.useState(language);
  const [locationValue, setLocationValue] = React.useState(location);
  const [sortValue, setSortValue] = React.useState<DirectoryListSort>(sort);

  const syncFromUrl = React.useCallback(() => {
    setPlatformValue(platform);
    setCategoryValue(category);
    setLanguageValue(language);
    setLocationValue(location);
    setSortValue(sort);
  }, [platform, category, language, location, sort]);

  React.useEffect(() => {
    syncFromUrl();
  }, [syncFromUrl]);

  const appliedCount = [platform, category, language, location].filter(Boolean).length;

  const platformOptions = React.useMemo(() => {
    const raw = facets?.platforms?.length
      ? facets.platforms
      : ["facebook", "instagram", "youtube"];
    return [...raw].sort((a, b) => formatPlatformLabel(a).localeCompare(formatPlatformLabel(b)));
  }, [facets]);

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

  function handleApply() {
    const href = buildCreatorDirectoryHref({
      q,
      platform: platformValue,
      category: categoryValue,
      language: languageValue,
      location: locationValue,
      sort: sortValue,
      page: 1,
    });
    router.push(href);
  }

  function handleReset() {
    setPlatformValue("");
    setCategoryValue("");
    setLanguageValue("");
    setLocationValue("");
    setSortValue("az");
  }

  function renderFields(scope: "sidebar" | "sheet") {
    const prefix = `creator-${scope}`;
    return (
      <>
        <FilterSelect
          id={`${prefix}-platform`}
          label="Platform"
          value={platformValue}
          active={Boolean(platformValue)}
          onChange={(e) => setPlatformValue(e.target.value)}
        >
          <option value="">All platforms</option>
          {platformOptions.map((p) => (
            <option key={p} value={p}>
              {formatPlatformLabel(p)}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          id={`${prefix}-category`}
          label="Content category"
          value={categoryValue}
          active={Boolean(categoryValue)}
          onChange={(e) => setCategoryValue(e.target.value)}
        >
          <option value="">All categories</option>
          {(facets?.categories ?? []).map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          id={`${prefix}-language`}
          label="Content language"
          value={languageValue}
          active={Boolean(languageValue)}
          onChange={(e) => setLanguageValue(e.target.value)}
        >
          <option value="">All languages</option>
          {(facets?.languages ?? []).map((l) => (
            <option key={l.id} value={l.id}>
              {l.label}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          id={`${prefix}-location`}
          label="Creator location"
          value={locationValue}
          active={Boolean(locationValue)}
          onChange={(e) => setLocationValue(e.target.value)}
        >
          <option value="">All locations</option>
          {locationOptions.map((loc) => (
            <option key={loc.value} value={loc.value}>
              {loc.label}
            </option>
          ))}
        </FilterSelect>

        <FilterSelect
          id={`${prefix}-sort`}
          label="Sort by"
          value={sortValue}
          active={sortValue !== "az"}
          onChange={(e) =>
            setSortValue(e.target.value === "relevance" ? "relevance" : "az")
          }
        >
          <option value="az">Name (A–Z)</option>
          <option value="relevance">Relevance</option>
        </FilterSelect>
      </>
    );
  }

  return (
    <DirectoryFilterLayout
      appliedCount={appliedCount}
      resultsLabel={resultsLabel}
      onReset={handleReset}
      onApply={handleApply}
      onDiscardDraft={syncFromUrl}
      renderFields={renderFields}
    >
      {children}
    </DirectoryFilterLayout>
  );
}
