export type WardrobeCategory =
  | 'tops'
  | 'bottoms'
  | 'dresses'
  | 'outerwear'
  | 'shoes'
  | 'bags'
  | 'accessories';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter' | 'all';

export type Platform = 'taobao' | 'jd' | 'douyin' | 'manual' | 'unknown';

export type WardrobeStatus = 'active' | 'archived' | 'donated' | 'deleted';

export type TryOnStatus = 'queued' | 'processing' | 'succeeded' | 'failed';

export type ImportStatus = 'succeeded' | 'failed' | 'needs_manual_review';

export interface UserProfile {
  id: string;
  name: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface WardrobeItem {
  id: string;
  ownerId: string;
  name: string;
  category: WardrobeCategory;
  seasons: Season[];
  color: string;
  size?: string;
  brand?: string;
  platform: Platform;
  purchaseDate?: string;
  price?: number;
  imageUrl: string;
  productUrl?: string;
  shopName?: string;
  tags: string[];
  wearCount: number;
  status: WardrobeStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Outfit {
  id: string;
  ownerId: string;
  name: string;
  itemIds: string[];
  seasons: Season[];
  tags: string[];
  createdAt: string;
}

export interface ProductImportResult {
  status: ImportStatus;
  platform: Platform;
  sourceUrl: string;
  title?: string;
  imageUrl?: string;
  price?: number;
  shopName?: string;
  reason?: string;
}

export interface TryOnJob {
  id: string;
  ownerId: string;
  personImageUrl: string;
  itemIds: string[];
  status: TryOnStatus;
  resultImageUrl?: string;
  failureReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WardrobeFilters {
  query?: string;
  category?: WardrobeCategory | 'all';
  season?: Season | 'all';
  color?: string;
  platform?: Platform | 'all';
  tag?: string;
}

export interface DuplicateCandidate {
  item: WardrobeItem;
  reason: string;
}

export interface WardrobeStats {
  totalItems: number;
  activeItems: number;
  seasonalBreakdown: Record<Season, number>;
  categoryBreakdown: Record<WardrobeCategory, number>;
}
