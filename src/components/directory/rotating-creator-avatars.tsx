"use client";

import * as React from "react";
import type { PublicCreatorListItem } from "@/lib/types";
import { EntityAvatar } from "@/components/ui/entity-avatar";
import { useRotatingCreators } from "@/components/directory/use-rotating-creators";

export function RotatingCtaAvatarCluster({
  creators,
  initialOffset = 8,
}: {
  creators: PublicCreatorListItem[];
  initialOffset?: number;
}) {
  const trio = useRotatingCreators(creators, 3, initialOffset, 4000);

  if (trio.length < 3) {
    return (
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/15 px-3 shadow-sm backdrop-blur-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png?v=20261205"
          alt=""
          width={116}
          height={28}
          className="h-4 w-auto object-contain brightness-0 invert"
        />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center">
      <EntityAvatar
        name=""
        image={trio[1]!.image}
        size="md"
        className="h-12 w-12 -mr-3 border-2 border-white/90 shadow-md ring-1 ring-slate-900/10 transition-opacity duration-300"
      />
      <EntityAvatar
        name=""
        image={trio[0]!.image}
        size="lg"
        className="relative z-10 h-16 w-16 border-2 border-white/90 shadow-lg ring-1 ring-slate-900/10 transition-opacity duration-300"
      />
      <EntityAvatar
        name=""
        image={trio[2]!.image}
        size="md"
        className="h-12 w-12 -ml-3 border-2 border-white/90 shadow-md ring-1 ring-slate-900/10 transition-opacity duration-300"
      />
    </div>
  );
}
