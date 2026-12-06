"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, X } from "lucide-react";
import { buildBrandDirectoryHref, buildCreatorDirectoryHref } from "@/lib/seo";
import type { DirectoryListSort } from "@/lib/types";

interface DirectoryHeroProps {
  mode: "creators" | "brands";
  q: string;
  appliedFacets?: {
    platform?: string;
    category?: string;
    language?: string;
    location?: string;
    industry?: string;
    sort?: DirectoryListSort;
  };
}

const COPY = {
  creators: {
    heading: "Explore creators",
    supporting:
      "Browse creator profiles by platform, content category, language, and location.",
    label: "Search creators",
    placeholder: "Search creators by name, niche, or city...",
  },
  brands: {
    heading: "Explore brands",
    supporting: "Browse approved brand profiles by name and industry.",
    label: "Search brands",
    placeholder: "Search brands by name or industry...",
  },
} as const;

export function DirectoryHero({ mode, q, appliedFacets }: DirectoryHeroProps) {
  const router = useRouter();
  const [searchValue, setSearchValue] = React.useState(q);
  const copy = COPY[mode];

  React.useEffect(() => {
    setSearchValue(q);
  }, [q]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = searchValue.trim();
    const href =
      mode === "creators"
        ? buildCreatorDirectoryHref({
            q: trimmed,
            platform: appliedFacets?.platform,
            category: appliedFacets?.category,
            language: appliedFacets?.language,
            location: appliedFacets?.location,
            sort: appliedFacets?.sort,
            page: 1,
          })
        : buildBrandDirectoryHref({
            q: trimmed,
            industry: appliedFacets?.industry,
            sort: appliedFacets?.sort,
            page: 1,
          });
    router.push(href);
  }

  return (
    <section className="zp-fluid-hero relative overflow-hidden rounded-[24px] px-4 py-8 text-center shadow-lg sm:rounded-[26px] sm:px-8 sm:py-10 md:py-12">
      <div aria-hidden="true" className="zp-hero-blob zp-hero-blob-1" />
      <div aria-hidden="true" className="zp-hero-blob zp-hero-blob-2" />
      <div aria-hidden="true" className="zp-hero-vignette" />

      <div className="relative z-10 mx-auto flex max-w-[720px] flex-col items-center">
        <h1 className="zp-hero-title text-[32px] leading-[1.12] font-extrabold tracking-tight text-white min-[480px]:text-[40px] md:text-[48px] min-[1101px]:text-[56px]">
          {copy.heading}
        </h1>
        <p className="mt-2.5 max-w-[540px] text-xs leading-relaxed text-indigo-100/90 sm:text-sm md:text-base">
          {copy.supporting}
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex w-full max-w-lg items-center gap-2 rounded-full border border-white/15 bg-slate-950/75 p-1.5 pl-5 shadow-2xl backdrop-blur-xl transition-colors focus-within:border-indigo-400/60"
        >
          <label htmlFor="directory-hero-search" className="sr-only">
            {copy.label}
          </label>
          <input
            id="directory-hero-search"
            type="search"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            maxLength={80}
            placeholder={copy.placeholder}
            className="h-10 min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {searchValue ? (
            <button
              type="button"
              onClick={() => setSearchValue("")}
              aria-label="Clear search"
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="submit"
            aria-label={copy.label}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-indigo-600 text-white shadow-md shadow-indigo-600/30 transition-all hover:bg-indigo-500 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 sm:h-10 sm:w-10"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
