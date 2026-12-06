"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { buildBrandDirectoryHref } from "@/lib/seo";
import type { BrandFacets, DirectoryListSort } from "@/lib/types";
import { DirectoryFilterLayout } from "@/components/directory/directory-filter-layout";
import { FilterSelect } from "@/components/ui/filter-select";

interface BrandFiltersProps {
  q: string;
  industry: string;
  sort: DirectoryListSort;
  facets: BrandFacets | null;
  resultsLabel: React.ReactNode;
  children: React.ReactNode;
}

export function BrandFilters({
  q,
  industry,
  sort,
  facets,
  resultsLabel,
  children,
}: BrandFiltersProps) {
  const router = useRouter();
  const [industryValue, setIndustryValue] = React.useState(industry);
  const [sortValue, setSortValue] = React.useState<DirectoryListSort>(sort);

  const syncFromUrl = React.useCallback(() => {
    setIndustryValue(industry);
    setSortValue(sort);
  }, [industry, sort]);

  React.useEffect(() => {
    syncFromUrl();
  }, [syncFromUrl]);

  const appliedCount = industry ? 1 : 0;

  function handleApply() {
    const href = buildBrandDirectoryHref({
      q,
      industry: industryValue,
      sort: sortValue,
      page: 1,
    });
    router.push(href);
  }

  function handleReset() {
    setIndustryValue("");
    setSortValue("az");
  }

  function renderFields(scope: "sidebar" | "sheet") {
    const prefix = `brand-${scope}`;
    return (
      <>
        <FilterSelect
          id={`${prefix}-industry`}
          label="Industry"
          value={industryValue}
          active={Boolean(industryValue)}
          onChange={(e) => setIndustryValue(e.target.value)}
        >
          <option value="">All industries</option>
          {(facets?.industries ?? []).map((ind) => (
            <option key={ind.id} value={ind.id}>
              {ind.label}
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
