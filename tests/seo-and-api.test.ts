import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildBrandDirectoryHref,
  buildCreatorDirectoryHref,
  buildCreatorJsonLd,
  getDirectoryRobots,
  getProfileRobots,
  hasBrandFiltersOrSearch,
  hasCreatorFiltersOrSearch,
} from "@/lib/seo";
import { buildAppClaimStartUrl, buildAppListingHelpUrl, buildAppSignUpUrl } from "@/lib/env";
import { fetchPublicMediaAsset, getCreatorBySlug, listCreators } from "@/lib/directory-api";

describe("zeropotz-website SEO, routing, and API client", () => {
  const originalEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it("encodes creator and brand directory filters deterministically", () => {
    expect(buildCreatorDirectoryHref({})).toBe("/creators");
    expect(buildCreatorDirectoryHref({ page: 1 })).toBe("/creators");
    expect(
      buildCreatorDirectoryHref({
        q: "Aarohi",
        platform: "youtube",
        category: "food",
        language: "gu",
        location: "Ahmedabad",
        sort: "relevance",
        page: 2,
      })
    ).toBe("/creators?q=Aarohi&platform=youtube&category=food&language=gu&location=Ahmedabad&sort=relevance&page=2");

    expect(buildBrandDirectoryHref({})).toBe("/brands");
    expect(buildBrandDirectoryHref({ industry: "food-beverage", page: 3 })).toBe(
      "/brands?industry=food-beverage&page=3"
    );
  });

  it("applies noindex in preview and on filtered/sparse routes", () => {
    process.env.ENABLE_INDEXING = "false";
    expect(getDirectoryRobots({ hasFiltersOrSort: false })).toEqual({ index: false, follow: false });
    expect(getProfileRobots(true)).toEqual({ index: false, follow: false });

    process.env.ENABLE_INDEXING = "true";
    expect(getDirectoryRobots({ hasFiltersOrSort: false })).toEqual({ index: true, follow: true });
    expect(getDirectoryRobots({ hasFiltersOrSort: true })).toEqual({ index: false, follow: true });
    expect(getProfileRobots(true)).toEqual({ index: true, follow: true });
    expect(getProfileRobots(false)).toEqual({ index: false, follow: true });

    expect(hasCreatorFiltersOrSearch({ q: "food" })).toBe(true);
    expect(hasCreatorFiltersOrSearch({ page: 2 })).toBe(false);
    expect(hasBrandFiltersOrSearch({ industry: "food" })).toBe(true);
    expect(hasBrandFiltersOrSearch({ page: 2 })).toBe(false);
  });

  it("builds app handoff URLs without leaking secrets", () => {
    process.env.APP_ORIGIN = "https://app.zeropotz.com";
    expect(buildAppSignUpUrl("brand")).toBe("https://app.zeropotz.com/signup?type=brand");
    expect(buildAppClaimStartUrl("cp_7v3nzq8k6f2t4j1b")).toBe(
      "https://app.zeropotz.com/signup?claimTarget=cp_7v3nzq8k6f2t4j1b"
    );
    expect(buildAppListingHelpUrl("bp_k8d6xg2ws3m4q9hv")).toBe(
      "https://app.zeropotz.com/listing-help/request?target=bp_k8d6xg2ws3m4q9hv"
    );
  });

  it("builds ProfilePage JSON-LD only when indexEligible is true", () => {
    const eligible = buildCreatorJsonLd({
      publicId: "cp_1",
      slug: "aarohi-shah-1",
      displayName: "Aarohi Shah",
      summary: "Food creator",
      about: "Gujarati recipe videos",
      image: null,
      categories: [{ id: "food", label: "Food" }],
      languages: [{ id: "gu", label: "Gujarati" }],
      creatorLocation: { city: "Ahmedabad", region: "Gujarat", countryCode: "IN" },
      platforms: ["youtube"],
      metrics: [],
      ownership: { claimed: false, canRequestClaim: true },
      indexEligible: true,
      publicUpdatedAt: "2026-12-04T09:30:00.000Z",
    });
    expect(eligible["@type"]).toBe("ProfilePage");

    const sparse = buildCreatorJsonLd({
      publicId: "cp_2",
      slug: "dev-patel-2",
      displayName: "Dev Patel",
      summary: null,
      about: null,
      image: null,
      categories: [],
      languages: [],
      creatorLocation: null,
      platforms: ["instagram"],
      metrics: [],
      ownership: { claimed: false, canRequestClaim: true },
      indexEligible: false,
      publicUpdatedAt: "2026-12-04T09:30:00.000Z",
    });
    expect(sparse["@type"]).toBe("Person");
  });

  it("handles alias, withdrawn (410), and unavailable (503) responses fail-closed", async () => {
    process.env.APP_ORIGIN = "http://localhost:3000";
    process.env.DIRECTORY_API_TOKEN = "test-token";

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL) => {
        const url = String(input);
        if (url.includes("/by-slug/old-slug")) {
          return new Response(JSON.stringify({ alias: true, canonicalSlug: "new-slug" }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
        if (url.includes("/by-slug/gone-slug")) {
          return new Response(JSON.stringify({ error: { code: "WITHDRAWN" } }), { status: 410 });
        }
        if (url.includes("/media/img_revoked")) {
          return new Response(JSON.stringify({ error: { code: "ASSET_REVOKED" } }), { status: 410 });
        }
        return new Response("Unavailable", { status: 503, headers: { "Retry-After": "45" } });
      })
    );

    const aliasRes = await getCreatorBySlug("old-slug");
    expect(aliasRes).toEqual({ status: "alias", canonicalSlug: "new-slug" });

    const withdrawnRes = await getCreatorBySlug("gone-slug");
    expect(withdrawnRes).toEqual({ status: "withdrawn" });

    const outageRes = await listCreators({});
    expect(outageRes).toEqual({ status: "unavailable", retryAfter: "45" });

    const mediaRes = await fetchPublicMediaAsset("img_revoked");
    expect(mediaRes).toEqual({ status: "withdrawn" });
  });
});
