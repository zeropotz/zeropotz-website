import Link from "next/link";
import { AskAI } from "@/components/layout/ask-ai";
import { buildAppSignInUrl, buildAppSignUpUrl } from "@/lib/env";

export function SiteFooter() {
  const signInUrl = buildAppSignInUrl();
  const creatorSignUpUrl = buildAppSignUpUrl("creator");

  return (
    <footer className="mt-12 border-t border-slate-200/80 bg-white/80">
      <div className="mx-auto max-w-[1280px] px-[var(--zp-gutter-x)] py-12">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <div className="space-y-3">
              <img
                src="/logo.png?v=20261205"
                alt="zeropotz"
                width={110}
                height={28}
                className="h-6 w-auto object-contain"
              />
              <p className="max-w-xs text-xs leading-relaxed text-slate-600 sm:text-sm">
                Campaign strategy, creative production, and influencer marketing.
              </p>
            </div>

            <AskAI />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Services</h2>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <Link href="/for-brands" className="text-slate-600 hover:text-indigo-700">
                    For Brands
                  </Link>
                </li>
                <li>
                  <Link href="/start-a-campaign" className="text-slate-600 hover:text-indigo-700">
                    Discuss a project
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="text-slate-600 hover:text-indigo-700">
                    How It Works
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900">Explore</h2>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <Link href="/creators" className="text-slate-600 hover:text-indigo-700">
                    Explore Creators
                  </Link>
                </li>
                <li>
                  <Link href="/brands" className="text-slate-600 hover:text-indigo-700">
                    Explore Brands
                  </Link>
                </li>
                <li>
                  <Link href="/for-creators" className="text-slate-600 hover:text-indigo-700">
                    For Creators
                  </Link>
                </li>
                <li>
                  <a href={creatorSignUpUrl} className="text-slate-600 hover:text-indigo-700">
                    Apply for access
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900">Company</h2>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <Link href="/about" className="text-slate-600 hover:text-indigo-700">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/directory-standards" className="text-slate-600 hover:text-indigo-700">
                    Directory Standards
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-slate-900">Support</h2>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <a href={signInUrl} className="text-slate-600 hover:text-indigo-700">
                    Workspace sign-in
                  </a>
                </li>
                <li>
                  <Link href="/help" className="text-slate-600 hover:text-indigo-700">
                    Help &amp; Contact
                  </Link>
                </li>
                <li>
                  <Link href="/listing-help" className="text-slate-600 hover:text-indigo-700">
                    Listing Help
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} zeropotz.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/#faq-heading" className="hover:text-indigo-700">
                FAQs
              </Link>
              <Link href="/privacy" className="hover:text-indigo-700">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-indigo-700">
                Terms of Service
              </Link>
              <Link href="/data-deletion" className="hover:text-indigo-700">
                Data Deletion
              </Link>
            </div>
            <div className="flex items-center gap-3.5 text-slate-500">
              <a
                href="https://www.instagram.com/zeropotz/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="zeropotz on Instagram"
                className="transition-colors hover:text-indigo-700"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/zeropotz/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="zeropotz on LinkedIn"
                className="transition-colors hover:text-indigo-700"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/zeropotz/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="zeropotz on Facebook"
                className="transition-colors hover:text-indigo-700"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.48-1.46H16.5V4.45c-.27-.04-1.18-.12-2.25-.12-2.23 0-3.75 1.36-3.75 3.86V10.5H8v3h2.5V21h3z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@zeropotz"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="zeropotz on YouTube"
                className="transition-colors hover:text-indigo-700"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
                  <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
