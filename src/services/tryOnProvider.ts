import type { TryOnJob } from '../types';

export interface TryOnProviderInput {
  ownerId: string;
  personImageUrl: string;
  itemIds: string[];
}

export interface TryOnProvider {
  createTryOnJob(input: TryOnProviderInput): Promise<TryOnJob>;
  completeTryOnJob(job: TryOnJob): Promise<TryOnJob>;
}

export const mockTryOnProvider: TryOnProvider = {
  async createTryOnJob(input: TryOnProviderInput): Promise<TryOnJob> {
    const timestamp = new Date().toISOString();
    return {
      id: `tryon-${Date.now()}`,
      ownerId: input.ownerId,
      personImageUrl: input.personImageUrl,
      itemIds: input.itemIds,
      status: 'queued',
      createdAt: timestamp,
      updatedAt: timestamp
    };
  },

  async completeTryOnJob(job: TryOnJob): Promise<TryOnJob> {
    await wait(650);
    if (!job.personImageUrl || job.itemIds.length === 0) {
      return {
        ...job,
        status: 'failed',
        failureReason: '需要上传真人全身照并选择至少一件衣物',
        updatedAt: new Date().toISOString()
      };
    }

    return {
      ...job,
      status: 'succeeded',
      resultImageUrl: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=900',
      updatedAt: new Date().toISOString()
    };
  }
};

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
