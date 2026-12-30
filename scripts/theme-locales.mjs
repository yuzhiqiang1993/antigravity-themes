// 主题资源可以提供 Studio 界面语言以外的译文。顺序也用于两种预览器的语言选择器。
export const LOCALE_LABELS = {
  en: 'EN',
  'zh-CN': '简中',
  'zh-TW': '繁中',
  ja: '日本語',
  ko: '한국어',
  fr: 'FR',
  de: 'DE',
  es: 'ES',
  'pt-BR': 'PT',
  ru: 'RU',
  id: 'ID',
  vi: 'VI',
};

export function normalizeLocaleTag(raw) {
  const cleaned = String(raw || '').trim().replace(/[.@:].*$/, '').replaceAll('_', '-').toLowerCase();
  const [primary, ...subtags] = cleaned.split('-').filter(Boolean);
  if (primary === 'zh') {
    return subtags.some(t => ['tw', 'hk', 'mo', 'hant'].includes(t)) ? 'zh-TW' : 'zh-CN';
  }
  if (primary === 'pt') return 'pt-BR';
  return Object.hasOwn(LOCALE_LABELS, primary) ? primary : '';
}

export function mergeLocaleEntry(base, overlay) {
  const out = { ...(base || {}) };
  if (overlay?.displayName) out.displayName = overlay.displayName;
  if (overlay?.description) out.description = overlay.description;
  if (overlay?.labels && Object.keys(overlay.labels).length > 0) {
    out.labels = { ...(base?.labels || {}), ...overlay.labels };
  }
  if (overlay?.wallpapers && Object.keys(overlay.wallpapers).length > 0) {
    const mergedWps = {};
    for (const [k, slots] of Object.entries(base?.wallpapers || {})) {
      mergedWps[k] = { ...slots };
    }
    for (const [k, slots] of Object.entries(overlay.wallpapers)) {
      mergedWps[k] = { ...(mergedWps[k] || {}), ...slots };
    }
    out.wallpapers = mergedWps;
  }
  return out;
}

// 预览直接读源码。与打包端一样，将 id-ID、vi_VN 等地区标签映射到标准键。
export function localizedEntries(...sources) {
  const result = {};
  for (const source of sources) {
    for (const [raw, entry] of Object.entries(source || {})) {
      const tag = normalizeLocaleTag(raw);
      if (tag && entry && typeof entry === 'object') {
        result[tag] = mergeLocaleEntry(result[tag], entry);
      }
    }
  }
  return result;
}

export function normalizeCaptionLocales(pet) {
  if (!pet) return;
  for (const stage of [pet, ...(Array.isArray(pet.stages) ? pet.stages : [])]) {
    if (stage?.captions) {
      const captions = {};
      for (const [raw, lines] of Object.entries(stage.captions)) {
        const tag = normalizeLocaleTag(raw);
        if (tag) captions[tag] = { ...captions[tag], ...lines };
      }
      stage.captions = captions;
    }
    if (stage?.tapCaptions) {
      const tapCaptions = {};
      for (const [raw, list] of Object.entries(stage.tapCaptions)) {
        const tag = normalizeLocaleTag(raw);
        if (tag && Array.isArray(list)) tapCaptions[tag] = [...(tapCaptions[tag] || []), ...list];
      }
      stage.tapCaptions = tapCaptions;
    }
  }
}
