import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js';
import {
  getAuth,
  GithubAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js';
import {
  collection,
  getFirestore,
  onSnapshot,
  query,
  where,
} from 'https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js';

// Works seamlessly both on agy-theme-hub.cloud.run (same origin) and on yuzhiqiang1993.github.io (cross-origin module load)
const API_ORIGIN = new URL(import.meta.url).origin;

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

let auth = null;
let db = null;
let unsubCounts = null;
let unsubBookmarkCounts = null;
let unsubUserVotes = null;
let unsubUserBookmarks = null;
let latestCounts = {};
let latestBookmarkCounts = {};
let latestUserUpvotes = [];
let latestUserBookmarks = [];
let latestMappedUser = null;

function handleFirestoreError(error, operationType, path) {
  const u = auth?.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId ?? null,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
}

function getStandaloneUrl() {
  const u = new URL(window.location.href);
  if (u.hostname === '127.0.0.1') {
    u.hostname = 'localhost';
  }
  return u;
}

function showOpenInBrowserBanner(reasonText) {
  const existing = document.getElementById('agyAuthFallbackBanner');
  if (existing) existing.remove();

  const standaloneUrl = getStandaloneUrl().toString();
  const banner = document.createElement('div');
  banner.id = 'agyAuthFallbackBanner';
  banner.setAttribute('role', 'alert');
  banner.style.cssText = [
    'position:fixed',
    'bottom:20px',
    'right:20px',
    'z-index:1000',
    'max-width:360px',
    'padding:12px 14px',
    'border-radius:10px',
    'background:var(--surface, #131924)',
    'color:var(--text, #edf2f7)',
    'border:1px solid var(--line-strong, rgba(255,255,255,0.2))',
    'box-shadow:0 12px 32px rgba(0,0,0,0.28)',
    'display:flex',
    'flex-direction:column',
    'gap:8px',
    'font-size:0.8125rem',
    'line-height:1.45',
  ].join(';');

  const msg = document.createElement('div');
  msg.textContent =
    reasonText || 'Sign-in popups can be blocked in embedded previews. Open the gallery in a full browser tab to sign in.';

  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;align-items:center;gap:10px;';

  const link = document.createElement('a');
  link.href = standaloneUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = 'Open in Browser to Sign In';
  link.style.cssText = [
    'display:inline-flex',
    'align-items:center',
    'height:30px',
    'padding:0 11px',
    'border-radius:6px',
    'background:var(--accent, #2563eb)',
    'color:var(--accent-fg, #ffffff)',
    'font-weight:600',
    'text-decoration:none',
  ].join(';');

  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.textContent = 'Dismiss';
  dismiss.style.cssText = 'color:var(--muted, #9aa6b8);font-weight:500;cursor:pointer;';
  dismiss.addEventListener('click', () => banner.remove());

  actions.append(link, dismiss);
  banner.append(msg, actions);
  document.body.appendChild(banner);
}

function dismissOpenInBrowserBanner() {
  document.getElementById('agyAuthFallbackBanner')?.remove();
}

function mapFirebaseUser(fbUser) {
  if (!fbUser) return null;
  const providerId = fbUser.providerData?.[0]?.providerId || '';
  return {
    uid: fbUser.uid,
    displayName: fbUser.displayName || fbUser.email || 'Signed in',
    photoURL: fbUser.photoURL || '',
    providerId,
  };
}

async function waitForBridge(timeoutMs = 5000) {
  const start = Date.now();
  while (!window.__AGY_GALLERY_BRIDGE__) {
    if (Date.now() - start > timeoutMs) return null;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  return window.__AGY_GALLERY_BRIDGE__;
}

async function fetchUpvotesFromApi(idToken = '') {
  const headers = {};
  if (idToken) headers.Authorization = `Bearer ${idToken}`;
  const res = await fetch(`${API_ORIGIN}/api/upvotes`, { headers, cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Failed to fetch upvotes (${res.status})`);
  }
  return res.json();
}

async function signInWithProvider(providerName = 'google') {
  if (!auth) {
    const e = new Error('Authentication is still initializing. Please try again.');
    e.code = 'AUTH_INITIALIZING';
    throw e;
  }

  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return null;
  }

  if (window.self !== window.top) {
    showOpenInBrowserBanner();
  }

  const provider =
    providerName === 'github' ? new GithubAuthProvider() : new GoogleAuthProvider();
  if (providerName === 'github') {
    provider.addScope('read:user');
  }

  try {
    const credential = await signInWithPopup(auth, provider);
    dismissOpenInBrowserBanner();
    return mapFirebaseUser(credential.user);
  } catch (err) {
    const code = String(err?.code || '');
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return null;
    }
    if (code === 'auth/popup-blocked' || code === 'auth/unauthorized-domain') {
      showOpenInBrowserBanner(
        code === 'auth/unauthorized-domain'
          ? 'This domain is still propagating for sign-in. Please reload in a moment or open in a browser tab.'
          : undefined,
      );
      const e = new Error(
        code === 'auth/unauthorized-domain'
          ? 'Domain is not authorized yet.'
          : 'Sign-in popup was blocked by the browser.',
      );
      e.code = code === 'auth/unauthorized-domain' ? 'UNAUTHORIZED_DOMAIN' : 'POPUP_BLOCKED';
      throw e;
    }
    if (code === 'auth/account-exists-with-different-credential') {
      const e = new Error('An account already exists with the same email using a different sign-in method.');
      e.code = 'ACCOUNT_EXISTS_DIFFERENT_PROVIDER';
      throw e;
    }
    throw err;
  }
}

function cleanupRealtimeListeners() {
  if (unsubCounts) {
    unsubCounts();
    unsubCounts = null;
  }
  if (unsubBookmarkCounts) {
    unsubBookmarkCounts();
    unsubBookmarkCounts = null;
  }
  if (unsubUserVotes) {
    unsubUserVotes();
    unsubUserVotes = null;
  }
  if (unsubUserBookmarks) {
    unsubUserBookmarks();
    unsubUserBookmarks = null;
  }
}

function createBackendAdapter() {
  return {
    apiOrigin: API_ORIGIN,
    providers: ['google', 'github'],
    counts: latestCounts,
    bookmarkCounts: latestBookmarkCounts,
    userUpvotes: latestUserUpvotes,
    userBookmarks: latestUserBookmarks,
    user: latestMappedUser,
    async signIn(providerName = 'google') {
      return signInWithProvider(providerName);
    },
    async signOut() {
      if (!auth || !auth.currentUser) return;
      await signOut(auth);
    },
    async toggleAuth() {
      if (!auth) return;
      if (auth.currentUser) {
        await signOut(auth);
      } else {
        await signInWithProvider('google');
      }
    },
    async toggleUpvote(themeUid) {
      if (!auth) {
        throw new Error('Authentication is still initializing. Please try again.');
      }
      const currentUser = auth.currentUser;
      if (!currentUser) {
        return { requiresAuth: true };
      }

      const idToken = await currentUser.getIdToken();
      const res = await fetch(`${API_ORIGIN}/api/upvotes/toggle`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ themeUid }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload?.error || `Upvote failed (${res.status})`);
      }

      if (typeof payload.count === 'number') {
        latestCounts = { ...latestCounts, [themeUid]: payload.count };
      }
      if (payload.upvoted) {
        if (!latestUserUpvotes.includes(themeUid)) {
          latestUserUpvotes = [...latestUserUpvotes, themeUid];
        }
      } else {
        latestUserUpvotes = latestUserUpvotes.filter((uid) => uid !== themeUid);
      }
      return { count: payload.count, upvoted: Boolean(payload.upvoted) };
    },
    async toggleBookmark(themeUid, desiredSaved = null) {
      if (!auth) {
        throw new Error('Authentication is still initializing. Please try again.');
      }
      const currentUser = auth.currentUser;
      if (!currentUser) {
        return { requiresAuth: true };
      }

      const idToken = await currentUser.getIdToken();
      const body = desiredSaved === null ? { themeUid } : { themeUid, saved: Boolean(desiredSaved) };
      const res = await fetch(`${API_ORIGIN}/api/bookmarks/toggle`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify(body),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload?.error || `Bookmark sync failed (${res.status})`);
      }

      if (typeof payload.count === 'number') {
        latestBookmarkCounts = { ...latestBookmarkCounts, [themeUid]: payload.count };
      }
      if (payload.saved) {
        if (!latestUserBookmarks.includes(themeUid)) {
          latestUserBookmarks = [...latestUserBookmarks, themeUid];
        }
      } else {
        latestUserBookmarks = latestUserBookmarks.filter((uid) => uid !== themeUid);
      }
      return { saved: Boolean(payload.saved), count: payload.count };
    },
  };
}

function syncBridge(bridge) {
  bridge.connectCloudBackend(createBackendAdapter());
}

async function bootstrap() {
  const bridge = await waitForBridge();
  if (!bridge) return;

  const [configRes, initialUpvotes] = await Promise.all([
    fetch(`${API_ORIGIN}/api/firebase-config`).then((r) => (r.ok ? r.json() : null)),
    fetchUpvotesFromApi().catch(() => ({ counts: {}, bookmarkCounts: {}, userUpvotes: [], userBookmarks: [] })),
  ]);

  if (initialUpvotes && typeof initialUpvotes.counts === 'object') {
    latestCounts = initialUpvotes.counts;
  }
  if (initialUpvotes && typeof initialUpvotes.bookmarkCounts === 'object') {
    latestBookmarkCounts = initialUpvotes.bookmarkCounts;
  }

  if (!configRes?.apiKey || !configRes?.projectId) {
    syncBridge(bridge);
    return;
  }

  const app = initializeApp(configRes);
  auth = getAuth(app);
  db = getFirestore(app, configRes.firestoreDatabaseId);

  syncBridge(bridge);

  onAuthStateChanged(auth, async (fbUser) => {
    cleanupRealtimeListeners();
    latestMappedUser = mapFirebaseUser(fbUser);

    if (!fbUser) {
      latestUserUpvotes = [];
      latestUserBookmarks = [];
      bridge.setUser(null, [], []);
      return;
    }

    dismissOpenInBrowserBanner();

    try {
      const idToken = await fbUser.getIdToken();
      const data = await fetchUpvotesFromApi(idToken);
      if (data && typeof data.counts === 'object') latestCounts = data.counts;
      if (data && typeof data.bookmarkCounts === 'object') latestBookmarkCounts = data.bookmarkCounts;
      if (Array.isArray(data?.userUpvotes)) latestUserUpvotes = data.userUpvotes;
      if (Array.isArray(data?.userBookmarks)) latestUserBookmarks = data.userBookmarks;
    } catch (err) {
      console.error('Failed to sync signed-in upvotes/bookmarks:', err);
    }

    syncBridge(bridge);
    bridge.setUser(latestMappedUser, latestUserUpvotes, latestUserBookmarks);

    unsubCounts = onSnapshot(
      collection(db, 'themeUpvotes'),
      (snap) => {
        const nextCounts = {};
        snap.forEach((doc) => {
          const d = doc.data();
          const uid = typeof d?.themeUid === 'string' ? d.themeUid : '';
          const count = Math.max(0, Math.floor(Number(d?.count || 0)));
          if (uid && count > 0) nextCounts[uid] = count;
        });
        latestCounts = nextCounts;
        syncBridge(bridge);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'themeUpvotes'),
    );

    unsubBookmarkCounts = onSnapshot(
      collection(db, 'themeBookmarks'),
      (snap) => {
        const nextCounts = {};
        snap.forEach((doc) => {
          const d = doc.data();
          const uid = typeof d?.themeUid === 'string' ? d.themeUid : '';
          const count = Math.max(0, Math.floor(Number(d?.count || 0)));
          if (uid && count > 0) nextCounts[uid] = count;
        });
        latestBookmarkCounts = nextCounts;
        syncBridge(bridge);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'themeBookmarks'),
    );

    unsubUserVotes = onSnapshot(
      query(collection(db, 'userUpvotes'), where('userId', '==', fbUser.uid)),
      (snap) => {
        const votes = [];
        snap.forEach((doc) => {
          const d = doc.data();
          if (typeof d?.themeUid === 'string' && d.themeUid) {
            votes.push(d.themeUid);
          }
        });
        latestUserUpvotes = votes;
        bridge.setUser(latestMappedUser, latestUserUpvotes, latestUserBookmarks);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'userUpvotes'),
    );

    unsubUserBookmarks = onSnapshot(
      query(collection(db, 'userBookmarks'), where('userId', '==', fbUser.uid)),
      (snap) => {
        const bookmarks = [];
        snap.forEach((doc) => {
          const d = doc.data();
          if (typeof d?.themeUid === 'string' && d.themeUid) {
            bookmarks.push(d.themeUid);
          }
        });
        latestUserBookmarks = bookmarks;
        bridge.setUser(latestMappedUser, latestUserUpvotes, latestUserBookmarks);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'userBookmarks'),
    );
  });
}

bootstrap().catch((err) => {
  console.error('Cloud gallery bridge failed to initialize:', err);
});
