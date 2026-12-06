"use client";

import { Check, Play } from "lucide-react";
import type { PublicCreatorListItem } from "@/lib/types";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { useRotatingCreators } from "@/components/directory/use-rotating-creators";

export function ServiceSkeletonCards({
  creators,
}: {
  creators: PublicCreatorListItem[];
}) {
  const reelCreators = useRotatingCreators(creators, 2, 0, 3800);
  const shortlist = useRotatingCreators(creators, 3, 2, 4200);
  const reelLead = reelCreators[0] ?? null;
  const reelSecond = reelCreators[1] ?? null;

  return (
    <div className="mt-8 grid gap-5 md:grid-cols-3">
      {/* 1. Campaign Strategy */}
      <article className="zp-service-card group flex flex-col justify-between overflow-hidden rounded-[28px] border border-indigo-400/20 p-6 shadow-lg sm:rounded-[36px] sm:p-7">
        <div
          aria-hidden="true"
          className="relative flex min-h-[215px] flex-col items-center justify-center py-2"
        >
          <div className="w-full max-w-[260px] space-y-2.5">
            <div className="zp-skel-float -translate-x-3 rounded-2xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 backdrop-blur-md transition-transform duration-300 group-hover:-translate-x-4">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="h-2 w-24 rounded-full bg-white/30" />
                  <div className="h-1.5 w-32 rounded-full bg-white/15" />
                </div>
                <span className="zp-skel-check-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white shadow-xs shadow-indigo-500/40">
                  <Check className="h-3 w-3" strokeWidth={2.75} />
                </span>
              </div>
            </div>

            <div
              className="zp-skel-float translate-x-1 rounded-2xl border border-white/15 bg-white/[0.08] px-3.5 py-2.5 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-2"
              style={{ animationDelay: "0.7s" }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="h-2 w-28 rounded-full bg-white/35" />
                  <div className="h-1.5 w-20 rounded-full bg-white/15" />
                </div>
                <span className="zp-skel-check-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white shadow-xs shadow-indigo-500/40">
                  <Check className="h-3 w-3" strokeWidth={2.75} />
                </span>
              </div>
            </div>

            <div
              className="zp-skel-float translate-x-5 rounded-2xl border border-indigo-300/25 bg-indigo-500/15 px-3.5 py-2.5 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-6"
              style={{ animationDelay: "1.4s" }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-1.5">
                  <div className="h-2 w-20 rounded-full bg-white/40" />
                  <div className="h-1.5 w-28 rounded-full bg-white/20" />
                </div>
                <span className="zp-skel-check-3 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white shadow-xs shadow-indigo-500/40">
                  <Check className="h-3 w-3" strokeWidth={2.75} />
                </span>
              </div>
            </div>
          </div>

          <div className="relative mt-6 flex w-full max-w-[230px] items-center justify-between">
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t border-dashed border-indigo-300/35" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-indigo-300/40" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-indigo-300/40" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-indigo-300/40" />
            <span className="zp-skel-timeline-dot zp-skel-pulse absolute top-1/2 left-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400" />
          </div>
        </div>

        <div className="mt-4 min-h-[84px]">
          <h3 className="text-lg font-semibold text-white">Campaign Strategy</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-indigo-100/80">
            Define your audience, positioning, channels, and campaign milestones.
          </p>
        </div>
      </article>

      {/* 2. Creative & Content */}
      <article className="zp-service-card group flex flex-col justify-between overflow-hidden rounded-[28px] border border-indigo-400/20 p-6 shadow-lg sm:rounded-[36px] sm:p-7">
        <div
          aria-hidden="true"
          className="relative flex min-h-[215px] flex-col items-center justify-center py-2"
        >
          <div className="relative flex items-center justify-center">
            {/* Back secondary vertical frame */}
            <div className="zp-skel-thumb-back relative -mr-5 mt-3 h-32 w-24 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-indigo-900/90 to-slate-900 shadow-lg">
              {reelSecond?.image?.assetId ? (
                <img
                  src={`/api/public-media/${encodeURIComponent(reelSecond.image.assetId)}`}
                  alt=""
                  className="h-full w-full object-cover opacity-85"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/75 via-indigo-600/20 to-transparent" />
            </div>

            {/* Front primary vertical frame */}
            <div className="zp-skel-thumb-front relative z-10 h-36 w-28 overflow-hidden rounded-2xl border border-indigo-200/35 bg-gradient-to-br from-indigo-600/70 via-violet-700/60 to-slate-950 shadow-2xl">
              {reelLead?.image?.assetId ? (
                <img
                  src={`/api/public-media/${encodeURIComponent(reelLead.image.assetId)}`}
                  alt=""
                  className="h-full w-full object-cover opacity-90"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/70 via-transparent to-indigo-500/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-slate-950/60 text-white backdrop-blur-md">
                  <Play className="ml-0.5 h-4 w-4 fill-white" />
                </span>
              </div>
            </div>
          </div>

          {/* Video timeline bar */}
          <div className="relative mt-4 flex w-full max-w-[240px] items-center gap-2 rounded-xl border border-white/15 bg-slate-950/70 px-2.5 py-2 backdrop-blur-md">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white">
              <Play className="ml-0.5 h-3 w-3 fill-white" />
            </span>
            <div className="relative flex flex-1 items-center gap-1.5 overflow-hidden">
              <div className="h-5 flex-1 rounded-md bg-gradient-to-r from-indigo-500/70 via-violet-500/60 to-indigo-400/70" />
              <div className="h-5 w-10 rounded-md bg-indigo-500/40" />
              <span className="zp-skel-playhead absolute top-0 bottom-0 left-3 w-0.5 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
            </div>
          </div>
        </div>

        <div className="mt-4 min-h-[84px]">
          <h3 className="text-lg font-semibold text-white">Creative & Content</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-indigo-100/80">
            Develop creative direction, scripts, and visuals for your campaign.
          </p>
        </div>
      </article>

      {/* 3. Influencer Marketing */}
      <article className="zp-service-card group flex flex-col justify-between overflow-hidden rounded-[28px] border border-indigo-400/20 p-6 shadow-lg sm:rounded-[36px] sm:p-7">
        <div
          aria-hidden="true"
          className="relative flex min-h-[215px] flex-col items-center justify-center py-2"
        >
          <div className="w-full max-w-[265px] space-y-2.5">
            {[0, 1, 2].map((idx) => {
              const creator = shortlist[idx];
              const rowAnimClass =
                idx === 0
                  ? "zp-skel-row-0"
                  : idx === 1
                  ? "zp-skel-row-1"
                  : "zp-skel-row-2";
              const checkAnimClass =
                idx === 0
                  ? "zp-skel-row-check-0"
                  : idx === 1
                  ? "zp-skel-row-check-1"
                  : "zp-skel-row-check-2";
              return (
                <div
                  key={idx}
                  className={`flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2 backdrop-blur-md transition-transform duration-300 ${rowAnimClass}`}
                >
                  <div className="flex items-center gap-2.5">
                    {creator ? (
                      <EntityAvatar
                        name={creator.displayName}
                        image={creator.image}
                        size="sm"
                        className="h-9 w-9 border-white/25"
                      />
                    ) : (
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-indigo-500/30 text-xs font-semibold text-white">
                        ZP
                      </span>
                    )}
                    <div className="space-y-1.5">
                      <div className="h-2 w-24 rounded-full bg-white/35" />
                      <div className="h-1.5 w-28 rounded-full bg-white/15" />
                    </div>
                  </div>

                  <span
                    className={`${checkAnimClass} flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-white shadow-xs shadow-indigo-500/50`}
                  >
                    <Check className="h-3 w-3" strokeWidth={2.75} />
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-4 min-h-[84px]">
          <h3 className="text-lg font-semibold text-white">Influencer Marketing</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-indigo-100/80">
            Shortlist creators by niche and language. We manage outreach, quotes, deliverables, and payouts.
          </p>
        </div>
      </article>
    </div>
  );
}
