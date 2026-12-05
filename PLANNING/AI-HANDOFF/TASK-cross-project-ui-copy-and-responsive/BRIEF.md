# TASK-cross-project-ui-copy-and-responsive — Compact UI across zeropotz

**Workspace** `zeropotz-overall`  
**Projects** `zeropotz-website` and `zeropotz-app`  
**Implementation** Antigravity  
**Task branch in each repository** `task-cross-project-ui-copy-and-responsive`

## Outcome

Make buttons, labels and common interface text concise across the public website and all three app panels. Bring the public site’s visual density and component styling in line with the app. Start with the public creator profile shown in the reference, then use the same decisions across brand profiles, directories, marketing pages, forms and app screens. Keep the site readable and touch-friendly from narrow phones to wide desktops.

## Baseline and scope

- At handoff, the website was on `task-public-website-launch` at `af8dcdd`. Its public creator profile contains the exact reference strings and repeated claim actions. The app was on `task-0023-product-copy-and-labels` at `568aff4`, three local commits ahead of its tracked branch. Verify current branch tips and worktree state before branching. Base the task on the implementation checkpoints already in the workspace.
- The two projects already share DM Sans, slate/indigo colors, and related glass surface classes. The website repeats many per-page control classes and uses roomier cards and section spacing. Match the app’s rendered components at the same viewport and browser zoom, using the app’s current tokens and component variants as the visual reference.
- Website starting points are `src/app/creators/[slug]/page.tsx`, `src/app/brands/[slug]/page.tsx`, `src/app/globals.css`, `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`, and the directory filters, cards, Share button and inquiry form in `src/components/directory/`.
- App starting points are `src/app/globals.css`, `src/components/ui/button.tsx`, `src/components/ui/card.tsx`, `src/components/ui/badge.tsx`, `src/lib/product-copy.ts`, `src/components/auth/`, the three workspace shells, `src/components/brand/brand-creator-detail-client.tsx`, and the claim and listing-help pages. Carry forward established vocabulary from the earlier app copy task where the action and role are the same.

## Copy rules for both projects

| Surface | Rule |
| --- | --- |
| Buttons and button-style links | **1–2 visible words**, in sentence case. Prefer a specific verb, adding the object when needed. Apply the limit to default, loading and success labels. |
| Other short UI copy | **1–3 visible words** for navigation, tabs, field labels, badges, column headers, status and section labels, filter controls, compact headings, and short empty-state titles. |
| Supporting copy | Use one short sentence where needed to explain a requirement, error, next step or consequence. Keep required consent, destructive-action confirmation, meaningful marketing copy, legal text, SEO metadata, accessibility text, names and published content complete. |
| Meaning and scope | The same action uses the same label across both projects. Give different actions distinct labels. Put counts, export scope, destination or timing next to the label when users need that context. Keep accessible names aligned with the visible wording and add useful context when needed. |
| Repeated copy | Keep the action and its explanation where users make the decision. Remove duplicate copy or redundant badges. Use existing copy helpers and consolidate repeated labels within each repo when it makes the code clearer. |

### Apply these replacements to the reference and equivalent screens

| Current text | New visible text | Behavior or placement |
| --- | --- | --- |
| Discuss a Campaign with This Creator | **Start campaign** | Primary action on the public creator profile. Open the existing inquiry with the same creator prefilled. |
| Claim this creator profile / Claim this brand profile | **Claim profile** | One visible claim action per profile, shown for eligible listings. Continue with the same public ID in the app. |
| Share profile | **Share** | Keep native sharing or copy-link fallback and a short confirmation such as **Link copied**. |
| Continue in the zeropotz app | **Profile help**, only if a heading is useful | Remove the standalone card when it just repeats actions. Place Listing help as a quiet contextual link and show one short app-handoff sentence only when useful. |
| Correct or remove listing | **Listing help** | Use for the entry point. Inside the flow use explicit choices such as **Correct listing**, **Remove listing**, or **Report duplicate** where supported. |
| Approved platform figures | **Metrics** | Keep the platform, metric meaning, value, and observation date. A label such as **As of** followed by a readable date is sufficient. |
| Back to creators | **Creators** | Keep back affordance and useful accessible context. Use **Brands** on the equivalent route. |
| Send campaign brief | **Send brief** | Submit the existing inquiry and show a success state only after an accepted response. |
| Filter controls | **Filters**, **Apply filters**, **Clear filters** | Use names that match the actual actions. Preserve focus and filter state. |
| Internal export with a long scope sentence | **Export XLSX** where this is the actual format | Keep selected or page scope explicit beside the button or in the chooser. Preserve permissions and the actual file format. |

Use **Add to shortlist** as an action description when needed for accessibility. For a two-word visible button in a suitable context, use **Add creator** or **Shortlist** depending on whether it adds to a chooser or directly changes shortlist state. Verify the behavior before applying the label. Use explicit labels such as **Save changes**, **Send request**, **Reset password**, and **Download invoice** only where they describe the exact action.

## Public website visual alignment

1. **Profile layout first.** Reduce profile header padding, avatar dominance, action size and the space between sections. Group identity, verified badge, optional creator location and languages, then the platform chips. Give identity enough width for long names and keep claims subordinate to the main campaign action. Show the verified country name where a supported country code is all that is available. Keep missing location hidden.
2. **Use space based on content.** The reference shows one metric card in a large fixed split and a separate card repeating the profile claim. Let single or sparse metrics use compact content-sized rows or a bounded grid. Collapse unused sections. Use a desktop side column only when it has independent content. Apply the same density to public brand profiles.
3. **Match app components.** Use the app’s actual typography, compact slot spacing, button variants, icon sizes, card borders, corners, hover/focus states and chip treatment. Reuse website primitives where possible, adding a website button variant helper if it replaces inconsistent repeated class strings. Keep each repo independently buildable. As a starting point compare roughly 36–40 px app-style desktop controls and 14 px control text, preserving comfortable touch targets around 44 px on touch layouts. Verify the measured sizes in the browser. Prefer smaller whitespace and tighter grouping over shrinking legible text or hit areas.
4. **Apply to the whole site.** Carry component density through header/footer, homepage, directory cards, filters, drawers, inquiries, help pages, and shared empty/error states. Keep the public navigation appropriate for anonymous visitors and visually consistent with the app’s header and controls. Keep marketing and reading pages comfortable to scan.
5. **Check the app for the same copy and layout defects.** Review Agency, Brand and Creator navigation, dashboards, lists and profiles, campaigns, Leads, finance, settings, login, signup, claim and support. Fix text overflow, wrapping, clipping and sizing issues in touched controls and layouts. Preserve the current responsive shell, role boundaries and feature parity.

## Responsive acceptance

| Viewport or condition | Verify |
| --- | --- |
| **320 and 390 px**, phones | Single-column reading order. Let names wrap naturally. Move action groups below identity when needed. Keep individual buttons readable on one line at default zoom and allow the group to wrap. Dialogs and filters fit with scroll and usable touch targets. |
| **768 and 1024 px**, tablets and small laptops | Select layout based on the available content width. Prevent identity/actions from squeezing each other. Keep filter and navigation controls usable in portrait and landscape. |
| **1280, 1440 and 1920 px**, desktop | Match the app’s content density, align card widths and visual hierarchy, and cap readable regions. Keep sparse profiles free of large empty columns and duplicated CTAs. |
| **200% browser zoom and long content** | Check long names, multi-language and multi-platform labels, missing assets and metrics, and form validation. Keep actions reachable, focused content visible, and the document free of page-level horizontal scrolling. Allow intended inner table scrolling. |

Confirm keyboard navigation, visible focus, Escape and focus return for overlays, and that icon-only actions have accessible names. Check real layout bounds and content clipping, even if the page currently hides horizontal overflow. Capture a like-for-like desktop and phone before/after for the reference profile and an app screen with revised controls.

## Functional QA and delivery

- Verify public creator and brand browse → profile, Share, prefilled inquiry → Agency Leads, eligible claim → same profile after sign-in, and listing help → the same listing. Check empty, loading, unavailable, validation and success states. Preserve canonical URLs and public field approvals.
- Verify Agency, Brand and Creator navigation, filtering, profile actions, shortlists, campaign requests, permissions and finance/print actions affected by copy edits. Keep private data, pricing and contact visibility scoped to existing roles.
- Run lint, type checks, existing tests, and builds in both repos. Update copy assertions to the approved labels where needed. Add targeted coverage only where an existing check misses a specific regression.
- Write one `IMPLEMENTATION.md` alongside this brief in `zeropotz-website/PLANNING/AI-HANDOFF/TASK-cross-project-ui-copy-and-responsive/`. Include the copy inventory and exceptions, files changed per repo, before/after screenshots, viewport and flow results, build/test results and any remaining verification gaps.
- Commit the website and app changes separately on `task-cross-project-ui-copy-and-responsive` in each repo. Push only that task branch to each configured remote. Record the two commits and push results. Preserve unrelated changes.
