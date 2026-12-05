import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function DirectoryPaginationBar({
  page,
  hasNext,
  prevHref,
  nextHref,
}: {
  page: number;
  hasNext: boolean;
  prevHref: string | null;
  nextHref: string | null;
}) {
  if (page <= 1 && !hasNext) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs"
    >
      <div>
        {prevHref ? (
          <Link
            href={prevHref}
            rel="prev"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </Link>
        ) : (
          <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 text-sm font-medium text-slate-400">
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </span>
        )}
      </div>

      <span className="text-sm font-medium text-slate-600 tabular-nums">Page {page}</span>

      <div>
        {nextHref && hasNext ? (
          <Link
            href={nextHref}
            rel="next"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-100 bg-slate-50 px-3.5 text-sm font-medium text-slate-400">
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}
