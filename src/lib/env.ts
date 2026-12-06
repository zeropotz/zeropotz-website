const DEFAULT_PUBLIC_SITE_URL = "http://localhost:3001";
const DEFAULT_APP_ORIGIN = "http://localhost:3000";

function stripTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

export function getPublicSiteUrl(): string {
  const raw = process.env.PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_PUBLIC_SITE_URL;
  return stripTrailingSlash(raw);
}

export function getAppOrigin(): string {
  const raw = process.env.APP_ORIGIN?.trim() || process.env.NEXT_PUBLIC_APP_ORIGIN?.trim();
  if (!raw) return DEFAULT_APP_ORIGIN;
  return stripTrailingSlash(raw);
}

export function getDirectoryApiToken(): string | null {
  const token = process.env.DIRECTORY_API_TOKEN?.trim();
  return token && token.length > 0 ? token : null;
}

export function isIndexingEnabled(): boolean {
  return process.env.ENABLE_INDEXING?.trim().toLowerCase() === "true";
}

export function buildAppSignInUrl(): string {
  return `${getAppOrigin()}/login`;
}

export function buildAppSignUpUrl(type?: "creator" | "brand"): string {
  const base = `${getAppOrigin()}/signup`;
  return type ? `${base}?type=${encodeURIComponent(type)}` : base;
}

export function buildAppClaimStartUrl(publicId: string): string {
  return `${getAppOrigin()}/signup?claimTarget=${encodeURIComponent(publicId)}`;
}

export function buildAppListingHelpUrl(publicId?: string): string {
  const base = `${getAppOrigin()}/listing-help/request`;
  return publicId ? `${base}?target=${encodeURIComponent(publicId)}` : base;
}
