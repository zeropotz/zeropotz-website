"use client";

import * as React from "react";
import {
  BarChart3,
  Briefcase,
  ExternalLink,
  Facebook,
  IndianRupee,
  Instagram,
  Layers,
  TrendingDown,
  TrendingUp,
  Youtube,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { formatMetricCount } from "@/lib/seo";
import type {
  PublicDirectoryCampaignSummary,
  PublicDirectoryFollowerPoint,
  PublicDirectoryPlatformStat,
  PublicDirectoryPortfolioItem,
  PublicDirectoryStartingRates,
} from "@/lib/types";

type DetailTab = "overview" | "social" | "rates" | "portfolio";
type PeriodKey = "30d" | "90d" | "all";

const PLATFORM_META: Record<
  string,
  { label: string; color: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  instagram: { label: "Instagram", color: "#E1306C", Icon: Instagram },
  youtube: { label: "YouTube", color: "#FF0000", Icon: Youtube },
  facebook: { label: "Facebook", color: "#1877F2", Icon: Facebook },
};

function formatINR(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function FollowerGrowthChart({
  points,
  platformColor,
}: {
  points: PublicDirectoryFollowerPoint[];
  platformColor: string;
}) {
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null);

  if (points.length < 2) {
    const latest = points[0];
    return (
      <div className="flex h-44 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 text-center">
        <p className="text-xs font-medium text-slate-600">
          {latest
            ? `Baseline recorded: ${formatMetricCount(String(latest.followersCount))} followers on ${new Date(
                latest.recordedAt
              ).toLocaleDateString("en-IN")}`
            : "Historical growth snapshots will appear after multiple social refreshes."}
        </p>
      </div>
    );
  }

  const width = 640;
  const height = 210;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const chartW = width - padL - padR;
  const chartH = height - padT - padB;

  const values = points.map((p) => p.followersCount);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const range = Math.max(maxVal - minVal, 1);

  const coords = points.map((p, idx) => {
    const x = padL + (idx / Math.max(points.length - 1, 1)) * chartW;
    const y = padT + chartH - ((p.followersCount - minVal) / range) * chartH;
    return { x, y, point: p };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${(
    padT + chartH
  ).toFixed(1)} L${coords[0].x.toFixed(1)},${(padT + chartH).toFixed(1)} Z`;

  const gridLines = [0, 0.5, 1].map((ratio) => {
    const y = padT + chartH * (1 - ratio);
    const val = Math.round(minVal + range * ratio);
    return { y, val };
  });

  const active =
    hoverIdx !== null && coords[hoverIdx] ? coords[hoverIdx] : coords[coords.length - 1];

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          {new Date(active.point.recordedAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </span>
        <span className="font-semibold text-slate-900 tabular-nums">
          {active.point.followersCount.toLocaleString("en-IN")} followers
        </span>
      </div>
      <div className="w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50/40 p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-48 w-full"
          role="img"
          aria-label="Follower growth chart"
        >
          <defs>
            <linearGradient id="zp-web-chart-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={platformColor} stopOpacity="0.24" />
              <stop offset="100%" stopColor={platformColor} stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {gridLines.map((g, i) => (
            <g key={i}>
              <line
                x1={padL}
                y1={g.y}
                x2={width - padR}
                y2={g.y}
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />
              <text
                x={padL - 8}
                y={g.y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[10px] tabular-nums"
              >
                {formatMetricCount(String(g.val))}
              </text>
            </g>
          ))}

          <path d={areaPath} fill="url(#zp-web-chart-grad)" />
          <path
            d={linePath}
            fill="none"
            stroke={platformColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {coords.map((c, idx) => (
            <g key={idx}>
              <circle
                cx={c.x}
                cy={c.y}
                r={hoverIdx === idx ? 5 : 2.5}
                fill={hoverIdx === idx ? platformColor : "#FFFFFF"}
                stroke={platformColor}
                strokeWidth="2"
              />
              <circle
                cx={c.x}
                cy={c.y}
                r="12"
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
              />
            </g>
          ))}

          <text x={padL} y={height - 6} textAnchor="start" className="fill-slate-400 text-[10px]">
            {new Date(points[0].recordedAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
            })}
          </text>
          <text
            x={width - padR}
            y={height - 6}
            textAnchor="end"
            className="fill-slate-400 text-[10px]"
          >
            {new Date(points[points.length - 1].recordedAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
            })}
          </text>
        </svg>
      </div>
    </div>
  );
}

export function CreatorInsightsTabs({
  about,
  originalBio,
  platformStats = [],
  followerHistory = [],
  startingRates,
  portfolio = [],
  campaignSummary,
}: {
  about?: string | null;
  originalBio?: string | null;
  platformStats?: PublicDirectoryPlatformStat[];
  followerHistory?: PublicDirectoryFollowerPoint[];
  startingRates?: PublicDirectoryStartingRates | null;
  portfolio?: PublicDirectoryPortfolioItem[];
  campaignSummary?: PublicDirectoryCampaignSummary | null;
}) {
  const [activeTab, setActiveTab] = React.useState<DetailTab>("overview");
  const [period, setPeriod] = React.useState<PeriodKey>("90d");

  const availablePlatforms = React.useMemo(() => {
    const fromStats = platformStats.map((s) => s.platform.toLowerCase());
    const fromHistory = followerHistory.map((h) => h.platform.toLowerCase());
    return Array.from(new Set([...fromStats, ...fromHistory]));
  }, [platformStats, followerHistory]);

  const [selectedPlatform, setSelectedPlatform] = React.useState<string>(
    availablePlatforms[0] || "instagram"
  );

  const primaryStat = platformStats[0];
  const totalFollowers = React.useMemo(
    () => platformStats.reduce((sum, s) => sum + (s.followersCount || 0), 0),
    [platformStats]
  );

  const filteredPoints = React.useMemo(() => {
    const byPlatform = followerHistory.filter(
      (h) => h.platform.toLowerCase() === selectedPlatform.toLowerCase()
    );
    if (period === "all") return byPlatform;
    const days = period === "30d" ? 30 : 90;
    const cutoff = Date.now() - days * 86400_000;
    return byPlatform.filter((h) => new Date(h.recordedAt).getTime() >= cutoff);
  }, [followerHistory, selectedPlatform, period]);

  const delta = React.useMemo(() => {
    if (filteredPoints.length < 2) return null;
    const first = filteredPoints[0].followersCount;
    const last = filteredPoints[filteredPoints.length - 1].followersCount;
    const diff = last - first;
    const pct = first > 0 ? (diff / first) * 100 : 0;
    return { first, last, diff, pct };
  }, [filteredPoints]);

  const rateItems = React.useMemo(() => {
    if (!startingRates) return [];
    const entries: Array<{ label: string; value: number | null | undefined }> = [
      { label: "Starting Budget", value: startingRates.startingBudget },
      { label: "Instagram Reel", value: startingRates.reelPrice },
      { label: "Instagram Story", value: startingRates.storyPrice },
      { label: "Instagram Post", value: startingRates.postPrice },
      { label: "YouTube Integration", value: startingRates.ytIntegrationPrice },
      { label: "YouTube Dedicated", value: startingRates.ytDedicatedPrice },
      { label: "Facebook Post", value: startingRates.fbPostPrice },
      { label: "Facebook Reel", value: startingRates.fbReelPrice },
    ];
    return entries.filter((e) => e.value !== null && e.value !== undefined && e.value > 0);
  }, [startingRates]);

  const platformMeta = PLATFORM_META[selectedPlatform.toLowerCase()] || {
    label: selectedPlatform,
    color: "#4F39F6",
    Icon: BarChart3,
  };

  return (
    <div className="space-y-4">
      <div
        role="tablist"
        aria-label="Creator profile sections"
        className="flex flex-wrap items-center gap-1.5 rounded-full border border-slate-200/90 bg-white p-1.5 shadow-2xs"
      >
        {(
          [
            { id: "overview", label: "Overview", Icon: Layers },
            { id: "social", label: "Social Stats & Graphs", Icon: BarChart3 },
            { id: "rates", label: "Starting Rates", Icon: IndianRupee },
            { id: "portfolio", label: "Campaigns & Portfolio", Icon: Briefcase },
          ] as const
        ).map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              className={cn(
                "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors",
                active
                  ? "bg-[#4F39F6] text-white shadow-xs"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </div>

      {activeTab === "overview" && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Audience & Commercial Snapshot
                </h2>
                <p className="text-xs text-slate-500">
                  Reach, engagement, starting rate, and campaign experience
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveTab("social")}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Open Social Graphs
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("rates")}
                  className="cursor-pointer rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  View Rate Card
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Total Followers</p>
                <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                  {totalFollowers > 0 ? formatMetricCount(String(totalFollowers)) : "—"}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Engagement Rate</p>
                <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                  {primaryStat?.engagementRate !== null &&
                  primaryStat?.engagementRate !== undefined
                    ? `${primaryStat.engagementRate.toFixed(2)}%`
                    : "—"}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Starting Rate</p>
                <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                  {startingRates?.startingBudget
                    ? formatINR(startingRates.startingBudget)
                    : "On request"}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                <p className="text-[11px] text-slate-500">Campaigns & Portfolio</p>
                <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                  {(campaignSummary?.totalCampaigns ?? 0) + portfolio.length}
                </p>
              </div>
            </div>
          </section>

          {(about || originalBio) && (
            <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-4">
              {about && (
                <div>
                  <h2 className="text-base font-bold text-slate-900">About</h2>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
                    {about}
                  </p>
                </div>
              )}
              {originalBio && (
                <div className={about ? "border-t border-slate-100 pt-3.5" : ""}>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Original Social Bio
                  </h3>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                    {originalBio}
                  </p>
                </div>
              )}
            </section>
          )}

          {platformStats.length > 0 && (
            <section className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <h2 className="text-base font-bold text-slate-900">Platform Highlights</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {platformStats.map((ps, idx) => {
                  const meta = PLATFORM_META[ps.platform.toLowerCase()] || {
                    label: ps.platform,
                    color: "#4F39F6",
                    Icon: BarChart3,
                  };
                  const Icon = meta.Icon;
                  return (
                    <div
                      key={`${ps.platform}-${idx}`}
                      className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        {ps.profileUrl ? (
                          <a
                            href={ps.profileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-[#4F39F6] hover:underline"
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                            <span>{meta.label}</span>
                            {ps.username ? (
                              <span className="font-normal text-slate-500">
                                @{ps.username.replace(/^@/, "")}
                              </span>
                            ) : null}
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                            <span>{meta.label}</span>
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
                        <div>
                          <p className="text-[10px] text-slate-500">
                            {ps.platform === "youtube" ? "Subscribers" : "Followers"}
                          </p>
                          <p className="font-bold text-slate-900">
                            {formatMetricCount(String(ps.followersCount))}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-500">Engagement</p>
                          <p className="font-bold text-slate-900">
                            {ps.engagementRate !== null && ps.engagementRate !== undefined
                              ? `${ps.engagementRate.toFixed(2)}%`
                              : "—"}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {followerHistory.length > 0 && (
            <section className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  Follower Growth ({platformMeta.label})
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab("social")}
                  className="cursor-pointer text-xs font-semibold text-[#4F39F6] hover:underline"
                >
                  Full analytics →
                </button>
              </div>
              <FollowerGrowthChart points={filteredPoints} platformColor={platformMeta.color} />
            </section>
          )}
        </div>
      )}

      {activeTab === "social" && (
        <div className="space-y-4">
          <section className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {availablePlatforms.map((plat) => {
                  const meta = PLATFORM_META[plat] || {
                    label: plat,
                    color: "#4F39F6",
                    Icon: BarChart3,
                  };
                  const Icon = meta.Icon;
                  const active = selectedPlatform === plat;
                  return (
                    <button
                      key={plat}
                      type="button"
                      onClick={() => setSelectedPlatform(plat)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                        active
                          ? "border-[#4F39F6] bg-indigo-50 text-[#4F39F6]"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {meta.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 p-1">
                {(["30d", "90d", "all"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    className={cn(
                      "cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors",
                      period === p
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {delta && (
              <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs tabular-nums">
                <div>
                  <p className="text-[11px] text-slate-500">Period Start</p>
                  <p className="font-semibold text-slate-900">
                    {formatMetricCount(String(delta.first))}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Current</p>
                  <p className="font-semibold text-slate-900">
                    {formatMetricCount(String(delta.last))}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Net Change</p>
                  <p
                    className={cn(
                      "inline-flex items-center gap-1 font-semibold",
                      delta.diff >= 0 ? "text-emerald-700" : "text-rose-700"
                    )}
                  >
                    {delta.diff >= 0 ? (
                      <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {delta.diff >= 0 ? "+" : ""}
                    {formatMetricCount(String(Math.abs(delta.diff)))} ({delta.pct.toFixed(1)}%)
                  </p>
                </div>
              </div>
            )}

            <FollowerGrowthChart points={filteredPoints} platformColor={platformMeta.color} />
          </section>

          {platformStats.length > 0 && (
            <section className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <h2 className="text-base font-bold text-slate-900">Detailed Platform Breakdown</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {platformStats.map((ps, idx) => {
                  const meta = PLATFORM_META[ps.platform.toLowerCase()] || {
                    label: ps.platform,
                    color: "#4F39F6",
                    Icon: BarChart3,
                  };
                  const Icon = meta.Icon;
                  return (
                    <div
                      key={`${ps.platform}-detail-${idx}`}
                      className="space-y-3 rounded-xl border border-slate-200/80 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        {ps.profileUrl ? (
                          <a
                            href={ps.profileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-[#4F39F6] hover:underline"
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                            <span>{meta.label}</span>
                            {ps.username ? (
                              <span className="text-xs font-normal text-slate-500">
                                @{ps.username.replace(/^@/, "")}
                              </span>
                            ) : null}
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                            <span>{meta.label}</span>
                          </span>
                        )}
                        {ps.lastRefreshedAt && (
                          <span className="text-[11px] text-slate-400">
                            Updated {new Date(ps.lastRefreshedAt).toLocaleDateString("en-IN")}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 text-xs tabular-nums">
                        <div>
                          <p className="text-[11px] text-slate-500">
                            {ps.platform === "youtube" ? "Subscribers" : "Followers"}
                          </p>
                          <p className="font-bold text-slate-900">
                            {formatMetricCount(String(ps.followersCount))}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] text-slate-500">Engagement Rate</p>
                          <p className="font-bold text-slate-900">
                            {ps.engagementRate !== null && ps.engagementRate !== undefined
                              ? `${ps.engagementRate.toFixed(2)}%`
                              : "—"}
                          </p>
                        </div>
                        {ps.mediaCount !== null && ps.mediaCount !== undefined && (
                          <div>
                            <p className="text-[11px] text-slate-500">
                              {ps.platform === "youtube" ? "Videos" : "Posts"}
                            </p>
                            <p className="font-bold text-slate-900">
                              {formatMetricCount(String(ps.mediaCount))}
                            </p>
                          </div>
                        )}
                        {ps.channelViews !== null && ps.channelViews !== undefined && (
                          <div>
                            <p className="text-[11px] text-slate-500">Channel Views</p>
                            <p className="font-bold text-slate-900">
                              {formatMetricCount(String(ps.channelViews))}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {activeTab === "rates" && (
        <section className="space-y-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
          <div>
            <h2 className="text-base font-bold text-slate-900">Starting Rates & Deliverables</h2>
            <p className="text-xs text-slate-500">
              Indicative starting rates. Final campaign quotes depend on deliverables and usage rights.
            </p>
          </div>
          {rateItems.length === 0 ? (
            <p className="text-xs text-slate-500">Rates available on campaign inquiry.</p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {rateItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5"
                >
                  <p className="text-[11px] text-slate-500">{item.label}</p>
                  <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                    {formatINR(item.value)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {activeTab === "portfolio" && (
        <div className="space-y-4">
          {campaignSummary && (
            <section className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <h2 className="text-base font-bold text-slate-900">Campaign Track Record</h2>
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                  <p className="text-[11px] text-slate-500">Total Campaigns</p>
                  <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                    {campaignSummary.totalCampaigns}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                  <p className="text-[11px] text-slate-500">Completed</p>
                  <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                    {campaignSummary.completedCampaigns}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
                  <p className="text-[11px] text-slate-500">Active</p>
                  <p className="mt-1 text-base font-bold text-slate-900 tabular-nums">
                    {campaignSummary.activeCampaigns}
                  </p>
                </div>
              </div>
              {campaignSummary.recentBrands.length > 0 && (
                <div className="pt-1">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Recent Brand Collaborations
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {campaignSummary.recentBrands.map((b) => (
                      <span
                        key={b}
                        className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          <section className="space-y-3 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <h2 className="text-base font-bold text-slate-900">Portfolio & Work</h2>
            {portfolio.length === 0 ? (
              <p className="text-xs text-slate-500">No portfolio collaborations added yet.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {portfolio.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 text-xs"
                  >
                    <p className="font-semibold text-slate-900">{item.brandName}</p>
                    {item.campaignTitle && (
                      <p className="mt-0.5 text-slate-600">{item.campaignTitle}</p>
                    )}
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span>
                        {item.collaboratedAt
                          ? new Date(item.collaboratedAt).toLocaleDateString("en-IN")
                          : "Featured work"}
                      </span>
                      {item.contentUrl && (
                        <a
                          href={item.contentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#4F39F6] hover:underline"
                        >
                          View content
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
