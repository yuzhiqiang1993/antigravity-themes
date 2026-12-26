import assert from 'node:assert/strict';
import { test } from 'node:test';
import { localizedEntries, normalizeCaptionLocales, normalizeLocaleTag } from './theme-locales.mjs';

test('打包与预览使用相同的主题语言键，保留法语和德语', () => {
  for (const [raw, expected] of [
    ['id-ID', 'id'], ['vi_VN.UTF-8', 'vi'], ['fr-FR', 'fr'], ['de', 'de'],
    ['pt', 'pt-BR'], ['zh-Hant-HK', 'zh-TW'], ['en-US', 'en'], ['tlh', ''],
  ]) {
    assert.equal(normalizeLocaleTag(raw), expected, raw);
  }
});

test('地区别名合并时保留独立壁纸，普通台词与阶段台词各自解析', () => {
  const text = localizedEntries(
    { 'vi-VN': { displayName: 'Mưa đêm', wallpapers: { dark: { home: 'home.svg' } } } },
    { vi: { description: 'Kyoto', wallpapers: { dark: { chat: 'chat.svg' } } } },
  );
  assert.equal(text.vi.displayName, 'Mưa đêm');
  assert.equal(text.vi.description, 'Kyoto');
  assert.deepEqual(text.vi.wallpapers.dark, { home: 'home.svg', chat: 'chat.svg' });
  const pet = {
    captions: { 'id-ID': { typing: 'Ceritakan saja' } },
    stages: [{ captions: { vi_VN: { sleep: 'Nghỉ một lát' } } }],
  };
  normalizeCaptionLocales(pet);
  assert.equal(pet.captions.id.typing, 'Ceritakan saja');
  assert.equal(pet.stages[0].captions.vi.sleep, 'Nghỉ một lát');
});
