import { useEffect, useState } from 'react';

// The APK you place in  public/downloads/PlacementOS.apk
export const APK_URL = '/downloads/PlacementOS.apk';
export const APK_FILE_NAME = 'PlacementOS.apk';

export function isAndroidBrowser() {
  return typeof navigator !== 'undefined' && /android/i.test(navigator.userAgent || '');
}

export function isStandaloneMode() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

/**
 * True only when:
 *  - the visitor is on Android in a normal browser tab (not inside the installed app), AND
 *  - the APK really exists on the server (a missing file would otherwise fall back to
 *    index.html and download a broken "APK").
 */
export function useApkAvailable() {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    if (!isAndroidBrowser() || isStandaloneMode()) return undefined;

    let cancelled = false;
    fetch(APK_URL, { method: 'HEAD', cache: 'no-store' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!cancelled) setAvailable(res.ok && !type.includes('text/html'));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return available;
}