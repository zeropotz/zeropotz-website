# TASK-public-website-launch — zeropotz public website

**Workspace** zeropotz-overall  
**Implementation** Antigravity  
**Website branch** `task-public-website-launch`

## Outcome

Build the launch website at `zeropotz.com` for managed influencer campaigns and public creator and brand discovery. Visitors can browse approved listings, submit a campaign inquiry, request a correction or removal, and start a profile claim. The zeropotz team qualifies leads, onboards brands, coordinates creator selection and communications, handles quotes and payments, and manages execution and reporting.

## Start from the current workspace

- `zeropotz-website` owns the public frontend and Vercel configuration. Check its Git state, framework, existing files and remote. Set up the Next.js App Router project if this root is still empty. Follow the app’s current visual language and use its approved brand assets.
- `zeropotz-app` owns the Railway backend, Postgres, auth, publication records, claims and private Agency intake. At handoff, directory API routes, claim-start and listing-help routes were visible in the app checkout as in-progress changes. Recheck the branch and local state. Preserve that work and coordinate any necessary backend follow-up in `IMPLEMENTATION.md`.
- Reuse the current public directory API under `/api/public-directory/v1` for creator and brand list and detail, filters, media and sitemap data. Verify response shapes and environment names before wiring the frontend. Keep the API credential server-side. Use the app as the data source.
- Confirm the existing account destinations. The checkout showed `/claim/start?target=<publicId>` and `/listing-help/request?target=<publicId>`. Keep the same public target through sign-in, sign-up, claim and support. Brand onboarding uses the confirmed Agency workflow.
- The research report contains the benchmark, sitemap rationale, and expansion plan. [Public website research and sitemap](https://chatgpt.com/library?file_id=libfile_7dbfec3094048191991f0dbc908cc6c5&account_id=personal)

## Launch routes

| Page | Path | Scope |
| --- | --- | --- |
| Home | `/` | Lead with “Influencer campaigns, managed by zeropotz.” Add Start a Campaign, Explore Creators, creator/brand search, approved listing previews, and the managed workflow. |
| For Brands | `/for-brands` | Explain the services actually offered, the brief-to-report process, and what the brand reviews. Link to campaign inquiry. |
| Start a Campaign | `/start-a-campaign` | Signed-out inquiry with name, company, work email, goal, and target market or language. Support optional timeline, budget band, and preferred public creator. Submit to private Agency intake and confirm after a successful save. |
| For Creators | `/for-creators` | Explain joining, finding or claiming a listing, opportunities, deliverables, approvals, and payout coordination. Link to the verified app flows. |
| Creators | `/creators` | Search by name and approved handle, filter by supported platform/category/language/creator location, sort and paginate. |
| Creator Profile | `/creators/[slug]` | Approved bio, avatar, niche, languages, coarse location, official links where cleared and basic platform metrics with observation dates. Provide Share, Claim when eligible, Listing Help, and Discuss a Campaign with This Creator. |
| Brands | `/brands` | Organization discovery with search and industry/location filters where data supports them. |
| Brand Profile | `/brands/[slug]` | Approved company information, logo, location and official links. Support Share, Claim and Listing Help. Describe campaign or client relationships only when documented and approved. |
| How It Works | `/how-it-works` | Explain the paths for brands, creators and people browsing or claiming listings. |
| Directory Standards | `/directory-standards` | Explain sources, publication review, badge meanings, metric dates, corrections and withdrawal. |
| About | `/about` | Explain what zeropotz does, who it serves and the markets in which it operates. |
| Help & Contact | `/help` | Route campaign, account, directory, and privacy questions to their verified support destinations. |
| Listing Help | `/listing-help` | Provide a signed-out path for corrections, removal, duplicates and impersonation. Carry the listing public ID to the existing intake and verify a private acknowledgment and review path. |
| Privacy | `/privacy` | Use approved copy for listings, campaigns, connected social data and privacy requests. |
| Terms | `/terms` | Use approved terms for directory use, account responsibilities and managed campaign agreements. |
| Data Deletion | `/data-deletion` | Cover disconnecting social accounts, deleting stored data or the account, and requesting public listing removal. Use the approved policy and actual support routes. |

Build `/work` and `/work/[slug]` for approved case studies when available. Include campaign goals, deliverables, measured outcomes, timeframe and metric source. Use preview for policy drafts and unapproved campaign content.

## Navigation and release behavior

Use **For Brands**, **For Creators**, **Explore** with Creators and Brands, **How It Works**, **Sign in**, and **Start a Campaign**. Add **Campaigns & Results** once approved proof is available. For Brands is the managed service page. Brands is the company directory. The primary brand CTA accepts inquiries ahead of any account requirement.

Use only approved public profile fields. Creator rates, private contact and payment details, and private campaign information belong in authorized app flows. Search by handle only where that handle is published. A withdrawn listing must disappear from profile views, discovery and sitemap inventory. Keep profile metadata and media aligned with the same approval and withdrawal status.

Build mobile and desktop layouts with keyboard-friendly navigation, filters and forms. Use canonical profile URLs, crawlable pagination, an eligible public sitemap, route-specific metadata and social sharing. Keep arbitrary filtered results and preview environments outside the index.

## Acceptance and branch handling

1. Demonstrate the signed-out brand inquiry and a prefilled creator inquiry reaching the Agency review path. Reuse existing intake if available. If an app change is needed, identify the dependency and verify it in the appropriate app integration before treating the flow as complete.
2. Verify creator and brand search, filters, pagination, share URLs, owner claim continuation and listing help. Cover approved, sparse, unclaimed, claimed and withdrawn records, plus an unavailable API.
3. Run lint, type checks, relevant tests and the website build. Check desktop, mobile, keyboard, canonical links, indexing rules and a Vercel preview when configured.
4. Record routes, files changed, checks and results, resolved app endpoints, backend dependencies, and remaining launch items in `IMPLEMENTATION.md` alongside this brief.
5. Commit only this task's changes in the website repo on `task-public-website-launch`. Push only that website branch to its configured remote. Report the commit, branch, push result and preview URL when available. If the website remote is missing, report the local commit and missing remote. Keep the in-progress app changes outside this website commit.
