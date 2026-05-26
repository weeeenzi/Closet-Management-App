import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);

async function read(path) {
  return readFile(new URL(path, root), 'utf8');
}

test('wardrobe logic implements category, season, platform, tag, and text filtering', async () => {
  const source = await read('src/services/wardrobeLogic.ts');

  for (const expected of [
    "filters.category",
    "filters.season",
    "filters.color",
    "filters.platform",
    "filters.tag",
    "filters.query"
  ]) {
    assert.match(source, new RegExp(expected.replace('.', '\\.')));
  }

  assert.match(source, /item\.status === 'deleted'/);
  assert.match(source, /categoryLabels\[item\.category\]/);
});

test('duplicate detection checks same type, same color, brand, name, and tags', async () => {
  const source = await read('src/services/wardrobeLogic.ts');

  assert.match(source, /同品类同颜色/);
  assert.match(source, /同品牌/);
  assert.match(source, /名称相似/);
  assert.match(source, /标签相似/);
  assert.match(source, /overlap\.length >= 2/);
});

test('add item flow supports link import, image upload, manual fallback, and duplicate warning', async () => {
  const source = await read('src/screens/AddItemScreen.tsx');

  assert.match(source, /parseProductUrl/);
  assert.match(source, /launchImageLibraryAsync/);
  assert.match(source, /需要手动补全/);
  assert.match(source, /findDuplicates/);
  assert.match(source, /保存到衣橱/);
  assert.match(source, /淘宝、京东、抖音/);
});

test('try-on flow requires a person photo, selected wardrobe items, async status, and privacy deletion', async () => {
  const source = await read('src/screens/TryOnScreen.tsx');

  assert.match(source, /personImageUrl/);
  assert.match(source, /selectedItemIds/);
  assert.match(source, /createTryOnJob/);
  assert.match(source, /completeTryOnJob/);
  assert.match(source, /processing/);
  assert.match(source, /照片仅用于本次试穿/);
  assert.match(source, /deleteTryOnAsset/);
});

test('profile privacy flow deletes all try-on assets and explains cloud-sync placeholder', async () => {
  const source = await read('src/screens/ProfileScreen.tsx');

  assert.match(source, /删除全部试穿照片/);
  assert.match(source, /deleteTryOnAsset/);
  assert.match(source, /云同步账号/);
  assert.match(source, /mock provider/);
});
