import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-semibold text-indigo-600">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Page not found</h1>
      <p className="mt-3 text-sm text-slate-600">
        The directory page or profile you requested could not be found.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/creators"
          className="inline-flex min-h-[44px] items-center rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Explore creators
        </Link>
        <Link
          href="/brands"
          className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Explore brands
        </Link>
      </div>
    </div>
  );
}
