import Link from "next/link";
import { buildAppSignInUrl, buildAppSignUpUrl } from "@/lib/env";

export function SiteFooter() {
  const signInUrl = buildAppSignInUrl();
  const signUpUrl = buildAppSignUpUrl();

  return (
    <footer className="mt-12 border-t border-slate-200/80 bg-white/80">
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <img
              src="/logo.png"
              alt="zeropotz"
              width={110}
              height={28}
              className="h-6 w-auto object-contain"
            />
            <p className="text-sm leading-relaxed text-slate-600">
              Influencer campaigns, managed by zeropotz. Public creator and brand discovery backed
              by agency-reviewed listings.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Campaigns &amp; Directory
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/for-brands" className="text-slate-700 hover:text-indigo-700">
                  For Brands
                </Link>
              </li>
              <li>
                <Link href="/start-a-campaign" className="text-slate-700 hover:text-indigo-700">
                  Start a Campaign
                </Link>
              </li>
              <li>
                <Link href="/for-creators" className="text-slate-700 hover:text-indigo-700">
                  For Creators
                </Link>
              </li>
              <li>
                <Link href="/creators" className="text-slate-700 hover:text-indigo-700">
                  Explore Creators
                </Link>
              </li>
              <li>
                <Link href="/brands" className="text-slate-700 hover:text-indigo-700">
                  Explore Brands
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Platform &amp; Support
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/how-it-works" className="text-slate-700 hover:text-indigo-700">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/directory-standards" className="text-slate-700 hover:text-indigo-700">
                  Directory Standards
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-700 hover:text-indigo-700">
                  About
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-slate-700 hover:text-indigo-700">
                  Help &amp; Contact
                </Link>
              </li>
              <li>
                <Link href="/listing-help" className="text-slate-700 hover:text-indigo-700">
                  Listing Help
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Account &amp; Policies
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={signInUrl} className="text-slate-700 hover:text-indigo-700">
                  Sign in to app
                </a>
              </li>
              <li>
                <a href={signUpUrl} className="text-slate-700 hover:text-indigo-700">
                  Create an account
                </a>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-700 hover:text-indigo-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-700 hover:text-indigo-700">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/data-deletion" className="text-slate-700 hover:text-indigo-700">
                  Data Deletion
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} zeropotz. Public directory listings reflect agency-approved
          snapshots.
        </div>
      </div>
    </footer>
  );
}
