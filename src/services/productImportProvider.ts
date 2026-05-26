import type { Platform, ProductImportResult } from '../types';

export interface ProductImportProvider {
  parseProductUrl(url: string): Promise<ProductImportResult>;
}

export const mockProductImportProvider: ProductImportProvider = {
  async parseProductUrl(url: string): Promise<ProductImportResult> {
    const platform = detectPlatform(url);
    await wait(350);

    if (platform === 'unknown') {
      return {
        status: 'needs_manual_review',
        platform,
        sourceUrl: url,
        reason: '暂未识别该平台，请保留链接并手动补全衣物信息'
      };
    }

    if (/private|login|blocked/i.test(url)) {
      return {
        status: 'needs_manual_review',
        platform,
        sourceUrl: url,
        reason: '该链接需要登录或受平台限制，已保留原链接'
      };
    }

    const platformName = platform === 'taobao' ? '淘宝' : platform === 'jd' ? '京东' : '抖音';
    return {
      status: 'succeeded',
      platform,
      sourceUrl: url,
      title: `${platformName}导入的衣物`,
      imageUrl: imageByPlatform(platform),
      price: platform === 'douyin' ? undefined : 199,
      shopName: `${platformName}示例店铺`
    };
  }
};

export function detectPlatform(url: string): Platform {
  const value = url.toLowerCase();
  if (value.includes('taobao.com') || value.includes('tmall.com') || value.includes('tb.cn')) return 'taobao';
  if (value.includes('jd.com') || value.includes('3.cn')) return 'jd';
  if (value.includes('douyin.com') || value.includes('iesdouyin.com')) return 'douyin';
  return 'unknown';
}

function imageByPlatform(platform: Platform): string {
  if (platform === 'jd') return 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=900';
  if (platform === 'douyin') return 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900';
  return 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900';
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
