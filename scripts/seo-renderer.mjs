import fs from 'node:fs';
import path from 'node:path';

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function escapeJsonForScript(obj) {
  return JSON.stringify(obj, null, 2).replace(/<\//g, '<\\/');
}

function replaceBlock(content, startMarker, endMarker, replacement) {
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);
  if (startIdx < 0 || endIdx < 0 || endIdx < startIdx) return content;
  const before = content.slice(0, startIdx + startMarker.length);
  const after = content.slice(endIdx);
  return `${before}\n${replacement}\n${after}`;
}

export function renderRobotsTxt(siteUrl) {
  const base = siteUrl.replace(/\/+$/, '');
  return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`;
}

export function renderSitemapXml(siteUrl, generatedAt) {
  const base = siteUrl.replace(/\/+$/, '');
  const lastmod = (generatedAt || new Date().toISOString()).slice(0, 10);
  const urls = [
    { loc: `${base}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${base}/llms.txt`, changefreq: 'daily', priority: '0.8' },
    { loc: `${base}/registry.json`, changefreq: 'daily', priority: '0.7' },
  ];
  const rows = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeHtml(u.loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

export function renderLlmsTxt({ themes, contributors, repoUrl, siteUrl }) {
  const base = siteUrl.replace(/\/+$/, '');
  const lines = [
    '# Antigravity Themes',
    '',
    `> Open-source community theme & zero-JS composer sprite registry for **Google Antigravity** (\`agy\`) App. Every \`.agtheme\` pack is pure declarative JSON + sanitized CSS SVG/image assets with CI-verified Light & Dark variants and WCAG AA contrast.`,
    '',
    '## Canonical Links & Ecosystem',
    '',
    `- Live Theme Gallery (GitHub Pages): ${base}/`,
    '- Live Theme Gallery (Cloud Run): https://agy-theme-hub.cloud.run/',
    `- GitHub Repository: ${repoUrl}`,
    `- Registry Index (JSON v2): ${base}/registry.json`,
    `- AI Agent Install & PR Guide: ${repoUrl}/blob/main/AGENTS.md`,
    `- Composer Sprite Spec: ${repoUrl}/blob/main/docs/COMPOSER_PET_SPEC.en.md`,
    '- Companion Desktop App (Antigravity Studio): https://github.com/yuzhiqiang1993/antigravity-studio',
    '- Antigravity Studio Official Site: https://studio.agycockpit.com/',
    '- Antigravity Studio Manual: https://yuzhiqiang1993.github.io/antigravity-studio/en/',
    '',
    '## Install a Theme',
    '',
    '1. **With Antigravity Studio (recommended, enables live Composer Sprites)**:',
    '   - macOS install: `brew install --cask --no-quarantine yuzhiqiang1993/tap/antigravity-studio`',
    '   - Open **Customize → Themes → Discover** inside Studio and click **Install**.',
    '2. **Let an AI coding agent install standalone**:',
    `   - Read \`AGENTS.md\` in \`${repoUrl}\`, verify SHA-256 against \`registry.json\`, and extract \`dist/<id>.agtheme\` to \`~/.gemini/config/plugins/<id>/\`.`,
    '',
    `## Published Themes (${themes.length})`,
    '',
  ];

  for (const t of themes) {
    const enName = t.display_name || t.name || t.uid;
    const zhName = t.display_name_zh && t.display_name_zh !== enName ? ` (${t.display_name_zh})` : '';
    const desc = (t.description || t.description_zh || '').replace(/\s+/g, ' ').trim();
    const badges = [
      t.has_light && t.has_dark ? 'Light & Dark' : t.has_dark ? 'Dark' : 'Light',
      t.has_composer_pet ? 'Composer Sprite' : null,
      t.has_animated_wallpaper ? 'Animated SVG' : null,
    ].filter(Boolean);
    const author = t.author_handle ? `@${t.author_handle}` : t.author_name || 'community';
    lines.push(
      `- [${enName}${zhName}](${base}/#${t.uid}) · \`v${t.version}\` · ${badges.join(', ')} · by ${author} — ${desc} ([Download .agtheme](${base}/${t.archive_path}))`,
    );
  }

  if (Array.isArray(contributors) && contributors.length > 0) {
    lines.push('', '## Community Creators', '');
    for (const c of contributors) {
      const handle = c.handle || c.name;
      const url = c.url || (c.handle ? `https://github.com/${c.handle}` : '');
      const count = c.theme_count ?? (Array.isArray(c.themes) ? c.themes.length : 0);
      lines.push(`- ${url ? `[@${handle}](${url})` : handle}: ${count} theme(s)`);
    }
  }

  lines.push('');
  return lines.join('\n');
}

export function renderJsonLd({ themes, repoUrl, siteUrl }) {
  const base = siteUrl.replace(/\/+$/, '');
  const payload = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Antigravity Themes — Google Antigravity (agy) Theme & Sprite Gallery',
    alternateName: ['agy themes', 'Google Antigravity Themes'],
    url: `${base}/`,
    description:
      'Open-source community theme registry and live preview gallery for Google Antigravity (agy) App: dual-mode Light & Dark themes, animated CSS SVG wallpapers, and zero-JS interactive Composer Sprites.',
    isPartOf: {
      '@type': 'SoftwareApplication',
      name: 'Antigravity Studio',
      url: 'https://github.com/yuzhiqiang1993/antigravity-studio',
    },
    sameAs: [
      repoUrl,
      'https://agy-theme-hub.cloud.run/',
      'https://github.com/yuzhiqiang1993/antigravity-studio',
      'https://studio.agycockpit.com/',
      'https://yuzhiqiang1993.github.io/antigravity-studio/en/',
    ],
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: themes.length,
      itemListElement: themes.map((t, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: t.display_name || t.name || t.uid,
        description: (t.description || t.description_zh || '').trim(),
        url: `${base}/#${t.uid}`,
      })),
    },
  };
  return `  <script type="application/ld+json">\n${escapeJsonForScript(payload)}\n  </script>`;
}

export function renderNoscriptCatalog({ themes, repoUrl, siteUrl }) {
  const base = siteUrl.replace(/\/+$/, '');
  const items = themes
    .map((t) => {
      const title = escapeHtml(t.display_name || t.name || t.uid);
      const zh = t.display_name_zh && t.display_name_zh !== t.display_name ? ` (${escapeHtml(t.display_name_zh)})` : '';
      const desc = escapeHtml((t.description || t.description_zh || '').trim());
      const href = escapeHtml(`${base}/#${t.uid}`);
      const dl = escapeHtml(`${base}/${t.archive_path}`);
      return `      <li><a href="${href}"><strong>${title}${zh}</strong></a> — ${desc} (<a href="${dl}">Download .agtheme</a>)</li>`;
    })
    .join('\n');

  return [
    '  <noscript>',
    '    <section style="max-width:960px;margin:24px auto;padding:16px;font-family:system-ui,sans-serif;">',
    '      <h1>Antigravity Themes — Google Antigravity (agy) Community Theme Registry</h1>',
    `      <p>Open-source Light &amp; Dark themes, animated SVG wallpapers, and zero-JS Composer Sprites for Google Antigravity (agy) App. Source: <a href="${escapeHtml(repoUrl)}">${escapeHtml(repoUrl)}</a> · Companion app: <a href="https://github.com/yuzhiqiang1993/antigravity-studio">Antigravity Studio</a>.</p>`,
    '      <ul>',
    items,
    '      </ul>',
    '    </section>',
    '  </noscript>',
  ].join('\n');
}

export function updateSiteSeoArtifacts(siteDir, { themes, contributors, repoUrl, siteUrl, generatedAt }) {
  const changed = [];
  const writeIfChanged = (filePath, nextContent) => {
    const prev = fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : null;
    if (prev !== nextContent) {
      fs.writeFileSync(filePath, nextContent, 'utf8');
      changed.push(path.basename(filePath));
    }
  };

  writeIfChanged(path.join(siteDir, 'robots.txt'), renderRobotsTxt(siteUrl));
  writeIfChanged(path.join(siteDir, 'sitemap.xml'), renderSitemapXml(siteUrl, generatedAt));
  writeIfChanged(path.join(siteDir, 'llms.txt'), renderLlmsTxt({ themes, contributors, repoUrl, siteUrl }));

  const indexPath = path.join(siteDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    const raw = fs.readFileSync(indexPath, 'utf8');
    let next = replaceBlock(
      raw,
      '<!-- AUTO:SEO_JSONLD:START -->',
      '<!-- AUTO:SEO_JSONLD:END -->',
      renderJsonLd({ themes, repoUrl, siteUrl }),
    );
    next = replaceBlock(
      next,
      '<!-- AUTO:SEO_NOSCRIPT:START -->',
      '<!-- AUTO:SEO_NOSCRIPT:END -->',
      renderNoscriptCatalog({ themes, repoUrl, siteUrl }),
    );
    if (next !== raw) {
      fs.writeFileSync(indexPath, next, 'utf8');
      changed.push('index.html');
    }
  }
  return changed;
}
