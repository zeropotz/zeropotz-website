import { getAppOrigin, getDirectoryApiToken } from "@/lib/env";
import type {
  BrandFacets,
  CreatorFacets,
  DirectoryListSort,
  DirectoryPagination,
  PublicBrandDetail,
  PublicBrandListItem,
  PublicCreatorDetail,
  PublicCreatorListItem,
  SitemapInventoryResponse,
} from "@/lib/types";

const REQUEST_TIMEOUT_MS = 5000;

export type ApiResult<T> =
  | { status: "ok"; data: T }
  | { status: "alias"; canonicalSlug: string }
  | { status: "not_found" }
  | { status: "withdrawn" }
  | { status: "invalid" }
  | { status: "unavailable"; retryAfter: string };

async function fetchWithTimeout(
  url: string,
  headers: Record<string, string>,
  timeoutMs = REQUEST_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      method: "GET",
      headers,
      cache: "no-store",
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchDirectoryJson<T>(
  path: string,
  query?: Record<string, string | number | undefined | null>
): Promise<ApiResult<T>> {
  const token = getDirectoryApiToken();
  if (!token) {
    return { status: "unavailable", retryAfter: "30" };
  }

  const url = new URL(`${getAppOrigin()}/api/public-directory/v1${path}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null && String(value).trim() !== "") {
        url.searchParams.set(key, String(value).trim());
      }
    }
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/json",
  };

  let response: Response | null = null;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      response = await fetchWithTimeout(url.toString(), headers);
      if (response.status !== 502 && response.status !== 503) {
        break;
      }
    } catch {
      if (attempt === 1) {
        return { status: "unavailable", retryAfter: "30" };
      }
    }
  }

  if (!response) {
    return { status: "unavailable", retryAfter: "30" };
  }

  if (response.status === 404) {
    return { status: "not_found" };
  }
  if (response.status === 410) {
    return { status: "withdrawn" };
  }
  if (response.status === 400) {
    return { status: "invalid" };
  }
  if (!response.ok) {
    return {
      status: "unavailable",
      retryAfter: response.headers.get("Retry-After") || "30",
    };
  }

  const payload = (await response.json()) as Record<string, unknown>;
  if (payload && payload.alias === true && typeof payload.canonicalSlug === "string") {
    return { status: "alias", canonicalSlug: payload.canonicalSlug };
  }

  return { status: "ok", data: payload as T };
}

export async function listCreators(params: {
  q?: string;
  platform?: string;
  category?: string;
  language?: string;
  location?: string;
  sort?: DirectoryListSort;
  page?: number;
  limit?: number;
}): Promise<ApiResult<{ data: PublicCreatorListItem[]; pagination: DirectoryPagination }>> {
  return fetchDirectoryJson<{ data: PublicCreatorListItem[]; pagination: DirectoryPagination }>(
    "/creators",
    {
      q: params.q,
      platform: params.platform,
      category: params.category,
      language: params.language,
      location: params.location,
      sort: params.sort,
      page: params.page,
      limit: params.limit,
    }
  );
}

export async function getCreatorBySlug(
  slug: string
): Promise<ApiResult<{ data: PublicCreatorDetail }>> {
  return fetchDirectoryJson<{ data: PublicCreatorDetail }>(
    `/creators/by-slug/${encodeURIComponent(slug)}`
  );
}

export async function listBrands(params: {
  q?: string;
  industry?: string;
  sort?: DirectoryListSort;
  page?: number;
  limit?: number;
}): Promise<ApiResult<{ data: PublicBrandListItem[]; pagination: DirectoryPagination }>> {
  return fetchDirectoryJson<{ data: PublicBrandListItem[]; pagination: DirectoryPagination }>(
    "/brands",
    {
      q: params.q,
      industry: params.industry,
      sort: params.sort,
      page: params.page,
      limit: params.limit,
    }
  );
}

export async function getBrandBySlug(
  slug: string
): Promise<ApiResult<{ data: PublicBrandDetail }>> {
  return fetchDirectoryJson<{ data: PublicBrandDetail }>(
    `/brands/by-slug/${encodeURIComponent(slug)}`
  );
}

export async function getCreatorFacets(): Promise<ApiResult<{ data: CreatorFacets }>> {
  return fetchDirectoryJson<{ data: CreatorFacets }>("/filters", { entity: "creator" });
}

export async function getBrandFacets(): Promise<ApiResult<{ data: BrandFacets }>> {
  return fetchDirectoryJson<{ data: BrandFacets }>("/filters", { entity: "brand" });
}

export async function getSitemapInventory(params: {
  entity: "creator" | "brand";
  cursor?: string | null;
  limit?: number;
}): Promise<ApiResult<SitemapInventoryResponse>> {
  return fetchDirectoryJson<SitemapInventoryResponse>("/sitemap", {
    entity: params.entity,
    cursor: params.cursor ?? undefined,
    limit: params.limit ?? 500,
  });
}

export async function fetchPublicMediaAsset(assetId: string): Promise<
  | { status: "ok"; bytes: ArrayBuffer; contentType: string }
  | { status: "not_found" | "withdrawn" | "invalid" }
  | { status: "unavailable"; retryAfter: string }
> {
  const token = getDirectoryApiToken();
  if (!token) {
    return { status: "unavailable", retryAfter: "30" };
  }

  const url = `${getAppOrigin()}/api/public-directory/v1/media/${encodeURIComponent(assetId)}`;
  try {
    const response = await fetchWithTimeout(url, {
      Authorization: `Bearer ${token}`,
    });

    if (response.status === 404) return { status: "not_found" };
    if (response.status === 410) return { status: "withdrawn" };
    if (response.status === 400) return { status: "invalid" };
    if (!response.ok) {
      return {
        status: "unavailable",
        retryAfter: response.headers.get("Retry-After") || "30",
      };
    }

    const bytes = await response.arrayBuffer();
    const contentType = response.headers.get("Content-Type") || "image/png";
    return { status: "ok", bytes, contentType };
  } catch {
    return { status: "unavailable", retryAfter: "30" };
  }
}
