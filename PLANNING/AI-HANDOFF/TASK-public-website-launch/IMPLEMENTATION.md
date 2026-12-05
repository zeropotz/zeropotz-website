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
