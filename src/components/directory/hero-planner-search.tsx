"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUp, Building2, CornerDownRight, Users, X } from "lucide-react";
import { cn } from "@/lib/cn";

type SearchMode = "creators" | "brands";

export function HeroPlannerSearch() {
  const router = useRouter();
  const [mode, setMode] = React.useState<SearchMode>("creators");
  const [query, setQuery] = React.useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    const targetBase = mode === "creators" ? "/creators" : "/brands";
    const href = trimmed ? `${targetBase}?q=${encodeURIComponent(trimmed)}` : targetBase;
    router.push(href);
  }

  return (
    <div className="mx-auto mt-7 flex w-full max-w-xl flex-col items-center">
      <div
        role="tablist"
        aria-label="Directory search mode"
        className="inline-flex items-center rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur-md"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "creators"}
          onClick={() => setMode("creators")}
          className={cn(
            "inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-4 text-xs sm:text-sm font-medium transition-all cursor-pointer",
            mode === "creators"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-white/80 hover:text-white"
          )}
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          Creators
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "brands"}
          onClick={() => setMode("brands")}
          className={cn(
            "inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-4 text-xs sm:text-sm font-medium transition-all cursor-pointer",
            mode === "brands"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-white/80 hover:text-white"
          )}
        >
          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
          Brands
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-4 flex w-full max-w-lg items-center gap-2 rounded-full border border-white/15 bg-slate-950/75 p-1.5 pl-5 shadow-2xl backdrop-blur-xl transition-colors focus-within:border-indigo-400/60"
      >
        <label htmlFor="hero-directory-search" className="sr-only">
          {mode === "creators" ? "Search creators" : "Search brands"}
        </label>
        <input
          id="hero-directory-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={80}
          placeholder={
            mode === "creators"
              ? "Search creators by name, niche, or city..."
              : "Search brands by name or industry..."
          }
          className="h-10 min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : null}
        <button
          type="submit"
          aria-label={mode === "creators" ? "Search creators" : "Search brands"}
          className="inline-flex h-11 w-11 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white shadow-md shadow-indigo-600/30 transition-all hover:bg-indigo-500 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>

      <Link
        href="/start-a-campaign"
        className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-indigo-100/90 transition-colors hover:text-white"
      >
        <CornerDownRight className="h-3.5 w-3.5" aria-hidden="true" />
        Or start a managed campaign brief
      </Link>
    </div>
  );
}
