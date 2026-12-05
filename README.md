# zeropotz-website

Public creator and brand directory for **zeropotz**, deployed independently on **Vercel** and backed by the `zeropotz-app` Public Directory API v1 (`APP_ORIGIN`).

## Local development

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
2. Set `DIRECTORY_API_TOKEN` to match `PUBLIC_DIRECTORY_API_TOKEN` in `zeropotz-app` (default `APP_ORIGIN=http://localhost:3000`).
3. Start the public site on port `3001`:
   ```bash
   npm run dev
   ```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PUBLIC_SITE_URL` | Canonical public origin (e.g. `https://zeropotz.com`) |
| `APP_ORIGIN` | Origin of `zeropotz-app` (e.g. `https://app.zeropotz.com`) |
| `DIRECTORY_API_TOKEN` | Server-only bearer token for `/api/public-directory/v1/*` |
| `ENABLE_INDEXING` | Set to `"true"` only on the authorized production domain |

No database connection or app authentication secrets are required in this repository.

## Scripts

- `npm run dev` — Run Next.js on port `3001`
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint
- `npm test` — Vitest unit tests
- `npm run build` — Production build
