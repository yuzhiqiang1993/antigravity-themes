#!/usr/bin/env node
/**
 * Zero-dependency theme pack scaffolding CLI for Antigravity Themes.
 *
 * Usage:
 *   node scripts/init-theme.mjs <github-handle> <theme-slug> [--pet] [--out-dir <path>]
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const REPO_ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');

function usage(exitCode = 1) {
  console.error(
    'Usage: node scripts/init-theme.mjs <github-handle> <theme-slug> [--pet] [--display-name "Name"] [--out-dir <dir>]',
  );
  process.exit(exitCode);
}

function parseArgs(argv) {
  const positionals = [];
  const opts = { pet: false, displayName: '', outDir: '' };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') usage(0);
    if (arg === '--pet') {
      opts.pet = true;
    } else if (arg === '--display-name' && argv[i + 1]) {
      opts.displayName = argv[++i];
    } else if (arg.startsWith('--display-name=')) {
      opts.displayName = arg.slice('--display-name='.length);
    } else if (arg === '--out-dir' && argv[i + 1]) {
      opts.outDir = argv[++i];
    } else if (arg.startsWith('--out-dir=')) {
      opts.outDir = arg.slice('--out-dir='.length);
    } else if (arg.startsWith('-')) {
      console.error(`Unknown flag: ${arg}`);
      usage(1);
    } else {
      positionals.push(arg);
    }
  }
  return { handle: positionals[0] || '', slug: positionals[1] || '', opts };
}

function titleCaseSlug(slug) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([lenBuf, body, crcBuf]);
}

// Generate a clean 256x128 (4x8, 32px cell) transparent placeholder sprite sheet
function buildPlaceholderSpritePng() {
  const width = 256;
  const height = 128;
  const cell = 32;
  const raw = Buffer.alloc((width * 4 + 1) * height);

  const setPx = (x, y, r, g, b, a) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const rowOff = y * (width * 4 + 1);
    const off = rowOff + 1 + x * 4;
    raw[off] = r;
    raw[off + 1] = g;
    raw[off + 2] = b;
    raw[off + 3] = a;
  };

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 8; col++) {
      const ox = col * cell;
      const oy = row * cell;
      const bob = row === 1 ? (col % 2 === 0 ? 0 : -2) : row === 2 ? (col % 2 === 0 ? -1 : 0) : 0;
      const color = row === 3 && col === 1 ? [239, 68, 68] : [56, 189, 248];
      for (let py = 10 + bob; py <= 26 + bob; py++) {
        for (let px = 8; px <= 23; px++) {
          const dx = px - 15.5;
          const dy = py - (18 + bob);
          if (dx * dx + dy * dy <= 64) {
            setPx(ox + px, oy + py, color[0], color[1], color[2], 255);
          }
        }
      }
      // Simple eyes
      setPx(ox + 12, oy + 17 + bob, 15, 23, 42, 255);
      setPx(ox + 18, oy + 17 + bob, 15, 23, 42, 255);
      // Thinking dots in Row 3 cols 2..7
      if (row === 3 && col >= 2) {
        const dots = Math.min(3, Math.floor((col - 2) / 2) + 1);
        for (let d = 0; d < dots; d++) {
          setPx(ox + 11 + d * 4, oy + 5, 125, 211, 252, 255);
          setPx(ox + 12 + d * 4, oy + 5, 125, 211, 252, 255);
        }
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function buildWallpaperSvg(mode) {
  const isDark = mode === 'dark';
  const bg = isDark ? '#0e1522' : '#f4f6f9';
  const g1 = isDark ? '#1d4ed8' : '#bfdbfe';
  const g2 = isDark ? '#0f766e' : '#ccfbf1';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
  <defs>
    <radialGradient id="glowL" cx="18%" cy="18%" r="48%">
      <stop offset="0%" stop-color="${g1}" stop-opacity="${isDark ? '0.32' : '0.52'}"/>
      <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowR" cx="84%" cy="24%" r="44%">
      <stop offset="0%" stop-color="${g2}" stop-opacity="${isDark ? '0.26' : '0.45'}"/>
      <stop offset="100%" stop-color="${bg}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1600" height="900" fill="${bg}"/>
  <rect width="1600" height="900" fill="url(#glowL)"/>
  <rect width="1600" height="900" fill="url(#glowR)"/>
</svg>
`;
}

function main() {
  const { handle: rawHandle, slug: rawSlug, opts } = parseArgs(process.argv.slice(2));
  const handle = rawHandle.trim().toLowerCase();
  const slug = rawSlug.trim().toLowerCase();

  if (!/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/.test(handle)) {
    console.error(`Invalid github-handle "${rawHandle}": expected lowercase alphanumeric/hyphen (1..39 chars).`);
    usage(1);
  }
  if (!/^[a-z0-9][a-z0-9-]{1,62}$/.test(slug)) {
    console.error(`Invalid theme-slug "${rawSlug}": expected lowercase kebab-case (2..63 chars).`);
    usage(1);
  }

  const displayName = (opts.displayName || titleCaseSlug(slug)).trim();
  const baseRoot = opts.outDir ? path.resolve(opts.outDir) : path.join(REPO_ROOT, 'themes');
  const targetDir = path.join(baseRoot, handle, slug);

  if (fs.existsSync(targetDir)) {
    console.error(`Target directory already exists: ${targetDir}`);
    process.exit(1);
  }

  fs.mkdirSync(path.join(targetDir, 'themes'), { recursive: true });
  fs.mkdirSync(path.join(targetDir, 'assets'), { recursive: true });

  const pluginJson = {
    name: slug,
    displayName,
    description: `${displayName} dual-mode theme with clean contrast and subtle atmospheric backdrops.`,
    version: '1.0.0',
    author: {
      name: handle,
      url: `https://github.com/${handle}`,
    },
    tags: opts.pet ? ['dual', 'light', 'dark', 'pet'] : ['dual', 'light', 'dark'],
    i18n: {
      en: {
        displayName,
        description: `${displayName} dual-mode theme with clean contrast and subtle atmospheric backdrops.`,
        labels: { light: displayName, dark: displayName },
      },
      'zh-CN': {
        displayName,
        description: `${displayName} 日夜双模式主题，保持清晰对比度与克制氛围背景。`,
        labels: { light: displayName, dark: displayName },
      },
    },
  };

  if (opts.pet) {
    pluginJson.composerPet = {
      version: 1,
      name: `${displayName} Buddy`,
      sprite: 'assets/pet.png',
      sheetLayout: 'single-4x8',
      rendering: 'pixelated',
      displaySize: 44,
      narrowSize: 36,
      facing: 'left',
      groundOffsetY: 9,
      effects: { ripple: true, bubbles: false, subagentSquad: true },
      captions: {
        en: {
          sleep: 'Standing by…',
          typing: 'What are we building?',
          thinking: 'Thinking…',
          replyTurbo: 'Full speed · {tps}',
        },
        'zh-CN': {
          sleep: '待命中…',
          typing: '今天写点什么？',
          thinking: '思考中…',
          replyTurbo: '全速输出 · {tps}',
        },
      },
    };
    fs.writeFileSync(path.join(targetDir, 'assets', 'pet.png'), buildPlaceholderSpritePng());
  }

  const lightTheme = {
    id: `${slug}-light`,
    label: displayName,
    mode: 'light',
    seeds: {
      background: '#f4f6f9',
      foreground: '#182230',
      primary: '#1d4ed8',
      primaryForeground: '#ffffff',
      codeForeground: '#1e40af',
      sidebar: '#eaeef4',
      card: '#ffffff',
      border: '#d6dde8',
      cardBorder: '#d6dde8',
      link: '#1d4ed8',
      success: '#15803d',
      warning: '#b45309',
      error: '#b91c1c',
    },
    syntax: {
      comment: '#5d6b7e',
      punctuation: '#475569',
      property: '#0f766e',
      deleted: '#b91c1c',
      inserted: '#15803d',
      tag: '#1d4ed8',
      constant: '#7c3aed',
      number: '#b45309',
      string: '#047857',
      attrName: '#0369a1',
      builtin: '#6d28d9',
      operator: '#334155',
      variable: '#182230',
      attrValue: '#047857',
      keyword: '#1d4ed8',
      function: '#0f766e',
      className: '#9333ea',
      regex: '#be123c',
    },
    wallpapers: {
      home: { src: 'assets/home-light.svg', rendering: 'auto', opacity: 0.9, opacityDefault: 0.9, opacityStrong: 0.5 },
    },
  };

  const darkTheme = {
    id: `${slug}-dark`,
    label: displayName,
    mode: 'dark',
    seeds: {
      background: '#0e1522',
      foreground: '#e6edf7',
      primary: '#60a5fa',
      primaryForeground: '#071527',
      codeForeground: '#93c5fd',
      sidebar: '#0a101b',
      card: '#151f30',
      border: '#25334a',
      cardBorder: '#25334a',
      link: '#60a5fa',
      success: '#4ade80',
      warning: '#fbbf24',
      error: '#f87171',
    },
    syntax: {
      comment: '#8b9cb5',
      punctuation: '#94a3b8',
      property: '#5eead4',
      deleted: '#f87171',
      inserted: '#4ade80',
      tag: '#60a5fa',
      constant: '#c4b5fd',
      number: '#fbbf24',
      string: '#6ee7b7',
      attrName: '#7dd3fc',
      builtin: '#c084fc',
      operator: '#cbd5e1',
      variable: '#e6edf7',
      attrValue: '#6ee7b7',
      keyword: '#60a5fa',
      function: '#5eead4',
      className: '#d8b4fe',
      regex: '#fda4af',
    },
    wallpapers: {
      home: { src: 'assets/home-dark.svg', rendering: 'auto', opacity: 0.9, opacityDefault: 0.9, opacityStrong: 0.5 },
    },
  };

  fs.writeFileSync(path.join(targetDir, 'plugin.json'), `${JSON.stringify(pluginJson, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(targetDir, 'themes', 'light.json'), `${JSON.stringify(lightTheme, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(targetDir, 'themes', 'dark.json'), `${JSON.stringify(darkTheme, null, 2)}\n`, 'utf8');
  fs.writeFileSync(path.join(targetDir, 'assets', 'home-light.svg'), buildWallpaperSvg('light'), 'utf8');
  fs.writeFileSync(path.join(targetDir, 'assets', 'home-dark.svg'), buildWallpaperSvg('dark'), 'utf8');

  const rel = path.relative(REPO_ROOT, targetDir) || targetDir;
  console.log(`Created theme scaffold at ${rel}`);
  console.log(`Next steps:`);
  console.log(`  1. Preview locally: node scripts/preview-local.mjs ${rel}`);
  console.log(`  2. Validate pack:   node scripts/build-registry.mjs --check`);
}

main();
