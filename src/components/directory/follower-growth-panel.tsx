"use client";

import * as React from "react";
import {
  BarChart3,
  Facebook,
  Instagram,
  TrendingDown,
  TrendingUp,
  Youtube,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { formatMetricCount } from "@/lib/seo";
import type {
  PublicDirectoryFollowerPoint,
  PublicDirectoryPlatformStat,
} from "@/lib/types";

type PeriodKey = "30d" | "90d" | "all";

const PLATFORM_META: Record<
  string,
  { label: string; color: string; Icon: React.ComponentType<{ className?: string }> }
> = {
  instagram: { label: "Instagram", color: "#E1306C", Icon: Instagram },
  youtube: { label: "YouTube", color: "#FF0000", Icon: Youtube },
  facebook: { label: "Facebook", color: "#1877F2", Icon: Facebook },
};

function FollowerGrowthSvg({
  points,
  platformColor,
}: {
  points: PublicDirectoryFollowerPoint[];
  platformColor: string;
}) {
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null);

  if (points.length === 0) {
    return (
      <div className="flex h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 text-center">
        <p className="text-xs font-medium text-slate-600">
          No recorded follower history in this time range.
        </p>
      </div>
    );
  }

  if (points.length === 1) {
    const latest = points[0];
    return (
      <div className="flex h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 text-center">
        <p className="text-sm font-bold text-slate-900 tabular-nums">
          {latest.followersCount.toLocaleString("en-IN")}
        </p>
        <p className="mt-1 text-xs text-slate-600">
          Dated snapshot recorded on{" "}
          {new Date(latest.recordedAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
          . A trend line appears once two distinct dates are recorded.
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
          {active.point.followersCount.toLocaleString("en-IN")}
        </span>
      </div>
      <div className="w-full overflow-hidden rounded-xl border border-slate-100 bg-slate-50/40 p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-48 w-full"
          role="img"
          aria-label="Account follower growth chart"
        >
          <defs>
            <linearGradient id="zp-growth-grad" x1="0" y1="0" x2="0" y2="1">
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

          <path d={areaPath} fill="url(#zp-growth-grad)" />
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

export function FollowerGrowthPanel({
  platformStats = [],
  followerHistory = [],
}: {
  platformStats?: PublicDirectoryPlatformStat[];
  followerHistory: PublicDirectoryFollowerPoint[];
}) {
  const accounts = React.useMemo(() => {
    const map = new Map<
      string,
      { key: string; platform: string; username?: string | null }
    >();
    for (const stat of platformStats) {
      const key = stat.accountKey || `${stat.platform.toLowerCase()}:0`;
      if (!map.has(key)) {
        map.set(key, { key, platform: stat.platform.toLowerCase(), username: stat.username });
      }
    }
    for (const pt of followerHistory) {
      const key = pt.accountKey || `${pt.platform.toLowerCase()}:0`;
      if (!map.has(key)) {
        map.set(key, { key, platform: pt.platform.toLowerCase(), username: null });
      }
    }
    return Array.from(map.values()).filter((acc) =>
      followerHistory.some(
        (pt) => (pt.accountKey || `${pt.platform.toLowerCase()}:0`) === acc.key
      )
    );
  }, [platformStats, followerHistory]);

  const [selectedKey, setSelectedKey] = React.useState<string>(accounts[0]?.key || "");
  const [period, setPeriod] = React.useState<PeriodKey>("90d");

  React.useEffect(() => {
    if (accounts.length > 0 && !accounts.some((a) => a.key === selectedKey)) {
      setSelectedKey(accounts[0].key);
    }
  }, [accounts, selectedKey]);

  const activeAccount = accounts.find((a) => a.key === selectedKey) || accounts[0];
  const filteredPoints = React.useMemo(() => {
    if (!activeAccount) return [];
    const byAcc = followerHistory.filter(
      (h) => (h.accountKey || `${h.platform.toLowerCase()}:0`) === activeAccount.key
    );
    if (period === "all") return byAcc;
    const days = period === "30d" ? 30 : 90;
    const cutoff = Date.now() - days * 86400_000;
    return byAcc.filter((h) => new Date(h.recordedAt).getTime() >= cutoff);
  }, [followerHistory, activeAccount, period]);

  if (!activeAccount) return null;

  const meta = PLATFORM_META[activeAccount.platform] || {
    label: activeAccount.platform,
    color: "#4F39F6",
    Icon: BarChart3,
  };

  const delta =
    filteredPoints.length >= 2
      ? (() => {
          const first = filteredPoints[0].followersCount;
          const last = filteredPoints[filteredPoints.length - 1].followersCount;
          const diff = last - first;
          const pct = first > 0 ? (diff / first) * 100 : null;
          const spanDays = Math.max(
            1,
            Math.round(
              (new Date(filteredPoints[filteredPoints.length - 1].recordedAt).getTime() -
                new Date(filteredPoints[0].recordedAt).getTime()) /
                86400_000
            )
          );
          return { first, last, diff, pct, spanDays };
        })()
      : null;

  const requestedDays = period === "30d" ? 30 : period === "90d" ? 90 : null;
  const shorterCoverage =
    delta && requestedDays !== null && delta.spanDays < requestedDays
      ? `Observed coverage: ${delta.spanDays} day${delta.spanDays === 1 ? "" : "s"}`
      : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {accounts.map((acc) => {
            const accMeta = PLATFORM_META[acc.platform] || {
              label: acc.platform,
              color: "#4F39F6",
              Icon: BarChart3,
            };
            const Icon = accMeta.Icon;
            const active = acc.key === activeAccount.key;
            return (
              <button
                key={acc.key}
                type="button"
                onClick={() => setSelectedKey(acc.key)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-[#4F39F6] bg-indigo-50 text-[#4F39F6]"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{accMeta.label}</span>
                {acc.username ? (
                  <span className="font-normal opacity-75">
                    @{acc.username.replace(/^@/, "")}
                  </span>
                ) : null}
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
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs tabular-nums sm:grid-cols-3">
          <div>
            <p className="text-[11px] text-slate-500">Observed Start</p>
            <p className="font-semibold text-slate-900">
              {formatMetricCount(String(delta.first))}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-500">Latest</p>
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
              {delta.diff >= 0 ? "+" : "-"}
              {formatMetricCount(String(Math.abs(delta.diff)))}
              {delta.pct !== null ? ` (${delta.pct.toFixed(1)}%)` : ""}
            </p>
          </div>
        </div>
      )}

      {shorterCoverage ? (
        <p className="text-[11px] text-slate-500">{shorterCoverage}</p>
      ) : null}

      <FollowerGrowthSvg points={filteredPoints} platformColor={meta.color} />

      {filteredPoints.length > 0 && (
        <details className="rounded-xl border border-slate-100 bg-slate-50/50 px-3.5 py-2 text-xs">
          <summary className="cursor-pointer font-medium text-slate-600 hover:text-slate-900">
            View dated figures ({filteredPoints.length} point
            {filteredPoints.length === 1 ? "" : "s"})
          </summary>
          <div className="mt-2 max-h-48 overflow-y-auto">
            <table className="w-full text-left text-xs tabular-nums">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-1.5 font-medium">Date</th>
                  <th className="py-1.5 text-right font-medium">Count</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPoints.map((pt, idx) => (
                  <tr key={`${pt.recordedAt}-${idx}`}>
                    <td className="py-1.5 text-slate-600">
                      {new Date(pt.recordedAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-1.5 text-right font-semibold text-slate-900">
                      {pt.followersCount.toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      )}
    </div>
  );
}
