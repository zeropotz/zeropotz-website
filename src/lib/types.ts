export interface PublicDirectoryTaxonomyItem {
  id: string;
  label: string;
}

export interface PublicDirectoryMetric {
  platform: string;
  type: "followers" | "subscribers";
  value: string;
  observedAt: string;
  sourceLabel: string;
}

export interface PublicDirectoryImage {
  assetId: string;
  width: number | null;
  height: number | null;
}

export interface PublicDirectoryOwnership {
  claimed: boolean;
  canRequestClaim: boolean;
}

export interface PublicDirectoryVerificationBadge {
  level: 0 | 1 | 2 | 3;
  label: string | null;
  fill: string | null;
}

export interface PublicDirectorySocialLink {
  platform: string;
  username?: string | null;
  profileUrl: string;
  followersCount?: number | null;
  engagementRate?: number | null;
}

export interface PublicCreatorLocation {
  city: string | null;
  region: string | null;
  countryCode: string | null;
}

export interface PublicCreatorListItem {
  publicId: string;
  slug: string;
  displayName: string;
  summary: string | null;
  image: PublicDirectoryImage | null;
  categories: PublicDirectoryTaxonomyItem[];
  languages: PublicDirectoryTaxonomyItem[];
  creatorLocation: PublicCreatorLocation | null;
  platforms: string[];
  primaryHandle?: string | null;
  creatorType?: string | null;
  followersCount?: number | null;
  engagementRate?: number | null;
  socialLinks?: PublicDirectorySocialLink[];
  verificationBadge?: PublicDirectoryVerificationBadge | null;
  publicUpdatedAt: string;
}

export interface PublicCreatorDetail extends PublicCreatorListItem {
  about: string | null;
  metrics: PublicDirectoryMetric[];
  ownership: PublicDirectoryOwnership;
  indexEligible: boolean;
}

export interface PublicBrandListItem {
  publicId: string;
  slug: string;
  displayName: string;
  summary: string | null;
  industry: PublicDirectoryTaxonomyItem | null;
  operatingRegion: string | null;
  website?: string | null;
  primaryHandle?: string | null;
  socialLinks?: PublicDirectorySocialLink[];
  image: PublicDirectoryImage | null;
  verificationBadge?: PublicDirectoryVerificationBadge | null;
  publicUpdatedAt: string;
}

export interface PublicBrandDetail extends PublicBrandListItem {
  about: string | null;
  ownership: PublicDirectoryOwnership;
  indexEligible: boolean;
}

export interface DirectoryPagination {
  page: number;
  limit: number;
  hasNext: boolean;
}

export interface CreatorFacets {
  entity: "creator";
  platforms: string[];
  categories: PublicDirectoryTaxonomyItem[];
  languages: PublicDirectoryTaxonomyItem[];
  locations: PublicCreatorLocation[];
}

export interface BrandFacets {
  entity: "brand";
  industries: PublicDirectoryTaxonomyItem[];
}

export interface SitemapInventoryResponse {
  items: Array<{ slug: string; lastmod: string }>;
  nextCursor: string | null;
}

export type DirectoryListSort = "az" | "relevance";
