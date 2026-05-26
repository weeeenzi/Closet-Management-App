import type { TryOnJob, UserProfile, WardrobeItem } from '../types';

const now = new Date().toISOString();

export const currentUser: UserProfile = {
  id: 'user-local-001',
  name: '我的衣橱',
  createdAt: now
};

export const initialWardrobeItems: WardrobeItem[] = [
  {
    id: 'item-001',
    ownerId: currentUser.id,
    name: '米白色针织开衫',
    category: 'outerwear',
    seasons: ['spring', 'autumn'],
    color: '米白',
    size: 'M',
    brand: 'Sample Studio',
    platform: 'taobao',
    purchaseDate: '2026-03-12',
    price: 229,
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900',
    productUrl: 'https://item.taobao.com/item.htm?id=demo',
    shopName: '示例淘宝店',
    tags: ['通勤', '温柔', '叠穿'],
    wearCount: 4,
    status: 'active',
    createdAt: now,
    updatedAt: now
  },
  {
    id: 'item-002',
    ownerId: currentUser.id,
    name: '高腰直筒牛仔裤',
    category: 'bottoms',
    seasons: ['spring', 'autumn', 'winter'],
    color: '牛仔蓝',
    size: '27',
    brand: 'Daily Denim',
    platform: 'jd',
    purchaseDate: '2026-01-20',
    price: 189,
    imageUrl: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900',
    productUrl: 'https://item.jd.com/demo.html',
    shopName: '京东示例旗舰店',
    tags: ['百搭', '通勤', '显腿直'],
    wearCount: 8,
    status: 'active',
    createdAt: now,
    updatedAt: now
  },
  {
    id: 'item-003',
    ownerId: currentUser.id,
    name: '黑色乐福鞋',
    category: 'shoes',
    seasons: ['spring', 'autumn', 'winter'],
    color: '黑色',
    size: '38',
    brand: 'Urban Walk',
    platform: 'douyin',
    purchaseDate: '2026-04-02',
    price: 299,
    imageUrl: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900',
    productUrl: 'https://v.douyin.com/demo',
    shopName: '抖音示例小店',
    tags: ['通勤', '复古', '舒适'],
    wearCount: 2,
    status: 'active',
    createdAt: now,
    updatedAt: now
  }
];

export const initialTryOnJobs: TryOnJob[] = [
  {
    id: 'tryon-001',
    ownerId: currentUser.id,
    personImageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900',
    itemIds: ['item-001', 'item-002'],
    status: 'succeeded',
    resultImageUrl: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900',
    createdAt: now,
    updatedAt: now
  }
];
