import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Check,
  MapPin,
  Rocket,
  Users,
} from "lucide-react";
import type { PublicCreatorListItem } from "@/lib/types";
import { EntityAvatar } from "@/components/ui/entity-avatar";

export function WorkingOnBentoGrid({
  creators,
}: {
  creators: PublicCreatorListItem[];
}) {
  const withImages = creators.filter((c) => Boolean(c.image?.assetId));
  const pool = (withImages.length >= 3 ? withImages : creators).slice(0, 3);

  return (
    <div className="mt-8 grid gap-5 lg:grid-cols-12">
      {/* 1. Launching a product (wide top-left) */}
      <Link
        href="/start-a-campaign?topic=Launching%20a%20product"
        className="group flex flex-col justify-between gap-6 rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-200 hover:border-indigo-200 hover:shadow-md sm:rounded-[36px] sm:p-8 md:flex-row md:items-center lg:col-span-8"
      >
        <div className="max-w-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Rocket className="h-4 w-4" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-indigo-700">
            Launching a product
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Plan creator reviews, launch-week content, and product demos.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
            Discuss a project
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>

        {/* Minimal launch milestone strip */}
        <div
          aria-hidden="true"
          className="flex flex-1 flex-col justify-center rounded-2xl border border-slate-100 bg-slate-50/75 p-5 transition-colors duration-200 group-hover:border-indigo-100 group-hover:bg-indigo-50/35"
        >
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-700">
              Brief
            </span>
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-indigo-700">
              Creator Content
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-700">
              Launch
            </span>
          </div>
          <div className="relative mt-4 flex items-center justify-between px-4">
            <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 border-t-2 border-indigo-100" />
            <div className="absolute top-1/2 left-4 w-1/2 -translate-y-1/2 border-t-2 border-indigo-500 transition-all duration-300 group-hover:w-[calc(100%-2rem)]" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-indigo-600" />
            <span className="zp-skel-pulse relative h-3 w-3 rounded-full border-2 border-indigo-600 bg-white" />
            <span className="relative h-2.5 w-2.5 rounded-full border-2 border-indigo-200 bg-white transition-colors duration-300 group-hover:border-indigo-600 group-hover:bg-indigo-600" />
          </div>
        </div>
      </Link>

      {/* 2. Planning an event (compact top-right) */}
      <Link
        href="/start-a-campaign?topic=Planning%20an%20event"
        className="group flex flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-200 hover:border-indigo-200 hover:shadow-md sm:rounded-[36px] sm:p-8 lg:col-span-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Calendar className="h-4 w-4" aria-hidden="true" />
          </div>

          <div
            aria-hidden="true"
            className="grid grid-cols-4 gap-1.5 rounded-2xl border border-slate-100 bg-slate-50/80 p-3 transition-transform duration-200 group-hover:-translate-y-0.5"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className={
                  i === 5
                    ? "h-3 w-3 rounded-full bg-indigo-600 shadow-xs shadow-indigo-600/30"
                    : "h-3 w-3 rounded-full bg-slate-200/90"
                }
              />
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-700">
            Planning an event
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Drive attendance and extend the event with creator coverage.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
            Discuss a project
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>

      {/* 3. Reaching a regional audience (compact bottom-left) */}
      <Link
        href="/start-a-campaign?topic=Reaching%20a%20regional%20audience"
        className="group flex flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-200 hover:border-indigo-200 hover:shadow-md sm:rounded-[36px] sm:p-8 lg:col-span-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </div>

          <div
            aria-hidden="true"
            className="flex flex-wrap justify-end gap-1.5 transition-transform duration-200 group-hover:-translate-y-0.5"
          >
            <span className="rounded-full border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
              Hindi
            </span>
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700">
              Gujarati
            </span>
            <span className="rounded-full border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
              Regional
            </span>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-700">
            Reaching a regional audience
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Find regional-language creators and tailor the creative to their audience.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
            Discuss a project
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>

      {/* 4. Running a creator campaign (wide bottom-right) */}
      <Link
        href="/start-a-campaign?topic=Running%20a%20creator%20campaign"
        className="group flex flex-col justify-between gap-6 rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-2xs transition-all duration-200 hover:border-indigo-200 hover:shadow-md sm:rounded-[36px] sm:p-8 md:flex-row md:items-center lg:col-span-8"
      >
        <div className="max-w-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Users className="h-4 w-4" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-indigo-700">
            Running a creator campaign
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Coordinate multiple creators, approvals, and reporting in one campaign.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
            Discuss a project
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>

        {/* Minimal creator roster pill + approval rows */}
        <div
          aria-hidden="true"
          className="flex flex-1 flex-col gap-3 rounded-2xl border border-slate-100 bg-slate-50/75 p-5 transition-colors duration-200 group-hover:border-indigo-100 group-hover:bg-indigo-50/35"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex -space-x-2.5">
              {[0, 1, 2].map((idx) => {
                const creator = pool[idx];
                return creator ? (
                  <EntityAvatar
                    key={creator.publicId}
                    name=""
                    image={creator.image}
                    size="sm"
                    className="h-10 w-10 border-2 border-white shadow-xs"
                  />
                ) : (
                  <span
                    key={idx}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-indigo-100 text-xs font-semibold text-indigo-700"
                  >
                    ZP
                  </span>
                );
              })}
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-medium text-indigo-700 shadow-2xs">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-white">
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              Roster aligned
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="h-2 w-4/5 rounded-full bg-slate-200/80" />
            <div className="h-2 w-3/5 rounded-full bg-slate-200/60" />
          </div>
        </div>
      </Link>
    </div>
  );
}
