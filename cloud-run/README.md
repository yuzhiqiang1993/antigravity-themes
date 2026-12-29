# Antigravity Themes — Cloud Run Service (`cloud-run/`)

Isolated Express + Firebase backend that serves the Antigravity Themes gallery by fetching the latest `index.html`, theme registry, and assets from GitHub Pages with a bounded 5-minute TTL cache + local `site/index.html` fallback, rewrites dynamic per-theme Open Graph / Twitter cards for `/?theme=<slug>`, injects `/cloud-bridge.js`, and powers Google Sign-In + Firestore upvotes.

## Auto-Sync vs. Redeploy Policy

- **Zero-redeploy auto-sync (<= 5 min):** **Both** theme data/assets (`registry.json`, `theme-locales.mjs`, `themes/*`, `dist/*`, `i18n/*`) **and** `site/index.html` UI edits auto-sync from GitHub Pages (`https://yuzhiqiang1993.github.io/antigravity-themes/`) within the 5-minute cache TTL as soon as they are published to `main`.
- **When to redeploy:** Only changes to `cloud-run/` backend code (`server.js`, `cloud-bridge.js`, `package.json`) or `firestore.rules` require an in-place redeploy.

## Live Google Cloud Resources (Reuse In Place)

> **IMPORTANT — Redeploy in place only:** All future Cloud Run updates **must** redeploy in place to the existing `antigravity-themes` service in `persuasive-engine-0m2sj` (`us-west2`). Do **not** create duplicate GCP projects, Cloud Run services, Firestore databases, or `.cloud.run` domains. The custom domain mapping (`agy-theme-hub.cloud.run`) remains attached across in-place redeployments.

| Resource | Value |
| --- | --- |
| **GCP Project ID** | `persuasive-engine-0m2sj` (Starter Tier) |
| **Region** | `us-west2` |
| **Cloud Run Service** | `antigravity-themes` |
| **Custom Domain** | `https://agy-theme-hub.cloud.run` |
| **Default Cloud Run URL** | `https://antigravity-themes-stdfh2woda-wl.a.run.app` |
| **Firestore Database** | `antigravity-themes-db` (`firestore.rules`, audited `5/5`) |
| **Firebase Auth** | Google & GitHub Sign-In enabled (single-account-per-email linking); authorized for `agy-theme-hub.cloud.run`, `yuzhiqiang1993.github.io`, `.run.app`, and `localhost` |

## Architecture & Endpoints

- `GET /`, `GET /index.html` — Fetches the latest `index.html` from `https://yuzhiqiang1993.github.io/antigravity-themes/` using the bounded 5-minute TTL in-memory cache (with local fallback + stale-on-error cache resilience), injects `<script type="module" src="/cloud-bridge.js"></script>`, rewrites `<title>`, OG, and Twitter meta tags (falling back to `/og-cover.png` when a theme cover is `.svg`), and returns `x-html-source: upstream|fallback|stale`.
- `GET /cloud-bridge.js` — Cross-origin ES module bridging `window.__AGY_GALLERY_BRIDGE__` on both `agy-theme-hub.cloud.run` and `yuzhiqiang1993.github.io` with Firebase Auth (Google + GitHub Sign-In), live Firestore listeners (`themeUpvotes`, `themeBookmarks`, `userUpvotes`, `userBookmarks`), `/api/upvotes/toggle`, and `/api/bookmarks/toggle`.
- `GET /og-cover.png`, `/registry.json`, `/theme-locales.mjs`, `/themes/*`, `/dist/*`, `/i18n/*` — Proxies from `https://yuzhiqiang1993.github.io/antigravity-themes/` with a bounded 5-minute TTL in-memory cache (`256` entries / `64 MiB` max), local repository fallback, and stale-on-error fallback. `/dist/*.agtheme` responses include binary `application/octet-stream`, `Content-Disposition`, and `Access-Control-Allow-Origin: *` headers.
- `GET /api/firebase-config` — Public Firebase Web App client config (no private keys or service account secrets), CORS-enabled for `https://yuzhiqiang1993.github.io`.
- `GET /api/upvotes` — Returns short-cached (20s TTL) aggregate `counts` (`themeUpvotes`) and `bookmarkCounts` (`themeBookmarks`), plus `userUpvotes` and `userBookmarks` when a valid Firebase ID token is supplied.
- `POST /api/upvotes/toggle` — Verifies the Firebase ID token via Firebase Admin SDK (ADC), validates `themeUid` against `registry.json`, enforces per-user write rate limiting, toggles the caller's upvote atomically via a Firestore transaction, and updates the in-memory counts cache.
- `POST /api/bookmarks/toggle` — Verifies the Firebase ID token, validates `themeUid` against `registry.json`, enforces per-user write rate limiting, and syncs both `userBookmarks` and aggregate `themeBookmarks` atomically in `antigravity-themes-db`.
- `GET /health`, `GET /api/health` — Uncached JSON health status including cache metrics.

## Local Development

```bash
cd cloud-run
npm install
npm start
```

Runs on `http://localhost:8080`, fetching upstream HTML/assets with local repo fallback (`../site/index.html`, `../registry.json`, `../scripts/theme-locales.mjs`, `../themes/*`, `../dist/*`, `../i18n/*`). Pass `PREFER_LOCAL_HTML=1 npm start` to preview uncommitted local `../site/index.html` edits immediately.

## Redeploying In Place (Starter Tier)

Always install dependencies locally first (`--no-build` uploads `node_modules/` directly without Cloud Build), then redeploy in place from `cloud-run/`:

```bash
cd cloud-run
npm install --omit=dev

CLOUDSDK_CORE_INTERACTIVE_UX_STYLE=OFF gcloud alpha run deploy antigravity-themes \
  --project=persuasive-engine-0m2sj \
  --source . \
  --no-build \
  --base-image=nodejs22 \
  --run-upload \
  --region=us-west2 \
  --allow-unauthenticated \
  --max=1 \
  --no-cpu-boost \
  --labels=managed-by=antigravity \
  --quiet
```

Notes:
- On Starter Tier, `.gcloudignore` excludes `Dockerfile` while keeping `node_modules/` unignored so `--no-build --run-upload` succeeds without Cloud Build or GCS staging buckets.
- `Dockerfile` is included for portable container builds (or future BYOP upgrades).
- If you ever modify `firestore.rules`, re-audit before releasing to `cloud.firestore/antigravity-themes-db`:
  ```bash
  gcloud alpha firebase security-rules release "cloud.firestore/antigravity-themes-db" \
    --source=firestore.rules \
    --project=persuasive-engine-0m2sj \
    --quiet
  ```
