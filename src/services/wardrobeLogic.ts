import type {
  DuplicateCandidate,
  Season,
  WardrobeCategory,
  WardrobeFilters,
  WardrobeItem,
  WardrobeStats
} from '../types';

export const categoryLabels: Record<WardrobeCategory, string> = {
  tops: '上装',
  bottoms: '下装',
  dresses: '连衣裙',
  outerwear: '外套',
  shoes: '鞋履',
  bags: '包袋',
  accessories: '配饰'
};

export const seasonLabels: Record<Season, string> = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
  all: '四季'
};

export function filterWardrobeItems(items: WardrobeItem[], filters: WardrobeFilters): WardrobeItem[] {
  const query = filters.query?.trim().toLowerCase();
  return items.filter((item) => {
    if (item.status === 'deleted') return false;
    if (filters.category && filters.category !== 'all' && item.category !== filters.category) return false;
    if (filters.season && filters.season !== 'all' && !item.seasons.includes(filters.season)) return false;
    if (filters.color && item.color !== filters.color) return false;
    if (filters.platform && filters.platform !== 'all' && item.platform !== filters.platform) return false;
    if (filters.tag && !item.tags.includes(filters.tag)) return false;
    if (!query) return true;

    const searchable = [
      item.name,
      item.brand,
      item.color,
      item.shopName,
      categoryLabels[item.category],
      ...item.tags
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return searchable.includes(query);
  });
}

export function groupItemsByCategory(items: WardrobeItem[]): Record<WardrobeCategory, WardrobeItem[]> {
  return items.reduce<Record<WardrobeCategory, WardrobeItem[]>>(
    (groups, item) => {
      groups[item.category].push(item);
      return groups;
    },
    {
      tops: [],
      bottoms: [],
      dresses: [],
      outerwear: [],
      shoes: [],
      bags: [],
      accessories: []
    }
  );
}

export function findDuplicateCandidates(
  newItem: Pick<WardrobeItem, 'name' | 'category' | 'color' | 'brand' | 'tags'>,
  existingItems: WardrobeItem[]
): DuplicateCandidate[] {
  const normalizedName = normalizeText(newItem.name);
  const normalizedBrand = normalizeText(newItem.brand ?? '');

  return existingItems
    .filter((item) => item.status !== 'deleted')
    .map((item) => {
      const reasons: string[] = [];
      if (item.category === newItem.category && item.color === newItem.color) {
        reasons.push('同品类同颜色');
      }
      if (normalizedBrand && normalizeText(item.brand ?? '') === normalizedBrand) {
        reasons.push('同品牌');
      }
      if (normalizedName && normalizeText(item.name).includes(normalizedName.slice(0, 4))) {
        reasons.push('名称相似');
      }
      const overlap = item.tags.filter((tag) => newItem.tags.includes(tag));
      if (overlap.length >= 2) {
        reasons.push(`标签相似：${overlap.slice(0, 2).join('、')}`);
      }
      return reasons.length ? { item, reason: reasons.join('，') } : undefined;
    })
    .filter((candidate): candidate is DuplicateCandidate => Boolean(candidate));
}

export function calculateWardrobeStats(items: WardrobeItem[]): WardrobeStats {
  const visibleItems = items.filter((item) => item.status !== 'deleted');
  const seasonalBreakdown = createSeasonCounter();
  const categoryBreakdown = createCategoryCounter();

  visibleItems.forEach((item) => {
    categoryBreakdown[item.category] += 1;
    item.seasons.forEach((season) => {
      seasonalBreakdown[season] += 1;
    });
  });

  return {
    totalItems: visibleItems.length,
    activeItems: visibleItems.filter((item) => item.status === 'active').length,
    seasonalBreakdown,
    categoryBreakdown
  };
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, '');
}

function createSeasonCounter(): Record<Season, number> {
  return { spring: 0, summer: 0, autumn: 0, winter: 0, all: 0 };
}

function createCategoryCounter(): Record<WardrobeCategory, number> {
  return {
    tops: 0,
    bottoms: 0,
    dresses: 0,
    outerwear: 0,
    shoes: 0,
    bags: 0,
    accessories: 0
  };
}
