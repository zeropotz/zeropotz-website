"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function SiteHeader({ signInUrl }: { signInUrl: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [exploreOpen, setExploreOpen] = React.useState(false);

  React.useEffect(() => {
    setMenuOpen(false);
    setExploreOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    if (!menuOpen && !exploreOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setExploreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, exploreOpen]);

  const exploreActive = pathname.startsWith("/creators") || pathname.startsWith("/brands");

  return (
    <header className="zp-chrome-surface sticky top-0 z-40 border-b border-slate-200/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-lg px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <img
            src="/logo.png"
            alt="zeropotz"
            width={116}
            height={30}
            className="h-7 w-auto object-contain"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/for-brands"
            className={cn(
              "inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
              pathname === "/for-brands"
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
            )}
          >
            For Brands
          </Link>

          <Link
            href="/for-creators"
            className={cn(
              "inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
              pathname === "/for-creators"
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
            )}
          >
            For Creators
          </Link>

          <div className="relative">
            <button
              type="button"
              aria-expanded={exploreOpen}
              aria-haspopup="menu"
              onClick={() => setExploreOpen((prev) => !prev)}
              className={cn(
                "inline-flex min-h-[44px] items-center gap-1 rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
                exploreActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
              )}
            >
              Explore
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>

            {exploreOpen ? (
              <div
                role="menu"
                className="zp-glass-overlay absolute top-full left-0 mt-1.5 w-48 rounded-2xl border border-slate-200 p-1.5 shadow-lg"
              >
                <Link
                  href="/creators"
                  role="menuitem"
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-slate-800 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  Creators
                </Link>
                <Link
                  href="/brands"
                  role="menuitem"
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-slate-800 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  Brands
                </Link>
              </div>
            ) : null}
          </div>

          <Link
            href="/how-it-works"
            className={cn(
              "inline-flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
              pathname === "/how-it-works"
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
            )}
          >
            How It Works
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={signInUrl}
            className="hidden min-h-[44px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:inline-flex"
          >
            Sign in
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <Link
            href="/start-a-campaign"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-indigo-600 px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Start a Campaign
          </Link>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="zp-glass-overlay border-t border-slate-200 px-4 py-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href="/for-brands"
              className="flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              For Brands
            </Link>
            <Link
              href="/for-creators"
              className="flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              For Creators
            </Link>
            <Link
              href="/creators"
              className="flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Explore Creators
            </Link>
            <Link
              href="/brands"
              className="flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              Explore Brands
            </Link>
            <Link
              href="/how-it-works"
              className="flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
            >
              How It Works
            </Link>
            <a
              href={signInUrl}
              className="flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
            >
              Sign in
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
