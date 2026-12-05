# TASK-public-legal-policies — Implementation Record

**Repository:** `zeropotz-website`
**Branch:** `task-public-legal-policies`
**Date:** 2026-12-05

## 1. Routes Updated

| Route | Source Markdown | Status | Notes |
| --- | --- | --- | --- |
| `/privacy` | `policies/Zeropotz_Privacy_Policy.md` | Verified HTTP 200 | Renders tables, lists, headings, and internal/external links |
| `/terms` | `policies/Zeropotz_Terms_of_Service.md` | Verified HTTP 200 | Renders governing law, notices, and service terms |
| `/data-deletion` | `policies/Zeropotz_Data_Deletion.md` | Verified HTTP 200 | Covers YouTube/Google (7-day / 30-day limits) and Meta deletion |
| `/directory-standards` | `policies/Zeropotz_Directory_Standards.md` | Verified HTTP 200 | Covers publication review, badges, claims, and withdrawal |

- Internal reference `Zeropotz_Policy_Setup_Notes.md` is kept out of all public routes (`setup_notes=0` verified across all four routes).
- `src/components/policy/policy-document.tsx` renders Markdown headings, lists, links (`https://zeropotz.com/...` mapped to internal `<Link>` routes), and horizontally scrollable tables (`overflow-x-auto`).
- `src/components/layout/site-header.tsx` also updated with sticky floating rounded-full pill transition on scroll (`window.scrollY > 24`).

## 2. Unresolved Legal Placeholders (Publication Blockers)

The following placeholders remain in the four policy Markdown drafts pending final business/legal sign-off and must be populated before enabling production indexing (`ENABLE_INDEXING=true`):
1. `[EFFECTIVE_DATE]` — Effective and last-updated date across all 4 policies
2. `[LEGAL_OPERATOR_NAME]` — Operating legal entity name
3. `[LEGAL_FORM_AND_REGISTRATION_IF_APPLICABLE]` — Company/LLP/proprietorship form and registration
4. `[BUSINESS_ADDRESS]` — Registered business postal address in India
5. `[PRIVACY_EMAIL]` — Monitored privacy & data-deletion inbox (used for signed-out YouTube/Meta/account deletion requests)
6. `[LEGAL_EMAIL]` — Monitored legal notices inbox
7. `[GRIEVANCE_OFFICER_NAME_AND_ROLE]` — Named Grievance Officer
8. `[COURT_CITY_AND_STATE]` — Governing jurisdiction city and state in India

## 3. Operational & App Gaps Noted

- In-app **Disconnect** controls and automated Meta/Google data deletion callbacks in `zeropotz-app` should be verified against the 7-day/30-day provider deadlines described in `/data-deletion` as a separate `zeropotz-app` task.
- `[PRIVACY_EMAIL]` must be actively monitored for signed-out account and provider-data requests once populated.

## 4. Verification Results

- `npm run typecheck` (`tsc --noEmit`): **Passed** (0 errors)
- `npm test` (`vitest run`): **5/5 passed**
- `npm run lint` (`eslint`): **Passed** (0 errors; 3 `@next/next/no-img-element` warnings)
- `npm run build` (`next build`): **Passed** (all 22 routes compiled)
- Signed-out route checks on `http://localhost:3001`: `/privacy`, `/terms`, `/data-deletion`, `/directory-standards` all returned HTTP `200` with responsive tables and zero setup-notes leakage.
