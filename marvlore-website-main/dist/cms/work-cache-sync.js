import { getCmsConfig } from './config.js?v=570e58cba8';
import { cacheClear } from './work-cache.js?v=bb57b07579';

/**
 * Poll CMS work-cache-version; clear browser CMS cache when editors publish/unpublish.
 * Backs off when the CMS is unreachable so local preview without Strapi stays quiet.
 */
export function mountWorkCacheSync({ onInvalidate } = {}) {
  const config = getCmsConfig();
  if (!config.enabled) return { destroy() {} };

  let lastVersion = null;
  let timer = 0;
  let stopped = false;
  let failStreak = 0;
  const BASE_MS = 5_000;
  const MAX_MS = 60_000;

  function nextDelay() {
    if (!failStreak) return BASE_MS;
    return Math.min(MAX_MS, BASE_MS * 2 ** Math.min(failStreak, 4));
  }

  function schedule() {
    if (stopped) return;
    clearTimeout(timer);
    timer = setTimeout(tick, nextDelay());
  }

  async function tick() {
    if (stopped) return;
    try {
      const url = `${config.baseUrl}/api/work-cache-version`;
      const res = await fetch(url, {
        headers: { Accept: 'application/json' },
        credentials: 'omit',
        cache: 'no-store',
      });
      if (!res.ok) {
        failStreak += 1;
        schedule();
        return;
      }
      failStreak = 0;
      const json = await res.json();
      const version = json?.data?.version ?? res.headers.get('X-Marvlore-Work-Cache');
      if (version == null) {
        schedule();
        return;
      }
      if (lastVersion == null) {
        lastVersion = version;
        schedule();
        return;
      }
      if (String(version) !== String(lastVersion)) {
        lastVersion = version;
        cacheClear();
        onInvalidate?.(version);
      }
    } catch {
      // offline / CORS / connection refused — quiet backoff
      failStreak += 1;
    }
    schedule();
  }

  const onFocus = () => {
    failStreak = Math.max(0, failStreak - 1);
    tick();
  };
  window.addEventListener('focus', onFocus);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') tick();
  });
  tick();

  return {
    destroy() {
      stopped = true;
      clearTimeout(timer);
      window.removeEventListener('focus', onFocus);
    },
  };
}
