"use client";

import { AlertTriangle, RotateCw } from "lucide-react";

export function OutageBanner({ retryHref }: { retryHref?: string }) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-amber-200 bg-white p-8 text-center shadow-xs"
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-lg font-semibold text-slate-900">
        The directory is temporarily unavailable.
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
        Try again in a moment. Approved profiles will load as soon as the directory service is
        reachable.
      </p>
      <div className="mt-5">
        <button
          type="button"
          onClick={() => {
            if (retryHref) {
              window.location.assign(retryHref);
            } else {
              window.location.reload();
            }
          }}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          Try again
        </button>
      </div>
    </div>
  );
}
