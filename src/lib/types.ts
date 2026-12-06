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

export interface PublicDirectoryPlatformStat {
  accountKey?: string;
  platform: string;
  username?: string | null;
  profileUrl?: string | null;
  followersCount: number;
  followingCount?: number | null;
  mediaCount?: number | null;
  channelViews?: number | null;
  pageLikes?: number | null;
  engagementRate?: number | null;
  isVerified?: boolean;
  lastRefreshedAt?: string | null;
}

export interface PublicDirectoryFollowerPoint {
  accountKey?: string;
  platform: string;
  followersCount: number;
  recordedAt: string;
}

export interface PublicDirectoryStartingRates {
  currency: string;
  startingBudget?: number | null;
  reelPrice?: number | null;
  storyPrice?: number | null;
  postPrice?: number | null;
  ytIntegrationPrice?: number | null;
  ytDedicatedPrice?: number | null;
  fbPostPrice?: number | null;
  fbReelPrice?: number | null;
}

export interface PublicDirectoryPortfolioItem {
  id: string;
  brandName: string;
  brandSlug?: string | null;
  campaignTitle?: string | null;
  contentUrl?: string | null;
  collaboratedAt?: string | null;
}

export interface PublicDirectoryCampaignSummary {
  totalCampaigns: number;
  completedCampaigns: number;
  activeCampaigns: number;
  recentBrands: string[];
}

export interface PublicDirectoryFaqLink {
  label: string;
  href: string;
}

export interface PublicDirectoryFaqItem {
  id: string;
  question: string;
  answer: string;
  links?: PublicDirectoryFaqLink[];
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
  startingBudget?: number | null;
  socialLinks?: PublicDirectorySocialLink[];
  verificationBadge?: PublicDirectoryVerificationBadge | null;
  publicUpdatedAt: string;
}

export interface PublicCreatorDetail extends PublicCreatorListItem {
  about: string | null;
  originalBio?: string | null;
  metrics: PublicDirectoryMetric[];
  platformStats?: PublicDirectoryPlatformStat[];
  followerHistory?: PublicDirectoryFollowerPoint[];
  startingRates?: PublicDirectoryStartingRates | null;
  portfolio?: PublicDirectoryPortfolioItem[];
  campaignSummary?: PublicDirectoryCampaignSummary | null;
  faqs?: PublicDirectoryFaqItem[];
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
  faqs?: PublicDirectoryFaqItem[];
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
