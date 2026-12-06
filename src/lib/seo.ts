import { getPublicSiteUrl, isIndexingEnabled } from "@/lib/env";
import type {
  DirectoryListSort,
  PublicBrandDetail,
  PublicCreatorDetail,
  PublicCreatorLocation,
  PublicDirectoryFaqItem,
} from "@/lib/types";

export interface CreatorDirectoryFilters {
  q?: string;
  platform?: string;
  category?: string;
  language?: string;
  location?: string;
  sort?: DirectoryListSort;
  page?: number;
}

export interface BrandDirectoryFilters {
  q?: string;
  industry?: string;
  sort?: DirectoryListSort;
  page?: number;
}

export function buildCreatorDirectoryHref(filters: CreatorDirectoryFilters): string {
  const params = new URLSearchParams();
  if (filters.q?.trim()) params.set("q", filters.q.trim());
  if (filters.platform?.trim()) params.set("platform", filters.platform.trim());
  if (filters.category?.trim()) params.set("category", filters.category.trim());
  if (filters.language?.trim()) params.set("language", filters.language.trim());
  if (filters.location?.trim()) params.set("location", filters.location.trim());
  if (filters.sort && filters.sort !== "az") params.set("sort", filters.sort);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));

  const qs = params.toString();
  return qs ? `/creators?${qs}` : "/creators";
}

export function buildBrandDirectoryHref(filters: BrandDirectoryFilters): string {
  const params = new URLSearchParams();
  if (filters.q?.trim()) params.set("q", filters.q.trim());
  if (filters.industry?.trim()) params.set("industry", filters.industry.trim());
  if (filters.sort && filters.sort !== "az") params.set("sort", filters.sort);
  if (filters.page && filters.page > 1) params.set("page", String(filters.page));

  const qs = params.toString();
  return qs ? `/brands?${qs}` : "/brands";
}

export function hasCreatorFiltersOrSearch(filters: CreatorDirectoryFilters): boolean {
  return Boolean(
    filters.q?.trim() ||
      filters.platform?.trim() ||
      filters.category?.trim() ||
      filters.language?.trim() ||
      filters.location?.trim() ||
      (filters.sort && filters.sort !== "az")
  );
}

export function hasBrandFiltersOrSearch(filters: BrandDirectoryFilters): boolean {
  return Boolean(
    filters.q?.trim() ||
      filters.industry?.trim() ||
      (filters.sort && filters.sort !== "az")
  );
}

export function getDirectoryRobots(options: {
  hasFiltersOrSort: boolean;
}): { index: boolean; follow: boolean } {
  if (!isIndexingEnabled()) {
    return { index: false, follow: false };
  }
  if (options.hasFiltersOrSort) {
    return { index: false, follow: true };
  }
  return { index: true, follow: true };
}

export function getProfileRobots(indexEligible: boolean): { index: boolean; follow: boolean } {
  if (!isIndexingEnabled()) {
    return { index: false, follow: false };
  }
  return { index: indexEligible, follow: true };
}

export function getStaticPageRobots(indexable = true): { index: boolean; follow: boolean } {
  if (!isIndexingEnabled()) {
    return { index: false, follow: false };
  }
  return { index: indexable, follow: true };
}

export function buildCanonicalUrl(path: string): string {
  const base = getPublicSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalizedPath}`;
}

const COUNTRY_NAMES: Record<string, string> = {
  IN: "India",
  US: "United States",
  GB: "United Kingdom",
  AE: "United Arab Emirates",
  SG: "Singapore",
  CA: "Canada",
  AU: "Australia",
};

export function formatLocationLabel(loc: PublicCreatorLocation | null): string | null {
  if (!loc) return null;
  const parts = [loc.city, loc.region].filter(Boolean);
  if (parts.length > 0) return parts.join(", ");
  if (!loc.countryCode) return null;
  const code = loc.countryCode.trim().toUpperCase();
  return COUNTRY_NAMES[code] ?? code;
}

export function formatPlatformLabel(platform: string): string {
  const lower = platform.toLowerCase();
  if (lower === "youtube") return "YouTube";
  if (lower === "instagram") return "Instagram";
  if (lower === "facebook") return "Facebook";
  return platform.charAt(0).toUpperCase() + platform.slice(1);
}

export function formatMetricCount(value: string): string {
  const num = Number(value);
  if (!Number.isFinite(num)) return value;
  return new Intl.NumberFormat("en-IN").format(num);
}

export function buildOrganizationJsonLd() {
  const siteUrl = getPublicSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "zeropotz",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description:
      "zeropotz is an influencer marketing agency for brands—uniting campaign strategy, creative production, and managed creator execution.",
  };
}

export function buildWebSiteJsonLd() {
  const siteUrl = getPublicSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "zeropotz",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/creators?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildCreatorJsonLd(creator: PublicCreatorDetail) {
  const url = buildCanonicalUrl(`/creators/${creator.slug}`);
  const locationLabel = formatLocationLabel(creator.creatorLocation);

  const person: Record<string, unknown> = {
    "@type": "Person",
    name: creator.displayName,
    url,
  };
  if (creator.about || creator.summary) {
    person.description = creator.about || creator.summary;
  }
  if (locationLabel) {
    person.homeLocation = {
      "@type": "Place",
      name: locationLabel,
    };
  }
  if (creator.languages.length > 0) {
    person.knowsLanguage = creator.languages.map((l) => l.label);
  }
  const sameAs = (creator.socialLinks ?? [])
    .map((l) => l.profileUrl)
    .filter((u): u is string => Boolean(u));
  if (sameAs.length > 0) {
    person.sameAs = sameAs;
  }

  if (creator.indexEligible) {
    return {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      dateModified: creator.publicUpdatedAt,
      mainEntity: person,
    };
  }

  return {
    "@context": "https://schema.org",
    ...person,
  };
}

export function buildBrandJsonLd(brand: PublicBrandDetail) {
  const url = buildCanonicalUrl(`/brands/${brand.slug}`);
  const org: Record<string, unknown> = {
    "@type": "Organization",
    name: brand.displayName,
    url,
  };
  if (brand.about || brand.summary) {
    org.description = brand.about || brand.summary;
  }
  if (brand.industry) {
    org.industry = brand.industry.label;
  }
  if (brand.operatingRegion) {
    org.areaServed = brand.operatingRegion;
  }
  const sameAs = [
    ...(brand.website ? [brand.website] : []),
    ...(brand.socialLinks ?? []).map((l) => l.profileUrl).filter(Boolean),
  ];
  if (sameAs.length > 0) {
    org.sameAs = sameAs;
  }

  if (brand.indexEligible) {
    return {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      dateModified: brand.publicUpdatedAt,
      mainEntity: org,
    };
  }

  return {
    "@context": "https://schema.org",
    ...org,
  };
}

export function buildFaqPageJsonLd(
  canonicalPath: string,
  faqs: PublicDirectoryFaqItem[] | undefined | null
) {
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${buildCanonicalUrl(canonicalPath)}#faqs`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function safeJsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
