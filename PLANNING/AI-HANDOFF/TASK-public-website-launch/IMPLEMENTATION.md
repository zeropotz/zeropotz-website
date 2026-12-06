# TASK-public-website-launch — Implementation Record

**Website repo:** `zeropotz-website`
**Date:** 2026-12-06

## 1. Finalized Below-the-Hero Homepage Implemented

Preserved the existing header (`src/components/layout/site-header.tsx`) and hero (`src/app/page.tsx` `.zp-fluid-hero`) read-only, and implemented the finalized below-the-hero homepage sections:
1. **Our Services** — Three cards (`Campaign Strategy`, `Creative & Content`, `Influencer Marketing`) + `View all services` (`/for-brands`).
2. **What Are You Working On?** — Four starting-point cards (`Launching a product`, `Planning an event`, `Reaching a regional audience`, `Running a creator campaign`) linking to `/start-a-campaign?topic=...` with prefilled topic support in `CampaignInquiryForm`.
3. **Explore the Network** — Two independent horizontal rows (`Featured Creators` and `Brands in the directory`) using `ProfileMarqueeRow` (`src/components/directory/profile-marquee-row.tsx`) with left-to-right auto-scroll (`44s` creators / `54s` brands), independent pause/play controls, pause on hover/focus/touch, static fallback when `< 4` items or `prefers-reduced-motion: reduce`, and whole-card clickable links to `/creators/[slug]` and `/brands/[slug]`.
4. **Our Process** — 5 stages (`Share the brief` → `Review the plan` → `Approve the scope` → `Launch the work` → `Review the results`) distinguishing client approvals vs. zeropotz execution.
5. **Why Choose zeropotz? & Why zeropotz** — Single point of contact, clear scope/approvals, managed execution, brief-tied reporting, and a concrete regional launch example.
6. **About Us & For Creators** — Agency story + `More about us` (`/about`) and creator invitation (`Join as a creator`, `Find your profile`).
7. **FAQ** — Accessible `<details>` accordion covering individual services, creator selection, quotes, communication/payouts, and reporting.
8. **Final CTA** — `What are you working on?` + `Discuss a project` with its own scoped `.zp-final-cta-bg` fluid gradient.
9. **Footer** — Grouped into `Services`, `Explore`, `Company`, and `Support`.

## 2. Pending Approvals (Omitted Until Ready)

- **Trust strip** (client/partner logos): Pending approved logos; homepage begins with **Our Services** per specification.
- **Selected Work**: Pending approved project visuals and verified results; omitted from public homepage until approved.
- **Reviews**: Pending approved, attributed client quotes; omitted from public homepage until approved.

## 3. Checks & Verification Results

- `npm run typecheck` (`tsc --noEmit`): **Passed** (0 errors)
- `npm test` (`vitest run`): **5/5 passed**
- `npm run lint` (`eslint`): **Passed** (0 errors)
- `npm run build` (`next build`): **Passed**
- Verified `http://localhost:3001/` renders `Featured Creators` (auto-scrolling L-to-R with 12 live creators) and `Brands in the directory` (static scrollable row with 1 live brand) in the exact position between `What are you working on?` and `Our Process`.

## 4. Homepage Audit Fixes (`Zeropotz_Homepage_Fixes.md`)

1. **Hero & SEO Signals:**
   - Updated homepage metadata (`title`: `Influencer Marketing Agency for Brands | zeropotz`, `description`, `openGraph`, `twitter`) and added `buildWebSiteJsonLd()` alongside updated `buildOrganizationJsonLd()` (`zeropotz` lowercase branding) in `src/lib/seo.ts` and `src/app/page.tsx`.
   - Updated Hero `H1` (`Influencer marketing agency for brands`) and supporting intro copy while preserving the two-mode directory search (`HeroPlannerSearch`) and `"Or start a managed campaign brief"` link below the search bar.
2. **Services (`ServiceSkeletonCards`):**
   - Updated card copy to service descriptions (*Campaign Strategy*, *Creative & Content*, *Influencer Marketing*) with aligned `min-h-[84px]` text blocks and sequential skeleton animations (disabled under `prefers-reduced-motion`).
3. **Trust Strip:**
   - Replaced unverified numerical/rating claims with 4 verified agency highlights (`Curated`, `3-in-1`, `100%`, `Single team`) in a compact `grid-cols-2 lg:grid-cols-4` strip.
4. **What Are You Working On? (`WorkingOnBentoGrid`):**
   - Restored visible `"Discuss a project"` affordances on each of the 4 bento cards while keeping one `<Link>` keyboard stop per card.
5. **Directory Rows (`ProfileMarqueeRow`, `CreatorCard`, `BrandCard`):**
   - Added `inert` to duplicated marquee items, nested card headings at `<h4>` (`headingAs="h4"`), and added a directory-outage fallback block linking to `/creators` and `/brands`.
6. **Process (`ProcessShowcase`), FAQ (`FaqAccordion`), and Closing CTA:**
   - Consolidated Process stage controls to the 5 left buttons, added a Pause/Resume toggle for auto-progression, and retained all 5 stage descriptions in rendered HTML (`sr-only`).
   - Added `scroll-mt-24` offset to `#faq` / `#faq-heading` below the fixed header.
   - Reduced Closing CTA orbit scale (`max-w-[300px] sm:max-w-[320px]`) with a translucent lilac glass treatment (`bg-indigo-200/12 backdrop-blur-md`).
7. **Verification:**
   - `npm run lint`: **Passed** (0 errors, 7 existing `<img>` warnings)
   - `npm run typecheck`: **Passed**
   - `npm test`: **5/5 passed**
   - `npm run build`: **Passed** (14/14 static/dynamic routes compiled)
   - Screenshots saved under `<appDataDir>/brain/4bfb6eb0-5afa-48c5-b409-daad63aa7fb2/scratch/` (`before-{390,768,1440}.png`, `after-{390,768,1440}.png`).
