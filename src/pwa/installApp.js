let deferredPrompt = null;
const listeners = new Set();

let snapshot = { canInstall: false, installed: false };
let listening = false;

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function recompute() {
  const installed = isStandalone();
  const canInstall = Boolean(deferredPrompt) && !installed;
  if (snapshot.canInstall !== canInstall || snapshot.installed !== installed) {
    snapshot = { canInstall, installed };
  }
}

function emit() {
  recompute();
  listeners.forEach((listener) => listener());
}

function ensureListeners() {
  if (listening || typeof window === 'undefined') return;
  listening = true;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    emit();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    emit();
  });

  recompute();
}

export function subscribeInstallApp(listener) {
  ensureListeners();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getInstallAppSnapshot() {
  ensureListeners();
  return snapshot;
}

export function getInstallAppServerSnapshot() {
  return { canInstall: false, installed: false };
}

export async function promptInstallApp() {
  if (!deferredPrompt) return 'unavailable';
  deferredPrompt.prompt();
  const choice = await deferredPrompt.userChoice;
  deferredPrompt = null;
  emit();
  return choice.outcome === 'accepted' ? 'accepted' : 'dismissed';
}

export function getInstallInstructions() {
  const ua = navigator.userAgent || '';
  const isIos =
    /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /safari/i.test(ua) && !/chrome|crios|fxios|edg|android/i.test(ua);

  if (isIos) {
    return {
      title: 'Add PlacementOS to your Home Screen',
      steps: [
        'Open this site in Safari.',
        'Tap the Share button.',
        'Choose Add to Home Screen, then Add.',
      ],
    };
  }

  if (isSafari) {
    return {
      title: 'Add PlacementOS to your Dock',
      steps: [
        'Open this site in Safari.',
        'Click the Share button in the toolbar.',
        'Choose Add to Dock.',
      ],
    };
  }

  return {
    title: 'Install PlacementOS',
    steps: [
      'Open the browser menu (the three dots or the install icon in the address bar).',
      'Choose Install PlacementOS, or Install app.',
      'Confirm. PlacementOS then opens from your home screen, dock, or app list.',
    ],
  };
}
