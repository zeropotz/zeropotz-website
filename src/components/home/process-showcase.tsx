"use client";

import * as React from "react";
import { Check, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ProcessStepItem {
  step: string;
  title: string;
  client: string;
  agency: string;
}

const AUTO_ADVANCE_MS = 4000;

export function ProcessShowcase({ steps }: { steps: ProcessStepItem[] }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [userPaused, setUserPaused] = React.useState(false);
  const [hoverOrFocusPaused, setHoverOrFocusPaused] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const [tabVisible, setTabVisible] = React.useState(true);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined" || !containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const isAutoPlaying =
    !userPaused && !hoverOrFocusPaused && !reducedMotion && inView && tabVisible && steps.length > 1;

  React.useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, steps.length]);

  const current = steps[activeIndex] ?? steps[0]!;

  return (
    <div
      ref={containerRef}
      className="mt-8 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
      onMouseEnter={() => setHoverOrFocusPaused(true)}
      onMouseLeave={() => setHoverOrFocusPaused(false)}
      onFocusCapture={() => setHoverOrFocusPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setHoverOrFocusPaused(false);
        }
      }}
    >
      {/* Left: Single accessible set of 5 stage selector controls */}
      <div className="flex flex-col gap-3 lg:col-span-5" role="group" aria-label="Campaign process stages">
        {steps.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isActive}
              className={cn(
                "group flex w-full flex-1 cursor-pointer items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600",
                isActive
                  ? "border-indigo-300/90 bg-indigo-50/85 shadow-xs"
                  : "border-slate-200/85 bg-white/95 shadow-2xs hover:border-indigo-200/90 hover:bg-white"
              )}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-colors",
                    isActive
                      ? "bg-indigo-600 text-white shadow-xs shadow-indigo-600/30"
                      : "bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600"
                  )}
                >
                  {item.step}
                </span>
                <span className="text-sm font-semibold text-slate-900 sm:text-base">
                  {item.title}
                </span>
              </div>

              <ChevronRight
                className={cn(
                  "h-4 w-4 shrink-0 transition-transform duration-200",
                  isActive
                    ? "translate-x-0.5 text-indigo-600"
                    : "text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-600"
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Right: Dark indigo/violet stage detail panel */}
      <div className="zp-service-card flex flex-col justify-between gap-8 overflow-hidden rounded-[28px] border border-indigo-400/20 p-6 shadow-lg sm:rounded-[36px] sm:p-8 lg:col-span-7">
        {/* Top visual progress rail + Pause/Resume control */}
        <div className="flex items-center gap-4">
          <div className="flex flex-1 items-center" aria-hidden="true">
            {steps.map((item, idx) => {
              const isDone = idx < activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <React.Fragment key={item.step}>
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-all duration-200",
                      isCurrent
                        ? "bg-indigo-500 text-white ring-4 ring-indigo-400/25"
                        : isDone
                        ? "bg-indigo-500/35 text-indigo-100"
                        : "border border-white/15 bg-white/[0.06] text-indigo-200/75"
                    )}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" strokeWidth={2.75} /> : item.step}
                  </span>
                  {idx < steps.length - 1 ? (
                    <div className="mx-2 h-0.5 flex-1 overflow-hidden rounded-full bg-white/12">
                      <div
                        className={cn(
                          "h-full rounded-full bg-indigo-400 transition-all duration-300",
                          idx < activeIndex ? "w-full" : "w-0"
                        )}
                      />
                    </div>
                  ) : null}
                </React.Fragment>
              );
            })}
          </div>

          {!reducedMotion ? (
            <button
              type="button"
              onClick={() => setUserPaused((prev) => !prev)}
              aria-pressed={userPaused}
              aria-label={userPaused ? "Resume stage progression" : "Pause stage progression"}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-indigo-100 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              {userPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          ) : null}
        </div>

        {/* Active stage title + split responsibility cards */}
        <div className="flex flex-1 flex-col justify-end">
          <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {current.title}
          </h3>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200/80">
                Your team
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white">{current.client}</p>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-indigo-300/25 bg-indigo-500/15 p-5 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-200">
                zeropotz handles
              </p>
              <p className="mt-3 text-sm leading-relaxed text-indigo-50">{current.agency}</p>
            </div>
          </div>

          {/* Keep all 5 stage descriptions in rendered HTML for search and assistive tech */}
          <div className="sr-only">
            {steps.map((item) => (
              <div key={item.step}>
                <h4>
                  {item.step}. {item.title}
                </h4>
                <p>Your team: {item.client}</p>
                <p>zeropotz handles: {item.agency}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
