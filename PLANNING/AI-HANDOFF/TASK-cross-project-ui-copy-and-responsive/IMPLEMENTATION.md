# TASK-cross-project-ui-copy-and-responsive — Implementation Record

**Branch (both repos):** `task-cross-project-ui-copy-and-responsive`
**Date:** 2026-12-05

## 1. Copy Inventory & Replacements

| Surface | Previous Text | Updated Text | Notes |
| --- | --- | --- | --- |
| Creator profile primary CTA | Discuss a Campaign with This Creator | **Start campaign** | Prefills creator on `/start-a-campaign` |
| Profile claim CTA | Claim this creator/brand profile | **Claim profile** | Shown once per eligible profile; duplicate card removed |
| Share button | Share profile / Share brand | **Share** | Confirmation: **Link copied** |
| Back breadcrumb | Back to creators / Back to brands | **Creators** / **Brands** | Keeps `aria-label="Back to creators/brands"` |
| Metrics heading & date | Approved platform figures / Observed | **Metrics** / **As of** | Content-sized grid |
| Support link | Correct or remove listing | **Listing help** | Quiet contextual link below profile |
| Header primary CTA | Start a Campaign | **Start campaign** | Matches 1–2 word button rule |
| Inquiry submit CTA | Submit campaign inquiry | **Send brief** | Loading: **Sending...**; fallback: **Open app** |
| Directory empty states | No creators/brands match these filters. | **No creators found** / **No brands found** | Action: **Clear filters** / **Clear** |
| App claim start | Continue in the zeropotz app | **Claim profile** | Link: **Listing help** |
| App listing help | Request a correction or removal | **Listing help** | Options: **Correct listing**, **Remove listing**, **Report duplicate** |
| App export helper | Export creators on this page / selected (XLSX) | **Export XLSX** | Updated in `src/lib/product-copy.ts` & test |

## 2. Files Changed

### `zeropotz-website`
- `src/components/ui/button.tsx` — Shared `buttonVariants` matching `zeropotz-app` (`h-9` desktop, `min-h-[44px]` touch, Indigo 600, focus ring).
- `src/app/creators/[slug]/page.tsx` — Compact profile header, single **Claim profile**, **Start campaign**, **Share**, **Metrics** (`As of`), **Creators** back link, and quiet **Listing help** footer.
- `src/app/brands/[slug]/page.tsx` — Compact brand profile matching creator density.
- `src/components/layout/site-header.tsx`, `src/app/layout.tsx` — `h-14` header height, `buttonVariants`, **Start campaign**, cache-busted `/logo.png?v=20261205` & `/favicon.png?v=20261205`.
- `src/components/directory/{share-button,creator-card,brand-card,creator-filters,brand-filters,campaign-inquiry-form}.tsx` — Concise labels, `buttonVariants`, tighter card padding (`p-4`).
- `src/app/{page,creators/page,brands/page,globals.css}.tsx` — `overflow-x: clip`, concise empty states, `buttonVariants`.
- `src/lib/seo.ts` — Country code mapping (`IN` → `India`).

### `zeropotz-app`
- `src/lib/product-copy.ts`, `tests/task-0023-product-copy-and-labels.test.ts` — `getAgencyExportButtonLabel` → **Export XLSX**.
- `src/app/claim/start/page.tsx` — **Claim profile** heading and **Listing help** link.
- `src/app/listing-help/request/page.tsx` — **Listing help** heading, **Correct listing**, **Remove listing**, **Report duplicate**, **Public ID**.

## 3. Before & After Screenshots

Saved in `PLANNING/AI-HANDOFF/TASK-cross-project-ui-copy-and-responsive/screenshots/`:
- `before-creator-desktop.png` (1440×900) / `after-creator-desktop.png` (1440×900)
- `before-creator-mobile.png` (390×844) / `after-creator-mobile.png` (390×844)
- `after-creator-tablet.png` (768×1024), `after-creator-320.png` (320×568), `after-creator-zoom200.png` (200% zoom)
- `before-app-login-desktop.png` (1440×900) / `after-app-login-desktop.png` (1440×900)

## 4. Verification & Build Results

- **`zeropotz-website`:**
  - `npm run typecheck`: **Passed** (0 errors)
  - `npm test`: **5/5 passed** (`tests/seo-and-api.test.ts`)
  - `npm run lint`: **Passed** (0 errors; 3 `@next/next/no-img-element` warnings)
  - `npm run build`: **Passed** (all 22 routes compiled)
- **`zeropotz-app`:**
  - `npx tsc --noEmit`: **Passed** (0 errors)
  - `npx vitest run tests/task-0023-product-copy-and-labels.test.ts tests/public-directory-api.test.ts`: **12/12 passed**
- **Responsive & Zoom Checks:** Verified no page-level horizontal overflow (`overflow-x: clip`) and clean action wrapping at 320px, 390px, 768px, 1440px, and 200% zoom.
