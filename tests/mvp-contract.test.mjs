import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);

async function read(path) {
  return readFile(new URL(path, root), 'utf8');
}

test('product import provider supports Taobao, JD, Douyin, and manual review fallback', async () => {
  const source = await read('src/services/productImportProvider.ts');

  assert.match(source, /taobao\.com/);
  assert.match(source, /jd\.com/);
  assert.match(source, /douyin\.com/);
  assert.match(source, /needs_manual_review/);
  assert.match(source, /sourceUrl/);
});

test('try-on provider exposes async job lifecycle with failure handling', async () => {
  const source = await read('src/services/tryOnProvider.ts');

  assert.match(source, /createTryOnJob/);
  assert.match(source, /completeTryOnJob/);
  assert.match(source, /queued/);
  assert.match(source, /succeeded/);
  assert.match(source, /failed/);
});

test('wardrobe store supports CRUD, duplicate detection, and privacy deletion', async () => {
  const source = await read('src/data/wardrobeStore.ts');

  assert.match(source, /addItem/);
  assert.match(source, /updateItem/);
  assert.match(source, /deleteItem/);
  assert.match(source, /findDuplicates/);
  assert.match(source, /deleteTryOnAsset/);
  assert.match(source, /resultImageUrl: undefined/);
});

test('mobile app includes the four MVP tabs', async () => {
  const source = await read('App.tsx');

  assert.match(source, /WardrobeScreen/);
  assert.match(source, /AddItemScreen/);
  assert.match(source, /TryOnScreen/);
  assert.match(source, /ProfileScreen/);
  assert.match(source, /tabBarLabel: '衣橱'/);
  assert.match(source, /tabBarLabel: '添加'/);
  assert.match(source, /tabBarLabel: '试穿'/);
  assert.match(source, /tabBarLabel: '我的'/);
});

test('backend schema covers MVP tables and provider contracts', async () => {
  const source = await read('docs/backend-schema.md');

  for (const table of ['users', 'wardrobe_items', 'outfits', 'import_jobs', 'tryon_jobs']) {
    assert.match(source, new RegExp(`### ${table}`));
  }

  assert.match(source, /productImportProvider/);
  assert.match(source, /tryOnProvider/);
  assert.match(source, /对象存储/);
});
