import { profile } from '../data/profile';
import { featuredProjects } from '../data/projects';

// Module-level in-memory cache to prevent duplicate fetches/decodes
const preloadedCache = new Set();

/**
 * Checks if a specific asset URL has already been preloaded
 */
export function isAssetPreloaded(url) {
  if (!url) return true;
  return preloadedCache.has(url);
}

/**
 * Preloads and decodes an individual image with error resilience and safety timeout.
 * Guaranteed to resolve (never rejects) so the UI is never blocked indefinitely.
 * 
 * @param {string} url - The URL/path of the image
 * @param {number} timeoutMs - Max wait time before timing out gracefully (default 4500ms)
 * @returns {Promise<{ url: string, success: boolean, cached?: boolean, timedOut?: boolean }>}
 */
export function preloadImage(url, timeoutMs = 4500) {
  if (!url) {
    return Promise.resolve({ url: '', success: true, empty: true });
  }

  // If already preloaded and decoded in this session, resolve immediately
  if (preloadedCache.has(url)) {
    return Promise.resolve({ url, success: true, cached: true });
  }

  return new Promise((resolve) => {
    let settled = false;
    const img = new Image();

    // Safety timeout: resolve if network is slow or hanging
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        preloadedCache.add(url);
        resolve({ url, success: false, timedOut: true });
      }
    }, timeoutMs);

    const cleanup = () => {
      clearTimeout(timer);
      img.onload = null;
      img.onerror = null;
    };

    const handleSuccess = () => {
      if (settled) return;
      settled = true;
      cleanup();
      preloadedCache.add(url);
      resolve({ url, success: true });
    };

    const handleError = () => {
      if (settled) return;
      settled = true;
      cleanup();
      // Mark as handled in cache so we don't endlessly retry broken URLs
      preloadedCache.add(url);
      resolve({ url, success: false });
    };

    img.onload = () => {
      // Decode image bitmap off the main thread if supported by browser
      if (typeof img.decode === 'function') {
        img.decode()
          .then(handleSuccess)
          .catch(() => {
            // Even if decode fails or is interrupted, the image loaded successfully
            handleSuccess();
          });
      } else {
        handleSuccess();
      }
    };

    img.onerror = handleError;

    // Trigger image load
    img.src = url;
  });
}

/**
 * Preloads a batch of images in parallel with progress tracking
 * 
 * @param {string[]} urls - List of image URLs
 * @param {(progress: { completed: number, total: number, percent: number, currentUrl?: string }) => void} onProgress
 * @param {number} timeoutMs - Max timeout per asset
 * @returns {Promise<Array<{ url: string, success: boolean }>>}
 */
export function preloadImages(urls = [], onProgress, timeoutMs = 4500) {
  // Filter and deduplicate
  const uniqueUrls = Array.from(new Set(urls.filter(Boolean)));
  const total = uniqueUrls.length;

  if (total === 0) {
    if (typeof onProgress === 'function') {
      onProgress({ completed: 0, total: 0, percent: 100 });
    }
    return Promise.resolve([]);
  }

  let completed = 0;

  const promises = uniqueUrls.map((url) =>
    preloadImage(url, timeoutMs).then((result) => {
      completed += 1;
      if (typeof onProgress === 'function') {
        onProgress({
          completed,
          total,
          percent: Math.round((completed / total) * 100),
          currentUrl: url,
          result,
        });
      }
      return result;
    })
  );

  return Promise.all(promises);
}

/**
 * Identifies the essential visual assets required for a specific route and theme.
 * Focuses on initial-viewport critical visual resources (background, avatar, hero visuals).
 * 
 * @param {string} pathname - Route path (e.g. '/', '/about', '/projects')
 * @param {string} theme - 'dark' or 'light'
 * @returns {string[]} Essential image URLs to preload
 */
export function getEssentialAssetsForRoute(pathname = '/', theme = 'dark') {
  const assets = [];

  // 1. Primary background image according to the active theme
  const activeBg = theme === 'light' ? '/bg-light.png' : '/bg-dark.webp';
  assets.push(activeBg);

  // 2. Route-specific essential images
  const normalizedPath = pathname.toLowerCase().replace(/\/$/, '') || '/';

  if (normalizedPath === '/about') {
    // About page features Samith's avatar image prominently
    if (profile?.avatar) {
      assets.push(profile.avatar);
    }
  } else if (normalizedPath === '/projects') {
    // Check if any featured projects have explicit images defined
    if (Array.isArray(featuredProjects)) {
      featuredProjects.slice(0, 4).forEach((project) => {
        if (project.image) {
          assets.push(project.image);
        }
      });
    }
  }

  return Array.from(new Set(assets));
}

/**
 * Preload secondary assets in the background during idle time
 * (e.g., opposite theme background image and avatar)
 */
export function preloadSecondaryAssets(theme = 'dark') {
  const idleCallback = window.requestIdleCallback || ((cb) => setTimeout(cb, 1000));

  idleCallback(() => {
    const secondaryAssets = [];
    // The opposite theme background image
    const oppositeBg = theme === 'light' ? '/bg-dark.webp' : '/bg-light.png';
    if (!preloadedCache.has(oppositeBg)) {
      secondaryAssets.push(oppositeBg);
    }

    // Avatar if not yet loaded
    if (profile?.avatar && !preloadedCache.has(profile.avatar)) {
      secondaryAssets.push(profile.avatar);
    }

    if (secondaryAssets.length > 0) {
      preloadImages(secondaryAssets, null, 8000).catch(() => {});
    }
  });
}
