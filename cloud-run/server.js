import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const LOCAL_SITE_INDEX = path.join(REPO_ROOT, 'site', 'index.html');
const CLOUD_BRIDGE_FILE = path.join(__dirname, 'cloud-bridge.js');

const PORT = Number(process.env.PORT || 8080);
const SERVICE_NAME = process.env.K_SERVICE || 'antigravity-themes';
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || process.env.GCP_PROJECT || 'persuasive-engine-0m2sj';
const FIRESTORE_DATABASE_ID = process.env.FIRESTORE_DATABASE_ID || 'antigravity-themes-db';
const UPSTREAM_BASE = (process.env.UPSTREAM_BASE || 'https://yuzhiqiang1993.github.io/antigravity-themes').replace(/\/+$/, '');
const ALLOWED_API_ORIGINS = new Set(
  (
    process.env.ALLOWED_API_ORIGINS ||
    [
      'https://yuzhiqiang1993.github.io',
      'https://agy-theme-hub.cloud.run',
      'https://antigravity-themes-stdfh2woda-wl.a.run.app',
      'https://antigravity-themes-165118765618.us-west2.run.app',
      'http://localhost:8080',
      'http://127.0.0.1:8080',
      'http://localhost:4173',
    ].join(',')
  )
    .split(',')
    .map((s) => s.trim().replace(/\/+$/, ''))
    .filter(Boolean),
);

const CACHE_TTL_MS = Math.max(10_000, Number(process.env.CACHE_TTL_MS || 5 * 60 * 1000));
const UPVOTE_COUNTS_TTL_MS = Math.max(5_000, Number(process.env.UPVOTE_COUNTS_TTL_MS || 20 * 1000));
const WRITE_RATE_WINDOW_MS = 60 * 1000;
const WRITE_RATE_MAX = 30;
const MAX_CACHE_ENTRIES = 256;
const MAX_CACHE_BYTES = 64 * 1024 * 1024; // 64 MiB hard cap for 512 MiB Cloud Run instances
const MAX_SINGLE_CACHE_BYTES = 8 * 1024 * 1024; // 8 MiB per cached asset
const UPSTREAM_TIMEOUT_MS = 12_000;

// Public Firebase Web App client config (contains zero private keys or service account credentials).
const FIREBASE_WEB_CONFIG = {
  apiKey: process.env.FIREBASE_API_KEY || 'AIzaSyCzERNKTNq7LIOJSz7Fyw6odQLMp1qT3G4',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'persuasive-engine-0m2sj.firebaseapp.com',
  projectId: process.env.FIREBASE_PROJECT_ID || PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'persuasive-engine-0m2sj.firebasestorage.app',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '165118765618',
  appId: process.env.FIREBASE_APP_ID || '1:165118765618:web:edec269aa9944c54352a2b',
  firestoreDatabaseId: FIRESTORE_DATABASE_ID,
};

// Initialize Firebase Admin SDK using Application Default Credentials (Cloud Run runtime identity).
const adminApp = getApps().length ? getApps()[0] : initializeApp({ projectId: PROJECT_ID });
const adminAuth = getAuth(adminApp);
const db = getFirestore(adminApp, FIRESTORE_DATABASE_ID);

class BoundedTtlCache {
  constructor({ ttlMs, maxEntries, maxBytes, maxSingleBytes }) {
    this.ttlMs = ttlMs;
    this.maxEntries = maxEntries;
    this.maxBytes = maxBytes;
    this.maxSingleBytes = maxSingleBytes;
    this.store = new Map();
    this.totalBytes = 0;
  }

  _deleteKey(key) {
    const existing = this.store.get(key);
    if (!existing) return;
    this.totalBytes -= existing.size;
    this.store.delete(key);
  }

  _pruneExpired(now = Date.now()) {
    for (const [key, entry] of this.store) {
      if (now >= entry.expiresAt) {
        this._deleteKey(key);
      }
    }
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() >= entry.expiresAt) {
      return null;
    }
    // Refresh LRU position
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.value;
  }

  getStale(key) {
    const entry = this.store.get(key);
    return entry ? entry.value : null;
  }

  set(key, value) {
    const size = Buffer.isBuffer(value?.body) ? value.body.length : Buffer.byteLength(String(value?.body || ''));
    if (size > this.maxSingleBytes) return;

    this._deleteKey(key);
    this._pruneExpired();

    while (this.store.size >= this.maxEntries || this.totalBytes + size > this.maxBytes) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey === undefined) break;
      this._deleteKey(oldestKey);
    }

    if (this.totalBytes + size > this.maxBytes) return;

    this.store.set(key, {
      value,
      size,
      expiresAt: Date.now() + this.ttlMs,
    });
    this.totalBytes += size;
  }

  get size() {
    this._pruneExpired();
    return this.store.size;
  }
}

const cache = new BoundedTtlCache({
  ttlMs: CACHE_TTL_MS,
  maxEntries: MAX_CACHE_ENTRIES,
  maxBytes: MAX_CACHE_BYTES,
  maxSingleBytes: MAX_SINGLE_CACHE_BYTES,
});

const MIME_TYPES = {
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.agtheme': 'application/octet-stream',
};

function inferContentType(relPath, fallback = 'application/octet-stream') {
  const ext = path.extname(relPath).toLowerCase();
  return MIME_TYPES[ext] || fallback;
}

function sanitizeRelativeSubpath(raw) {
  if (typeof raw !== 'string' || !raw) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return null;
  }
  if (decoded.includes('\0') || decoded.includes('\\')) return null;

  const trimmed = decoded.replace(/^\/+/, '');
  if (!trimmed) return null;

  const segments = trimmed.split('/');
  for (const seg of segments) {
    if (!seg || seg === '.' || seg === '..' || /[\r\n]/.test(seg)) {
      return null;
    }
  }
  return segments.join('/');
}

async function readLocalRepoFile(localRelPath) {
  const resolved = path.resolve(REPO_ROOT, localRelPath);
  if (resolved !== REPO_ROOT && !resolved.startsWith(`${REPO_ROOT}${path.sep}`)) {
    return null;
  }
  try {
    const stat = await fs.stat(resolved);
    if (!stat.isFile()) return null;
    return await fs.readFile(resolved);
  } catch {
    return null;
  }
}

async function fetchAssetWithFallback(cacheKey, upstreamRelPath, localRelPath) {
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const upstreamUrl = `${UPSTREAM_BASE}/${upstreamRelPath.replace(/^\/+/, '')}`;
  try {
    const res = await fetch(upstreamUrl, {
      headers: { 'User-Agent': 'antigravity-themes-cloud-run/1.0' },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    if (res.ok) {
      const body = Buffer.from(await res.arrayBuffer());
      const contentType = inferContentType(upstreamRelPath, res.headers.get('content-type') || 'application/octet-stream');
      const entry = { body, contentType, source: 'upstream' };
      cache.set(cacheKey, entry);
      return entry;
    }
  } catch {
    // Fall through to local repo fallback
  }

  if (localRelPath) {
    const localBody = await readLocalRepoFile(localRelPath);
    if (localBody) {
      const contentType = inferContentType(localRelPath);
      const entry = { body: localBody, contentType, source: 'local' };
      cache.set(cacheKey, entry);
      return entry;
    }
  }

  const stale = cache.getStale(cacheKey);
  if (stale) {
    return { ...stale, source: 'stale' };
  }

  return null;
}

let lastKnownGoodSiteHtml = null;

async function readLocalSiteHtml() {
  for (const candidate of [LOCAL_SITE_INDEX, path.join(__dirname, 'site', 'index.html')]) {
    try {
      const stat = await fs.stat(candidate);
      if (stat.isFile()) {
        return await fs.readFile(candidate, 'utf8');
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

async function loadSiteHtml() {
  if (process.env.PREFER_LOCAL_HTML === '1') {
    const localHtml = await readLocalSiteHtml();
    if (localHtml) return { html: localHtml, source: 'fallback' };
  }

  const cacheKey = 'site:index.html';
  const cached = cache.get(cacheKey);
  if (cached) {
    return {
      html: cached.body.toString('utf8'),
      source: cached.source === 'upstream' ? 'upstream' : 'fallback',
    };
  }

  const upstreamUrl = `${UPSTREAM_BASE}/index.html`;
  try {
    const res = await fetch(upstreamUrl, {
      headers: { 'User-Agent': 'antigravity-themes-cloud-run/1.0' },
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    if (res.ok) {
      const body = Buffer.from(await res.arrayBuffer());
      const html = body.toString('utf8');
      if (html.trim().length > 0) {
        lastKnownGoodSiteHtml = html;
        cache.set(cacheKey, {
          body,
          contentType: 'text/html; charset=utf-8',
          source: 'upstream',
        });
        return { html, source: 'upstream' };
      }
    }
  } catch {
    // Fall through to bundled/local site/index.html or stale cached HTML fallback
  }

  const localHtml = await readLocalSiteHtml();
  if (localHtml) {
    cache.set(cacheKey, {
      body: Buffer.from(localHtml, 'utf8'),
      contentType: 'text/html; charset=utf-8',
      source: 'fallback',
    });
    return { html: localHtml, source: 'fallback' };
  }

  const stale = cache.getStale(cacheKey);
  if (stale?.body) {
    return { html: stale.body.toString('utf8'), source: 'stale' };
  }

  if (lastKnownGoodSiteHtml) {
    return { html: lastKnownGoodSiteHtml, source: 'stale' };
  }

  return null;
}

const RASTER_IMAGE_RE = /\.(?:png|jpe?g|webp)$/i;

function isRasterImagePath(relPath) {
  return RASTER_IMAGE_RE.test(String(relPath || '').trim());
}

async function loadRegistryJson() {
  const asset = await fetchAssetWithFallback('registry.json', 'registry.json', 'registry.json');
  if (!asset) return null;
  try {
    return JSON.parse(asset.body.toString('utf8'));
  } catch {
    return null;
  }
}

function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const DEFAULT_PUBLIC_ORIGIN = 'https://agy-theme-hub.cloud.run';
const EXTRA_ALLOWED_HOSTS = String(process.env.ALLOWED_PUBLIC_HOSTS || '')
  .split(',')
  .map((h) => h.trim().toLowerCase())
  .filter(Boolean);

function isAllowedPublicHost(host) {
  if (!host || /[\s/\\@?#]/.test(host)) return false;
  const lower = host.toLowerCase();
  const bare = lower.replace(/:\d+$/, '');
  if (
    bare === 'agy-theme-hub.cloud.run' ||
    bare === 'yuzhiqiang1993.github.io' ||
    bare === 'localhost' ||
    bare === '127.0.0.1' ||
    EXTRA_ALLOWED_HOSTS.includes(bare) ||
    EXTRA_ALLOWED_HOSTS.includes(lower)
  ) {
    return true;
  }
  return /^[a-z0-9-]+\.[a-z0-9-]+\.a\.run\.app$/.test(bare) || /^antigravity-themes-[a-z0-9-]+\.a\.run\.app$/.test(bare);
}

function getRequestOrigin(req) {
  const protoHeader = req.headers['x-forwarded-proto'];
  const rawProto = (Array.isArray(protoHeader) ? protoHeader[0] : protoHeader || req.protocol || 'https')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const proto = rawProto === 'http' || rawProto === 'https' ? rawProto : 'https';
  const hostHeader = req.headers['x-forwarded-host'] || req.get('host') || '';
  const host = (Array.isArray(hostHeader) ? hostHeader[0] : hostHeader).split(',')[0].trim();
  if (!isAllowedPublicHost(host)) {
    return DEFAULT_PUBLIC_ORIGIN;
  }
  const safeProto = host.startsWith('localhost') || host.startsWith('127.0.0.1') ? proto : 'https';
  return `${safeProto}://${host}`;
}

function findThemeInRegistry(registry, queryValue) {
  if (!registry || !Array.isArray(registry.themes)) return null;
  const q = String(queryValue || '').trim().toLowerCase();
  if (!q) return null;
  return (
    registry.themes.find((t) => {
      const candidates = [t?.slug, t?.uid, t?.id, t?.name].filter(Boolean).map((v) => String(v).toLowerCase());
      return candidates.includes(q);
    }) || null
  );
}

function rewriteThemeMetaTags(html, theme, origin) {
  const defaultOgImage = `${origin}/og-cover.png`;

  if (!theme) {
    const safeUrl = escapeHtmlAttr(`${origin}/`);
    const safeImage = escapeHtmlAttr(defaultOgImage);
    let out = html;
    if (!/property="og:url"/i.test(out)) {
      out = out.replace(
        /(<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/?>)/i,
        `$1\n  <meta property="og:url" content="${safeUrl}"/>\n  <meta property="og:image" content="${safeImage}"/>\n  <meta name="twitter:image" content="${safeImage}"/>`,
      );
    } else {
      out = out.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${safeImage}"/>`);
      out = out.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${safeImage}"/>`);
    }
    return out;
  }

  const displayName = String(theme.display_name || theme.name || theme.slug || 'Antigravity Theme').trim();
  const description = String(
    theme.description ||
      'Live fitting room for Google Antigravity community themes, animated SVG wallpapers, and interactive composer sprites.',
  ).trim();
  const title = `${displayName} — Antigravity Themes`;
  const pageUrl = `${origin}/?theme=${encodeURIComponent(theme.slug || theme.uid)}`;
  const rawCoverPath = [theme.cover_light_path, theme.cover_path, theme.cover_dark_path]
    .map((p) => String(p || '').replace(/^\/+/, ''))
    .find((p) => isRasterImagePath(p));
  const imageUrl = rawCoverPath ? `${origin}/${rawCoverPath}` : defaultOgImage;

  const safeTitle = escapeHtmlAttr(title);
  const safeDesc = escapeHtmlAttr(description);
  const safeUrl = escapeHtmlAttr(pageUrl);
  const safeImage = escapeHtmlAttr(imageUrl);

  let out = html;
  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${safeTitle}</title>`);
  out = out.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${safeDesc}"/>`);
  out = out.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${safeTitle}"/>`);
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}"/>`,
  );

  // Strip any existing static og:image / twitter:image before inserting per-theme tags
  out = out.replace(/\s*<meta\s+(?:property="og:(?:url|image)"|name="twitter:(?:title|description|image)")\s+content="[^"]*"\s*\/?>/gi, '');

  const extraTags = [
    `  <meta property="og:url" content="${safeUrl}"/>`,
    `  <meta property="og:image" content="${safeImage}"/>`,
    `  <meta name="twitter:title" content="${safeTitle}"/>`,
    `  <meta name="twitter:description" content="${safeDesc}"/>`,
    `  <meta name="twitter:image" content="${safeImage}"/>`,
  ].join('\n');

  out = out.replace(
    /(<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/?>)/i,
    `$1\n${extraTags}`,
  );

  return out;
}

function injectCloudBridge(html) {
  if (/<script[^>]+src=["'][^"']*\/cloud-bridge\.js["']/i.test(html)) return html;
  return html.replace(/<\/body>/i, '  <script type="module" src="/cloud-bridge.js"></script>\n</body>');
}

function extractBearerToken(req) {
  const header = req.headers.authorization;
  if (typeof header !== 'string') return '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

function isValidThemeUid(value) {
  if (typeof value !== 'string') return false;
  if (!value || value.length > 160) return false;
  return /^[a-z0-9][a-z0-9._-]{0,63}\/[a-z0-9][a-z0-9._-]{0,95}$/i.test(value);
}

function toThemeDocId(themeUid) {
  return themeUid.replace(/\//g, '__');
}

// Short-lived in-memory caches for aggregate upvote & bookmark counts (eliminates full-collection Firestore reads on anonymous page loads)
let upvoteCountsCache = { data: null, expiresAt: 0 };
let bookmarkCountsCache = { data: null, expiresAt: 0 };

async function getAggregateUpvoteCounts() {
  const now = Date.now();
  if (upvoteCountsCache.data && now < upvoteCountsCache.expiresAt) {
    return { ...upvoteCountsCache.data };
  }
  const countsSnap = await db.collection('themeUpvotes').get();
  const counts = {};
  countsSnap.forEach((doc) => {
    const data = doc.data();
    const uid = typeof data?.themeUid === 'string' ? data.themeUid : '';
    const count = Math.max(0, Math.floor(Number(data?.count || 0)));
    if (uid && count > 0) {
      counts[uid] = count;
    }
  });
  upvoteCountsCache = { data: counts, expiresAt: now + UPVOTE_COUNTS_TTL_MS };
  return { ...counts };
}

function patchUpvoteCountsCache(themeUid, nextCount) {
  if (!upvoteCountsCache.data) return;
  if (nextCount > 0) {
    upvoteCountsCache.data[themeUid] = nextCount;
  } else {
    delete upvoteCountsCache.data[themeUid];
  }
}

async function getAggregateBookmarkCounts() {
  const now = Date.now();
  if (bookmarkCountsCache.data && now < bookmarkCountsCache.expiresAt) {
    return { ...bookmarkCountsCache.data };
  }
  const countsSnap = await db.collection('themeBookmarks').get();
  const counts = {};
  countsSnap.forEach((doc) => {
    const data = doc.data();
    const uid = typeof data?.themeUid === 'string' ? data.themeUid : '';
    const count = Math.max(0, Math.floor(Number(data?.count || 0)));
    if (uid && count > 0) {
      counts[uid] = count;
    }
  });
  bookmarkCountsCache = { data: counts, expiresAt: now + UPVOTE_COUNTS_TTL_MS };
  return { ...counts };
}

function patchBookmarkCountsCache(themeUid, nextCount) {
  if (!bookmarkCountsCache.data) return;
  if (nextCount > 0) {
    bookmarkCountsCache.data[themeUid] = nextCount;
  } else {
    delete bookmarkCountsCache.data[themeUid];
  }
}

// Lightweight per-user in-memory sliding window rate limiter for write endpoints
const userWriteWindows = new Map();

function checkUserWriteRateLimit(userId) {
  const now = Date.now();
  const cutoff = now - WRITE_RATE_WINDOW_MS;
  const recent = (userWriteWindows.get(userId) || []).filter((ts) => ts > cutoff);
  if (recent.length >= WRITE_RATE_MAX) {
    userWriteWindows.set(userId, recent);
    return false;
  }
  recent.push(now);
  userWriteWindows.set(userId, recent);
  if (userWriteWindows.size > 1000) {
    for (const [uid, arr] of userWriteWindows) {
      if (!arr.length || arr[arr.length - 1] <= cutoff) userWriteWindows.delete(uid);
    }
  }
  return true;
}

async function verifyThemeExistsInRegistry(themeUid) {
  const registry = await loadRegistryJson();
  if (!registry || !Array.isArray(registry.themes) || registry.themes.length === 0) {
    // Allow gracefully if registry is temporarily unreachable; format check still applies.
    return true;
  }
  const target = themeUid.toLowerCase();
  return registry.themes.some((t) => String(t?.uid || '').toLowerCase() === target);
}

function sendProxiedAsset(res, asset, { isAgtheme = false, filename = '' } = {}) {
  res.setHeader('Content-Type', isAgtheme ? 'application/octet-stream' : asset.contentType);
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Cache-Source', asset.source);

  if (isAgtheme) {
    const safeFilename = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, '_');
    res.setHeader('Content-Disposition', `inline; filename="${safeFilename}"`);
    res.setHeader('Access-Control-Allow-Origin', '*');
  }

  return res.status(200).send(asset.body);
}

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(express.json({ limit: '16kb' }));

// Explicit CORS allowlist for cross-origin gallery integration (e.g., https://yuzhiqiang1993.github.io)
app.use((req, res, next) => {
  const rawOrigin = String(req.headers.origin || '').trim().replace(/\/+$/, '');
  const isApi = req.path.startsWith('/api/');
  const isBridge = req.path === '/cloud-bridge.js';
  if (isApi || isBridge) {
    res.setHeader('Vary', 'Origin');
    if (rawOrigin && ALLOWED_API_ORIGINS.has(rawOrigin)) {
      res.setHeader('Access-Control-Allow-Origin', rawOrigin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      res.setHeader('Access-Control-Max-Age', '3600');
    } else if (isBridge && (req.method === 'GET' || req.method === 'OPTIONS')) {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    }
    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }
  }
  return next();
});

// Health endpoints
function handleHealth(_req, res) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({
    status: 'ok',
    service: SERVICE_NAME,
    projectId: PROJECT_ID,
    databaseId: FIRESTORE_DATABASE_ID,
    upstream: UPSTREAM_BASE,
    cacheTtlMs: CACHE_TTL_MS,
    cacheEntries: cache.size,
  });
}
app.get('/health', handleHealth);
app.get('/api/health', handleHealth);

// Public Firebase client config for cloud-bridge.js
app.get('/api/firebase-config', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  return res.status(200).json(FIREBASE_WEB_CONFIG);
});

// Client cloud bridge module
app.get('/cloud-bridge.js', async (_req, res) => {
  try {
    const body = await fs.readFile(CLOUD_BRIDGE_FILE, 'utf8');
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=60');
    return res.status(200).send(body);
  } catch (err) {
    console.error('Failed to read cloud-bridge.js:', err);
    return res.status(500).type('text/plain').send('Failed to load cloud bridge');
  }
});

// Upvotes & Bookmarks API (Firestore database: antigravity-themes-db)
app.get('/api/upvotes', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const [counts, bookmarkCounts] = await Promise.all([
      getAggregateUpvoteCounts(),
      getAggregateBookmarkCounts(),
    ]);

    let authenticated = false;
    const userUpvotes = [];
    const userBookmarks = [];
    const token = extractBearerToken(req);
    if (token) {
      try {
        const decoded = await adminAuth.verifyIdToken(token);
        authenticated = true;
        const [userVotesSnap, userBookmarksSnap] = await Promise.all([
          db.collection('userUpvotes').where('userId', '==', decoded.uid).get(),
          db.collection('userBookmarks').where('userId', '==', decoded.uid).get(),
        ]);
        userVotesSnap.forEach((doc) => {
          const data = doc.data();
          if (typeof data?.themeUid === 'string' && data.themeUid) {
            userUpvotes.push(data.themeUid);
          }
        });
        userBookmarksSnap.forEach((doc) => {
          const data = doc.data();
          if (typeof data?.themeUid === 'string' && data.themeUid) {
            userBookmarks.push(data.themeUid);
          }
        });
      } catch {
        // Invalid/expired token on public GET gracefully degrades to anonymous counts.
        authenticated = false;
      }
    }

    return res.status(200).json({ counts, bookmarkCounts, userUpvotes, userBookmarks, authenticated });
  } catch (err) {
    console.error('GET /api/upvotes failed:', err);
    return res.status(500).json({ error: 'Failed to load upvotes' });
  }
});

app.post('/api/upvotes/toggle', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({ error: 'Sign in with Google to upvote themes' });
  }

  let decoded;
  try {
    decoded = await adminAuth.verifyIdToken(token);
  } catch {
    return res.status(401).json({ error: 'Invalid or expired authentication token' });
  }

  if (!checkUserWriteRateLimit(decoded.uid)) {
    return res.status(429).json({ error: 'Too many requests. Please try again in a moment.' });
  }

  const themeUid = typeof req.body?.themeUid === 'string' ? req.body.themeUid.trim() : '';
  if (!isValidThemeUid(themeUid)) {
    return res.status(400).json({ error: 'Invalid themeUid' });
  }
  if (!(await verifyThemeExistsInRegistry(themeUid))) {
    return res.status(404).json({ error: 'Theme not found in registry' });
  }

  const userId = decoded.uid;
  const themeDocId = toThemeDocId(themeUid);
  const voteDocId = `${userId}__${themeDocId}`;
  const themeCountRef = db.collection('themeUpvotes').doc(themeDocId);
  const userVoteRef = db.collection('userUpvotes').doc(voteDocId);

  try {
    const result = await db.runTransaction(async (tx) => {
      const [voteSnap, countSnap] = await Promise.all([tx.get(userVoteRef), tx.get(themeCountRef)]);
      const currentCount = countSnap.exists
        ? Math.max(0, Math.floor(Number(countSnap.data()?.count || 0)))
        : 0;

      if (voteSnap.exists) {
        const nextCount = Math.max(0, currentCount - 1);
        tx.delete(userVoteRef);
        tx.set(themeCountRef, {
          themeUid,
          count: nextCount,
          updatedAt: FieldValue.serverTimestamp(),
        });
        return { upvoted: false, count: nextCount };
      }

      const nextCount = currentCount + 1;
      tx.set(userVoteRef, {
        userId,
        themeUid,
        createdAt: FieldValue.serverTimestamp(),
      });
      tx.set(themeCountRef, {
        themeUid,
        count: nextCount,
        updatedAt: FieldValue.serverTimestamp(),
      });
      return { upvoted: true, count: nextCount };
    });

    patchUpvoteCountsCache(themeUid, result.count);

    return res.status(200).json({
      themeUid,
      count: result.count,
      upvoted: result.upvoted,
    });
  } catch (err) {
    console.error('POST /api/upvotes/toggle failed:', err);
    return res.status(500).json({ error: 'Failed to update upvote' });
  }
});

app.post('/api/bookmarks/toggle', async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  const token = extractBearerToken(req);
  if (!token) {
    return res.status(401).json({ error: 'Sign in with Google to sync bookmarks' });
  }

  let decoded;
  try {
    decoded = await adminAuth.verifyIdToken(token);
  } catch {
    return res.status(401).json({ error: 'Invalid or expired authentication token' });
  }

  if (!checkUserWriteRateLimit(decoded.uid)) {
    return res.status(429).json({ error: 'Too many requests. Please try again in a moment.' });
  }

  const themeUid = typeof req.body?.themeUid === 'string' ? req.body.themeUid.trim() : '';
  if (!isValidThemeUid(themeUid)) {
    return res.status(400).json({ error: 'Invalid themeUid' });
  }
  if (!(await verifyThemeExistsInRegistry(themeUid))) {
    return res.status(404).json({ error: 'Theme not found in registry' });
  }

  const desiredSaved = typeof req.body?.saved === 'boolean' ? req.body.saved : null;
  const userId = decoded.uid;
  const themeDocId = toThemeDocId(themeUid);
  const bookmarkDocId = `${userId}__${themeDocId}`;
  const bookmarkRef = db.collection('userBookmarks').doc(bookmarkDocId);
  const themeBookmarkCountRef = db.collection('themeBookmarks').doc(themeDocId);

  try {
    const result = await db.runTransaction(async (tx) => {
      const [snap, countSnap] = await Promise.all([tx.get(bookmarkRef), tx.get(themeBookmarkCountRef)]);
      const currentCount = countSnap.exists
        ? Math.max(0, Math.floor(Number(countSnap.data()?.count || 0)))
        : 0;
      const nextSaved = desiredSaved === null ? !snap.exists : desiredSaved;

      if (nextSaved) {
        if (!snap.exists) {
          const nextCount = currentCount + 1;
          tx.set(bookmarkRef, {
            userId,
            themeUid,
            createdAt: FieldValue.serverTimestamp(),
          });
          tx.set(themeBookmarkCountRef, {
            themeUid,
            count: nextCount,
            updatedAt: FieldValue.serverTimestamp(),
          });
          return { saved: true, count: nextCount };
        }
        return { saved: true, count: currentCount };
      }

      if (snap.exists) {
        const nextCount = Math.max(0, currentCount - 1);
        tx.delete(bookmarkRef);
        tx.set(themeBookmarkCountRef, {
          themeUid,
          count: nextCount,
          updatedAt: FieldValue.serverTimestamp(),
        });
        return { saved: false, count: nextCount };
      }
      return { saved: false, count: currentCount };
    });

    patchBookmarkCountsCache(themeUid, result.count);

    return res.status(200).json({
      themeUid,
      saved: result.saved,
      count: result.count,
    });
  } catch (err) {
    console.error('POST /api/bookmarks/toggle failed:', err);
    return res.status(500).json({ error: 'Failed to update bookmark' });
  }
});

// Proxied registry & static gallery assets (upstream GitHub Pages + 5-min bounded cache + local repo fallback)
app.get('/registry.json', async (_req, res) => {
  const asset = await fetchAssetWithFallback('registry.json', 'registry.json', 'registry.json');
  if (!asset) return res.status(404).type('text/plain').send('Not Found');
  return sendProxiedAsset(res, asset);
});

app.get('/theme-locales.mjs', async (_req, res) => {
  const asset = await fetchAssetWithFallback('theme-locales.mjs', 'theme-locales.mjs', 'scripts/theme-locales.mjs');
  if (!asset) return res.status(404).type('text/plain').send('Not Found');
  return sendProxiedAsset(res, asset);
});

app.get('/og-cover.png', async (_req, res) => {
  const asset = await fetchAssetWithFallback('og-cover.png', 'og-cover.png', 'site/og-cover.png');
  if (!asset) return res.status(404).type('text/plain').send('Not Found');
  return sendProxiedAsset(res, asset);
});

for (const seoFile of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
  app.get(`/${seoFile}`, async (_req, res) => {
    const asset = await fetchAssetWithFallback(seoFile, seoFile, `site/${seoFile}`);
    if (!asset) return res.status(404).type('text/plain').send('Not Found');
    return sendProxiedAsset(res, asset);
  });
}

app.get('/themes/*', async (req, res) => {
  const subpath = sanitizeRelativeSubpath(req.params[0]);
  if (!subpath) return res.status(404).type('text/plain').send('Not Found');
  const rel = `themes/${subpath}`;
  const asset = await fetchAssetWithFallback(rel, rel, rel);
  if (!asset) return res.status(404).type('text/plain').send('Not Found');
  return sendProxiedAsset(res, asset);
});

app.get('/dist/*', async (req, res) => {
  const subpath = sanitizeRelativeSubpath(req.params[0]);
  if (!subpath) return res.status(404).type('text/plain').send('Not Found');
  const rel = `dist/${subpath}`;
  const asset = await fetchAssetWithFallback(rel, rel, rel);
  if (!asset) return res.status(404).type('text/plain').send('Not Found');
  const isAgtheme = subpath.toLowerCase().endsWith('.agtheme');
  return sendProxiedAsset(res, asset, { isAgtheme, filename: subpath });
});

app.get('/i18n/*', async (req, res) => {
  const subpath = sanitizeRelativeSubpath(req.params[0]);
  if (!subpath) return res.status(404).type('text/plain').send('Not Found');
  const rel = `i18n/${subpath}`;
  const asset = await fetchAssetWithFallback(rel, rel, rel);
  if (!asset) return res.status(404).type('text/plain').send('Not Found');
  return sendProxiedAsset(res, asset);
});

// Root gallery page (fetches upstream index.html with 5-min cache + local fallback, injects /cloud-bridge.js, rewrites dynamic OG/Twitter tags)
async function handleGalleryPage(req, res) {
  try {
    const siteResult = await loadSiteHtml();
    if (!siteResult?.html) {
      return res.status(503).type('text/plain').send('Gallery HTML unavailable');
    }

    let html = siteResult.html;
    const origin = getRequestOrigin(req);
    const themeQuery = typeof req.query?.theme === 'string' ? req.query.theme.trim() : '';
    let matched = null;
    if (themeQuery) {
      const registry = await loadRegistryJson();
      matched = findThemeInRegistry(registry, themeQuery);
    }
    html = rewriteThemeMetaTags(html, matched, origin);

    html = injectCloudBridge(html);

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.setHeader('Vary', 'Host');
    res.setHeader('X-HTML-Source', siteResult.source);
    return res.status(200).send(html);
  } catch (err) {
    console.error('Failed to serve gallery page:', err);
    return res.status(500).type('text/plain').send('Internal Server Error');
  }
}

app.get('/', handleGalleryPage);
app.get('/index.html', handleGalleryPage);

app.listen(PORT, () => {
  console.log(
    `[antigravity-themes] listening on :${PORT} (project=${PROJECT_ID}, db=${FIRESTORE_DATABASE_ID}, upstream=${UPSTREAM_BASE})`,
  );
});
