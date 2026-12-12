export const APK_DOWNLOAD_PATH = '/downloads/PlacementOS.apk';
export const APK_FILE_NAME = 'PlacementOS.apk';

/**
 * Returns true when the site is running inside the PlacementOS Android APK WebView.
 */
export function isRunningInAndroidApp() {
  if (typeof navigator === 'undefined') return false;
  return navigator.userAgent.includes('PlacementOS-Android');
}
