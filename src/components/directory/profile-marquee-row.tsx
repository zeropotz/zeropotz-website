"use client";

import * as React from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";

interface ProfileMarqueeRowProps {
  title: string;
  actionSlot: React.ReactNode;
  itemCount: number;
  children: React.ReactNode;
  rowLabel: string;
  durationSeconds?: number;
}

export function ProfileMarqueeRow({
  title,
  actionSlot,
  itemCount,
  children,
  rowLabel,
  durationSeconds = 44,
}: ProfileMarqueeRowProps) {
  const [paused, setPaused] = React.useState(false);
  const [hoveredOrFocused, setHoveredOrFocused] = React.useState(false);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [touchActive, setTouchActive] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const [tabVisible, setTabVisible] = React.useState(true);
  const regionRef = React.useRef<HTMLDivElement>(null);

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
    if (typeof IntersectionObserver === "undefined" || !regionRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(regionRef.current);
    return () => observer.disconnect();
  }, []);

  const canAutoScroll = itemCount >= 4 && !reducedMotion;
  const isAnimating =
    canAutoScroll && !paused && !hoveredOrFocused && !touchActive && inView && tabVisible;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{title}</h3>
          {canAutoScroll ? (
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              aria-label={paused ? `Resume ${rowLabel}` : `Pause ${rowLabel}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          ) : null}
        </div>
        <div className="shrink-0">{actionSlot}</div>
      </div>

      {canAutoScroll ? (
        <div
          ref={regionRef}
          className="relative overflow-x-auto overflow-y-hidden pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onMouseEnter={() => setHoveredOrFocused(true)}
          onMouseLeave={() => setHoveredOrFocused(false)}
          onFocusCapture={() => setHoveredOrFocused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setHoveredOrFocused(false);
            }
          }}
          onTouchStart={() => setTouchActive(true)}
          onTouchEnd={() => setTouchActive(false)}
          onTouchCancel={() => setTouchActive(false)}
          role="region"
          aria-label={rowLabel}
        >
          <div
            className={cn(
              "zp-marquee-track-rtl flex w-max",
              !isAnimating && "zp-marquee-paused"
            )}
            style={{ animationDuration: `${durationSeconds}s` }}
          >
            <div className="flex shrink-0 gap-3.5 pr-3.5">{children}</div>
            <div className="flex shrink-0 gap-3.5 pr-3.5" aria-hidden="true" inert>
              {children}
            </div>
          </div>
        </div>
      ) : (
        <div
          className="flex gap-3.5 overflow-x-auto pb-2"
          role="region"
          aria-label={rowLabel}
        >
          {children}
        </div>
      )}
    </div>
  );
}
