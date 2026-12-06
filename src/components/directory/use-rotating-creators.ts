"use client";

import * as React from "react";
import type { PublicCreatorListItem } from "@/lib/types";

export function useRotatingCreators(
  creators: PublicCreatorListItem[],
  count: number,
  initialOffset = 0,
  intervalMs = 3600
): PublicCreatorListItem[] {
  const pool = React.useMemo(() => {
    const withImages = creators.filter((c) => Boolean(c.image?.assetId));
    return withImages.length > 0 ? withImages : creators;
  }, [creators]);

  const [offset, setOffset] = React.useState(() =>
    pool.length > 0 ? initialOffset % pool.length : 0
  );

  React.useEffect(() => {
    if (pool.length <= count) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setOffset((prev) => (prev + 1) % pool.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [pool.length, count, intervalMs]);

  return React.useMemo(() => {
    if (pool.length === 0) return [];
    const total = Math.min(count, pool.length);
    const result: PublicCreatorListItem[] = [];
    for (let i = 0; i < total; i++) {
      result.push(pool[(offset + i) % pool.length]!);
    }
    return result;
  }, [pool, count, offset]);
}
