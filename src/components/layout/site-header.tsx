"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

const SCROLL_ENTER_PX = 24;
const SCROLL_EXIT_PX = 12;

export function SiteHeader({ signInUrl }: { signInUrl: string }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [exploreOpen, setExploreOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    setMenuOpen(false);
    setExploreOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    let rafId = 0;
    const syncScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        setScrolled((prev) => {
          const next = prev ? y > SCROLL_EXIT_PX : y >= SCROLL_ENTER_PX;
          return next === prev ? prev : next;
        });
      });
    };

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("pageshow", syncScroll);
    window.addEventListener("popstate", syncScroll);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("pageshow", syncScroll);
      window.removeEventListener("popstate", syncScroll);
    };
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
  const isTransparentHero = isHome && !scrolled;
  const isFloatingPill = !isHome || scrolled;

  return (
    <header
      className={cn(
        "z-40 w-full pt-2.5",
        isHome ? "fixed top-0 inset-x-0" : "sticky top-0"
      )}
    >
      <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)]">
        <div className="relative flex h-14 items-center justify-between gap-3 px-4 sm:px-5">
          {/* Separate rounded glass background layer behind controls */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border border-slate-200/90 bg-white/92 backdrop-blur-md shadow-[0_8px_30px_rgba(15,23,42,0.08)] transition-[opacity,transform] duration-200 ease-out",
              isFloatingPill ? "opacity-100 scale-100" : "opacity-0 scale-[0.99]"
            )}
          />

          <div className="relative z-10 flex items-center gap-8">
            <Link
              href="/"
              className={cn(
                "flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center rounded-lg px-1 focus-visible:outline-2 focus-visible:outline-offset-2",
                isTransparentHero
                  ? "focus-visible:outline-indigo-300"
                  : "focus-visible:outline-indigo-600"
              )}
            >
              <span className="relative block h-6 sm:h-7">
                <img
                  src="/logo.png?v=20261205"
                  alt="zeropotz"
                  width={116}
                  height={28}
                  className={cn(
                    "h-6 sm:h-7 w-auto object-contain transition-opacity duration-200",
                    isTransparentHero ? "opacity-0" : "opacity-100"
                  )}
                />
                <img
                  src="/logo.png?v=20261205"
                  alt=""
                  aria-hidden="true"
                  width={116}
                  height={28}
                  className={cn(
                    "pointer-events-none absolute inset-0 h-6 sm:h-7 w-auto object-contain brightness-0 invert transition-opacity duration-200",
                    isTransparentHero ? "opacity-100" : "opacity-0"
                  )}
                />
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              <Link
                href="/for-brands"
                className={cn(
                  "inline-flex min-h-[36px] items-center rounded-full px-3 text-sm font-medium transition-colors duration-200",
                  isTransparentHero
                    ? "text-white/85 hover:bg-white/10 hover:text-white"
                    : pathname === "/for-brands"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
                )}
              >
                For Brands
              </Link>

              <Link
                href="/for-creators"
                className={cn(
                  "inline-flex min-h-[36px] items-center rounded-full px-3 text-sm font-medium transition-colors duration-200",
                  isTransparentHero
                    ? "text-white/85 hover:bg-white/10 hover:text-white"
                    : pathname === "/for-creators"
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
                    "inline-flex min-h-[36px] items-center gap-1 rounded-full px-3 text-sm font-medium transition-colors duration-200 cursor-pointer",
                    isTransparentHero
                      ? "text-white/85 hover:bg-white/10 hover:text-white"
                      : exploreActive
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
                    className={cn(
                      "absolute top-full left-0 mt-2 w-48 rounded-2xl border p-1.5 shadow-xl",
                      isTransparentHero
                        ? "border-white/15 bg-slate-950/92 text-white backdrop-blur-md"
                        : "zp-glass-overlay border-slate-200 text-slate-800"
                    )}
                  >
                    <Link
                      href="/creators"
                      role="menuitem"
                      className={cn(
                        "flex min-h-[40px] items-center rounded-xl px-3 text-sm font-medium transition-colors",
                        isTransparentHero
                          ? "text-white/90 hover:bg-white/10 hover:text-white"
                          : "text-slate-800 hover:bg-indigo-50 hover:text-indigo-700"
                      )}
                    >
                      Creators
                    </Link>
                    <Link
                      href="/brands"
                      role="menuitem"
                      className={cn(
                        "flex min-h-[40px] items-center rounded-xl px-3 text-sm font-medium transition-colors",
                        isTransparentHero
                          ? "text-white/90 hover:bg-white/10 hover:text-white"
                          : "text-slate-800 hover:bg-indigo-50 hover:text-indigo-700"
                      )}
                    >
                      Brands
                    </Link>
                  </div>
                ) : null}
              </div>

              <Link
                href="/how-it-works"
                className={cn(
                  "inline-flex min-h-[36px] items-center rounded-full px-3 text-sm font-medium transition-colors duration-200",
                  isTransparentHero
                    ? "text-white/85 hover:bg-white/10 hover:text-white"
                    : pathname === "/how-it-works"
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
                )}
              >
                How It Works
              </Link>
            </nav>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <a
              href={signInUrl}
              className={cn(
                "hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2",
                isTransparentHero
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/15 focus-visible:outline-indigo-300"
                  : "border-slate-200/90 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-indigo-600"
              )}
            >
              Sign in
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <Link
              href="/start-a-campaign"
              className="inline-flex min-h-[44px] sm:min-h-[36px] items-center rounded-full bg-indigo-600 px-4 text-sm font-semibold text-white shadow-xs shadow-indigo-600/20 transition-colors duration-200 hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              Start campaign
            </Link>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
              className={cn(
                "inline-flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-colors duration-200 lg:hidden",
                isTransparentHero
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/15"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <div className="mx-auto mt-2 max-w-[1280px] px-4 sm:px-6 lg:hidden">
          <div
            id="mobile-nav-drawer"
            className={cn(
              "rounded-2xl border px-4 py-3 shadow-xl",
              isTransparentHero
                ? "border-white/15 bg-slate-950/95 text-white backdrop-blur-md"
                : "zp-glass-overlay border-slate-200"
            )}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              <Link
                href="/for-brands"
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                  isTransparentHero ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
                )}
              >
                For Brands
              </Link>
              <Link
                href="/for-creators"
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                  isTransparentHero ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
                )}
              >
                For Creators
              </Link>
              <Link
                href="/creators"
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                  isTransparentHero ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
                )}
              >
                Explore Creators
              </Link>
              <Link
                href="/brands"
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                  isTransparentHero ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
                )}
              >
                Explore Brands
              </Link>
              <Link
                href="/how-it-works"
                className={cn(
                  "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                  isTransparentHero ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
                )}
              >
                How It Works
              </Link>
              <a
                href={signInUrl}
                className={cn(
                  "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium",
                  isTransparentHero ? "text-indigo-300 hover:bg-white/10" : "text-indigo-700 hover:bg-indigo-50"
                )}
              >
                Sign in
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
