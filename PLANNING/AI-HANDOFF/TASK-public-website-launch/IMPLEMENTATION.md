# TASK-public-website-launch — Implementation Record

**Website repo:** `zeropotz-website`
**Branch:** `task-public-website-launch`
**Date:** 2026-12-05

## 1. Launch Routes Implemented (16 Page Types + Supporting Routes)

| Page | Path | Implementation |
| --- | --- | --- |
| Home | `/` | `src/app/page.tsx` — "Influencer campaigns, managed by zeropotz." hero, Start a Campaign & Explore Creators CTAs, search bar, live featured creator/brand previews, and 3-step managed workflow. |
| For Brands | `/for-brands` | `src/app/for-brands/page.tsx` — Managed service overview (brief-to-report, quotes, approvals, payments, reporting) linking to `/start-a-campaign` and `/creators`. |
| Start a Campaign | `/start-a-campaign` | `src/app/start-a-campaign/page.tsx`, `src/components/directory/campaign-inquiry-form.tsx`, `src/app/api/campaign-inquiry/route.ts` — Signed-out inquiry form (`name`, `company`, `workEmail`, `goal`, `targetMarketOrLanguage`, optional `timeline`, `budgetBand`, `preferredCreator`) supporting prefilled creator params (`?creator=...&creatorName=...&creatorId=...`). |
| For Creators | `/for-creators` | `src/app/for-creators/page.tsx` — Creator onboarding, claiming a listing, opportunities, approvals, and payout coordination linking to `/creators`, `${APP_ORIGIN}/signup?type=creator`, and `${APP_ORIGIN}/login`. |
| Creators | `/creators` | `src/app/creators/page.tsx`, `src/components/directory/creator-filters.tsx`, `src/components/directory/creator-card.tsx` — Search, platform/category/language/location filters, mobile filter sheet, sort, pagination (`?page=1` redirects to `/creators`), `OutageBanner`, and `EmptyState`. |
| Creator Profile | `/creators/[slug]` | `src/app/creators/[slug]/page.tsx` — Approved bio, avatar, categories, languages, coarse location, platforms, per-platform metrics with observation dates, Share, **Discuss a Campaign with This Creator**, **Claim this creator profile** (`/claim/start?target=<publicId>`), and **Correct or remove listing** (`/listing-help/request?target=<publicId>`). Handles `308` aliases, `404` unknown, `410`-style withdrawn state, and `503`-style outage banner. |
| Brands | `/brands` | `src/app/brands/page.tsx`, `src/components/directory/brand-filters.tsx`, `src/components/directory/brand-card.tsx` — Search, industry filter, sort, and pagination. |
| Brand Profile | `/brands/[slug]` | `src/app/brands/[slug]/page.tsx` — Approved brand details, logo, industry, operating region, Share, **Claim this brand profile**, and **Correct or remove listing**. |
| How It Works | `/how-it-works` | `src/app/how-it-works/page.tsx` — Brand, creator, and directory visitor paths. |
| Directory Standards | `/directory-standards` | `src/app/directory-standards/page.tsx` — Publication review, `Claimed` badge meaning, metric observation dates, corrections, and withdrawal. |
| About | `/about` | `src/app/about/page.tsx` — What zeropotz does, agency-reviewed listings, and app collaboration. |
| Help & Contact | `/help` | `src/app/help/page.tsx` — Routes campaign, account, directory, and privacy questions to verified destinations. |
| Listing Help | `/listing-help` | `src/app/listing-help/page.tsx` — Signed-out correction/removal guide linking to `${APP_ORIGIN}/listing-help/request`. |
| Privacy | `/privacy` | `src/app/privacy/page.tsx` — Public directory privacy policy. |
| Terms | `/terms` | `src/app/terms/page.tsx` — Public directory terms of service. |
| Data Deletion | `/data-deletion` | `src/app/data-deletion/page.tsx` — Disconnecting social accounts, removing public listings, and deleting stored data. |
| Supporting endpoints | `/api/public-media/[assetId]`, `/robots.txt`, `/sitemap.xml` | Revocable `no-store` media proxy, indexing-gated `robots.txt`, and fail-closed (`503` on upstream unavailability) XML sitemap. |

## 2. Resolved App Endpoints & Backend Dependencies

### Confirmed in `zeropotz-app` (local uncommitted changes on `task-0023-product-copy-and-labels`)
- `GET /api/public-directory/v1/creators`
- `GET /api/public-directory/v1/creators/by-slug/[slug]`
- `GET /api/public-directory/v1/brands`
- `GET /api/public-directory/v1/brands/by-slug/[slug]`
- `GET /api/public-directory/v1/filters?entity=creator|brand`
- `GET /api/public-directory/v1/sitemap?entity=creator|brand&cursor=...`
- `GET /api/public-directory/v1/media/[assetId]`
- `GET /claim/start?target=<publicId>`
- `GET /listing-help/request?target=<publicId>`
- `GET /login`, `GET /signup?type=brand|creator`

### Backend Dependencies Still Required in `zeropotz-app`
1. **Signed-out Campaign Inquiry Intake (`POST /api/public-directory/v1/campaign-inquiry`)**:
   - `zeropotz-website` posts `{ name, company, workEmail, goal, targetMarketOrLanguage, timeline, budgetBand, preferredCreatorSlug, preferredCreatorPublicId, preferredCreatorName }` with `Authorization: Bearer <DIRECTORY_API_TOKEN>` to `${APP_ORIGIN}/api/public-directory/v1/campaign-inquiry`.
   - `zeropotz-app` does not yet implement `/api/public-directory/v1/campaign-inquiry`. Until it is added and deployed, `/api/campaign-inquiry` fails closed with HTTP `503` and directs the user to `${APP_ORIGIN}/signup?type=brand`.
2. **Deploy & Env Parity on `zeropotz-app`**:
   - Commit, migrate (`prisma/migrations/0018_public_directory`), and deploy `zeropotz-app`'s public-directory changes to Railway (`app.zeropotz.com`), and set `PUBLIC_DIRECTORY_API_TOKEN` in both `zeropotz-app` (Railway) and `DIRECTORY_API_TOKEN` in `zeropotz-website` (Vercel).

## 3. Checks & Verification Results

- `npm run typecheck` (`tsc --noEmit`): **Passed** (0 errors)
- `npm test` (`vitest run` — `tests/seo-and-api.test.ts`): **5/5 passed**
- `npm run lint` (`eslint`): **Passed** (0 errors; 3 `@next/next/no-img-element` warnings)
- `npm run build` (`next build`): **Passed** (21 routes compiled cleanly)
- Local runtime: `zeropotz-app` running on `http://localhost:3000` and `zeropotz-website` running on `http://localhost:3001`.

## 4. Remaining Launch Items

1. Configure a GitHub remote (`origin`) for `zeropotz-website` and push `task-public-website-launch`.
2. Add `POST /api/public-directory/v1/campaign-inquiry` in `zeropotz-app` for Agency lead qualification.
3. Deploy `zeropotz-app` (`0018_public_directory` + `/api/public-directory/v1/*`) and set `DIRECTORY_API_TOKEN`, `APP_ORIGIN`, and `PUBLIC_SITE_URL` in Vercel.
4. Flip `ENABLE_INDEXING=true` in Vercel only after production domain verification and pilot data approval.
