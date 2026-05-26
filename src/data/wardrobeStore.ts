import { initialTryOnJobs, initialWardrobeItems } from './mockData';
import type {
  ProductImportResult,
  TryOnJob,
  WardrobeFilters,
  WardrobeItem
} from '../types';
import { filterWardrobeItems, findDuplicateCandidates } from '../services/wardrobeLogic';

type Listener = () => void;

interface WardrobeState {
  items: WardrobeItem[];
  tryOnJobs: TryOnJob[];
  lastImport?: ProductImportResult;
}

const state: WardrobeState = {
  items: [...initialWardrobeItems],
  tryOnJobs: [...initialTryOnJobs]
};

const listeners = new Set<Listener>();

export const wardrobeStore = {
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  getState(): WardrobeState {
    return state;
  },

  listItems(filters: WardrobeFilters = {}): WardrobeItem[] {
    return filterWardrobeItems(state.items, filters);
  },

  getItem(id: string): WardrobeItem | undefined {
    return state.items.find((item) => item.id === id && item.status !== 'deleted');
  },

  addItem(input: Omit<WardrobeItem, 'id' | 'createdAt' | 'updatedAt' | 'wearCount' | 'status'>): WardrobeItem {
    const timestamp = new Date().toISOString();
    const item: WardrobeItem = {
      ...input,
      id: `item-${Date.now()}`,
      wearCount: 0,
      status: 'active',
      createdAt: timestamp,
      updatedAt: timestamp
    };
    state.items = [item, ...state.items];
    notify();
    return item;
  },

  updateItem(id: string, patch: Partial<WardrobeItem>): WardrobeItem | undefined {
    let updated: WardrobeItem | undefined;
    state.items = state.items.map((item) => {
      if (item.id !== id) return item;
      updated = { ...item, ...patch, id, updatedAt: new Date().toISOString() };
      return updated;
    });
    notify();
    return updated;
  },

  deleteItem(id: string): void {
    this.updateItem(id, { status: 'deleted', imageUrl: '' });
  },

  findDuplicates(draft: Pick<WardrobeItem, 'name' | 'category' | 'color' | 'brand' | 'tags'>) {
    return findDuplicateCandidates(draft, state.items);
  },

  setLastImport(result: ProductImportResult): void {
    state.lastImport = result;
    notify();
  },

  addTryOnJob(job: TryOnJob): void {
    state.tryOnJobs = [job, ...state.tryOnJobs];
    notify();
  },

  updateTryOnJob(id: string, patch: Partial<TryOnJob>): TryOnJob | undefined {
    let updated: TryOnJob | undefined;
    state.tryOnJobs = state.tryOnJobs.map((job) => {
      if (job.id !== id) return job;
      updated = { ...job, ...patch, id, updatedAt: new Date().toISOString() };
      return updated;
    });
    notify();
    return updated;
  },

  deleteTryOnAsset(jobId: string): void {
    this.updateTryOnJob(jobId, {
      personImageUrl: '',
      resultImageUrl: undefined,
      status: 'failed',
      failureReason: '用户已删除试穿照片'
    });
  }
};

function notify(): void {
  listeners.forEach((listener) => listener());
}
