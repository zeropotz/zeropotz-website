"use client";

import * as React from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface DirectoryFilterLayoutProps {
  appliedCount: number;
  resultsLabel: React.ReactNode;
  onReset: () => void;
  onApply: () => void;
  onDiscardDraft: () => void;
  renderFields: (scope: "sidebar" | "sheet") => React.ReactNode;
  children: React.ReactNode;
}

export function DirectoryFilterLayout({
  appliedCount,
  resultsLabel,
  onReset,
  onApply,
  onDiscardDraft,
  renderFields,
  children,
}: DirectoryFilterLayoutProps) {
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const sheetRef = React.useRef<HTMLDivElement | null>(null);
  const closeBtnRef = React.useRef<HTMLButtonElement | null>(null);

  const dismissSheet = React.useCallback(() => {
    setSheetOpen(false);
    onDiscardDraft();
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, [onDiscardDraft]);

  React.useEffect(() => {
    if (!sheetOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        dismissSheet();
        return;
      }

      if (event.key === "Tab" && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sheetOpen, dismissSheet]);

  return (
    <>
      <div className="mt-6 md:grid md:grid-cols-[224px_minmax(0,1fr)] md:items-start md:gap-5 lg:grid-cols-[252px_minmax(0,1fr)] lg:gap-6">
        {/* Desktop & Tablet Left Rail */}
        <aside
          aria-label="Directory filters"
          className="hidden md:sticky md:top-24 md:block md:max-h-[calc(100vh-7rem)] md:overflow-y-auto"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onApply();
            }}
            className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <SlidersHorizontal className="h-4 w-4 text-slate-700" aria-hidden="true" />
                <span>Filters</span>
              </div>
              <button
                type="button"
                onClick={onReset}
                className="cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F39F6]"
              >
                Reset
              </button>
            </div>

            <div className="space-y-3.5">{renderFields("sidebar")}</div>

            <button
              type="submit"
              className="mt-5 inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 px-4 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 sm:text-sm"
            >
              Apply filters
            </button>
          </form>
        </aside>

        {/* Results Column */}
        <div className="min-w-0">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="text-sm text-slate-600" aria-live="polite">
              {resultsLabel}
            </div>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={sheetOpen}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-slate-200/90 bg-white px-4 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 md:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              <span>Filters</span>
              {appliedCount > 0 ? (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#4F39F6] px-1.5 text-[11px] font-semibold text-white">
                  {appliedCount}
                </span>
              ) : null}
            </button>
          </div>

          {children}
        </div>
      </div>

      {/* Mobile Bottom Sheet */}
      {sheetOpen ? (
        <div className="fixed inset-0 z-50 flex items-end bg-slate-950/50 backdrop-blur-[2px] md:hidden">
          <div
            className="absolute inset-0"
            aria-hidden="true"
            onClick={dismissSheet}
          />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filters-heading"
            className="relative z-10 flex max-h-[85vh] w-full flex-col rounded-t-[20px] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
              <div
                id="mobile-filters-heading"
                className="flex items-center gap-2 text-base font-bold text-slate-900"
              >
                <SlidersHorizontal className="h-4 w-4 text-slate-700" aria-hidden="true" />
                <span>Filters</span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={dismissSheet}
                aria-label="Close filters"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-indigo-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F39F6]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSheetOpen(false);
                onApply();
                window.requestAnimationFrame(() => {
                  triggerRef.current?.focus();
                });
              }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
                {renderFields("sheet")}
              </div>

              <div className="flex items-center gap-3 border-t border-slate-100 bg-white px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={onReset}
                  className={cn(
                    "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full px-4 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                  )}
                >
                  Reset
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-full bg-indigo-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                >
                  Apply filters
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
