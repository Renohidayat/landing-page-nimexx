const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const STORAGE_KEY = 'nimexx_utm';

type UtmMap = Partial<Record<(typeof UTM_KEYS)[number], string>>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readStoredUtm(): UtmMap {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmMap) : {};
  } catch {
    return {};
  }
}

function captureUtm(): UtmMap {
  const params = new URLSearchParams(location.search);
  const incoming: UtmMap = {};
  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (val) incoming[key] = val.slice(0, 100);
  }
  if (Object.keys(incoming).length > 0) {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(incoming));
    } catch {
      // Ignore storage errors in private mode
    }
    return incoming;
  }
  return readStoredUtm();
}

export function initAnalytics() {
  const utm = captureUtm();

  document.addEventListener('click', (e) => {
    const target = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
    if (!target) return;
    const eventName = target.dataset.track;
    if (!eventName) return;

    const payload: Record<string, string> = {
      event_location: target.dataset.trackLoc ?? location.pathname,
      page_path: location.pathname,
      ...utm,
    };

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...payload });
    }

    window.dispatchEvent(new CustomEvent('nimexx:track', { detail: { event: eventName, ...payload } }));
  });
}
