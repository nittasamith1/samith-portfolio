import { profile } from '../data/profile';

const preloadedCache = new Set();

export function isAssetPreloaded(url) {
  return preloadedCache.has(url);
}

export function preloadImage(url, timeoutMs = 3000) {
  if (!url) return Promise.resolve();
  if (preloadedCache.has(url)) return Promise.resolve(url);

  return new Promise((resolve) => {
    const img = new Image();
    let settled = false;

    const finish = (success) => {
      if (settled) return;
      settled = true;
      if (success) preloadedCache.add(url);
      resolve(url);
    };

    const timer = setTimeout(() => finish(false), timeoutMs);
    img.onload = () => {
      clearTimeout(timer);
      finish(true);
    };
    img.onerror = () => {
      clearTimeout(timer);
      finish(false);
    };
    img.src = url;
  });
}

export function preloadImages(urls = [], onProgress, timeoutMs = 3000) {
  const uniqueUrls = Array.from(new Set(urls.filter(Boolean)));
  if (uniqueUrls.length === 0) {
    if (typeof onProgress === 'function') {
      onProgress({ loaded: 0, total: 0, percent: 100 });
    }
    return Promise.resolve([]);
  }

  let loadedCount = 0;
  const total = uniqueUrls.length;

  return Promise.all(
    uniqueUrls.map((url) =>
      preloadImage(url, timeoutMs).then((res) => {
        loadedCount += 1;
        if (typeof onProgress === 'function') {
          onProgress({
            loaded: loadedCount,
            total,
            percent: Math.round((loadedCount / total) * 100),
          });
        }
        return res;
      })
    )
  );
}

export function getEssentialAssetsForRoute(pathname = '/') {
  const normalizedPath = pathname.toLowerCase().replace(/\/$/, '') || '/';
  if (normalizedPath === '/about' && profile?.avatar) {
    return [profile.avatar];
  }
  return [];
}

export function preloadSecondaryAssets() {
  const idleCallback = window.requestIdleCallback || ((cb) => setTimeout(cb, 800));
  idleCallback(() => {
    if (profile?.avatar && !preloadedCache.has(profile.avatar)) {
      preloadImage(profile.avatar, 3500);
    }
  });
}
