"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function SiteHeader({ signInUrl }: { signInUrl: string }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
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
    <header
      className={cn(
        "z-40 w-full",
        isHome
          ? "absolute top-0 inset-x-0 bg-transparent"
          : "zp-chrome-surface sticky top-0 border-b border-slate-200/80"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex min-h-[44px] sm:min-h-[36px] shrink-0 items-center gap-2 rounded-lg px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <img
              src="/logo.png?v=20261205"
              alt="zeropotz"
              width={116}
              height={28}
              className={cn(
                "h-6 sm:h-7 w-auto object-contain",
                isHome && "brightness-0 invert"
              )}
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            <Link
              href="/for-brands"
              className={cn(
                "inline-flex min-h-[36px] items-center rounded-full px-3 text-sm font-medium transition-colors",
                isHome
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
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
                "inline-flex min-h-[36px] items-center rounded-full px-3 text-sm font-medium transition-colors",
                isHome
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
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
                  "inline-flex min-h-[36px] items-center gap-1 rounded-full px-3 text-sm font-medium transition-colors cursor-pointer",
                  isHome
                    ? "text-white/80 hover:bg-white/10 hover:text-white"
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
                    "absolute top-full left-0 mt-1.5 w-48 rounded-2xl border p-1.5 shadow-xl",
                    isHome
                      ? "border-white/15 bg-slate-950/90 text-white backdrop-blur-xl"
                      : "zp-glass-overlay border-slate-200 text-slate-800"
                  )}
                >
                  <Link
                    href="/creators"
                    role="menuitem"
                    className={cn(
                      "flex min-h-[40px] items-center rounded-xl px-3 text-sm font-medium",
                      isHome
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
                      "flex min-h-[40px] items-center rounded-xl px-3 text-sm font-medium",
                      isHome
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
                "inline-flex min-h-[36px] items-center rounded-full px-3 text-sm font-medium transition-colors",
                isHome
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
                  : pathname === "/how-it-works"
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-700 hover:bg-slate-100/80 hover:text-slate-900"
              )}
            >
              How It Works
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={signInUrl}
            className={
              isHome
                ? "hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/15"
                : cn(buttonVariants({ variant: "outline", size: "default" }), "hidden sm:inline-flex")
            }
          >
            Sign in
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <Link
            href="/start-a-campaign"
            className={
              isHome
                ? "inline-flex min-h-[44px] sm:min-h-[36px] items-center rounded-full bg-indigo-600 px-4 text-sm font-medium text-white shadow-md shadow-indigo-600/25 transition-colors hover:bg-indigo-500"
                : buttonVariants({ variant: "default", size: "default" })
            }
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
              "inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors lg:hidden",
              isHome
                ? "border-white/15 bg-white/10 text-white hover:bg-white/15"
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

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className={cn(
            "border-t px-4 py-3 lg:hidden",
            isHome
              ? "border-white/15 bg-slate-950/95 text-white backdrop-blur-xl"
              : "zp-glass-overlay border-slate-200"
          )}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href="/for-brands"
              className={cn(
                "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                isHome ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
              )}
            >
              For Brands
            </Link>
            <Link
              href="/for-creators"
              className={cn(
                "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                isHome ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
              )}
            >
              For Creators
            </Link>
            <Link
              href="/creators"
              className={cn(
                "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                isHome ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
              )}
            >
              Explore Creators
            </Link>
            <Link
              href="/brands"
              className={cn(
                "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                isHome ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
              )}
            >
              Explore Brands
            </Link>
            <Link
              href="/how-it-works"
              className={cn(
                "flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium",
                isHome ? "text-white/90 hover:bg-white/10" : "text-slate-800 hover:bg-slate-100"
              )}
            >
              How It Works
            </Link>
            <a
              href={signInUrl}
              className={cn(
                "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium",
                isHome ? "text-indigo-300 hover:bg-white/10" : "text-indigo-700 hover:bg-indigo-50"
              )}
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
