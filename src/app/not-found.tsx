import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-12 text-center">
      <p className="text-sm font-semibold text-indigo-600">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Page not found</h1>
      <p className="mt-3 text-sm text-slate-600">
        The directory page or profile you requested could not be found.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/creators"
          className={buttonVariants({ variant: "default", size: "lg" })}
        >
          Explore creators
        </Link>
        <Link
          href="/brands"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Explore brands
        </Link>
      </div>
    </div>
  );
}
