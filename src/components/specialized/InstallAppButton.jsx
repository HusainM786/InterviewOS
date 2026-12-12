import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import { Check, Download, Globe, Smartphone } from 'lucide-react';
import {
  getInstallAppServerSnapshot,
  getInstallAppSnapshot,
  getInstallInstructions,
  promptInstallApp,
  subscribeInstallApp,
} from '../../pwa/installApp';
import { APK_URL, APK_FILE_NAME, useApkAvailable } from '../../pwa/apk';

export function useInstallApp() {
  return useSyncExternalStore(
    subscribeInstallApp,
    getInstallAppSnapshot,
    getInstallAppServerSnapshot,
  );
}

/* ───────────────────────── shared small pieces ───────────────────────── */

function Steps({ instructions, className = '' }) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold text-white">{instructions.title}</p>
      <ol className="mt-2 space-y-1.5 text-xs text-zinc-300 list-decimal pl-4">
        {instructions.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}

function ApkOption({ onClick }) {
  return (
    <a
      href={APK_URL}
      download={APK_FILE_NAME}
      onClick={onClick}
      className="flex items-start gap-3 p-3 rounded-xl bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-600/25 transition-colors"
    >
      <Download className="w-4 h-4 mt-0.5 shrink-0" />
      <span className="text-left">
        <span className="block text-xs font-semibold">Download Android app (APK)</span>
        <span className="block text-[11px] text-red-100/80">Saved to your Downloads folder</span>
      </span>
    </a>
  );
}

function WebInstallOption({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-left transition-colors cursor-pointer"
    >
      <Globe className="w-4 h-4 mt-0.5 shrink-0 text-red-400" />
      <span>
        <span className="block text-xs font-semibold text-white">Install web app</span>
        <span className="block text-[11px] text-zinc-400">Lightweight, no file download</span>
      </span>
    </button>
  );
}

const APK_HINT =
  'After the download, open the file from Chrome\'s Downloads and allow "Install unknown apps" if Android asks.';

/* ───────────────────────── Navbar pill (tablet / desktop) ───────────────────────── */

export function InstallAppButton({ className = '' }) {
  const { canInstall, installed } = useInstallApp();
  const showApk = useApkAvailable();
  const [menuOpen, setMenuOpen] = useState(false);
  const [stepsOpen, setStepsOpen] = useState(false);
  const rootRef = useRef(null);
  const instructions = getInstallInstructions();

  function closeMenu() {
    setMenuOpen(false);
    setStepsOpen(false);
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setMenuOpen(false);
        setStepsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

    async function handlePillClick() {
    if (installed) return;
    // Desktop / iOS with native prompt available: install straight away
    if (!showApk && canInstall) {
      await promptInstallApp();
      closeMenu();
      return;
    }
    setMenuOpen((open) => !open);
  }

  async function handleWebInstall() {
    if (canInstall) {
      await promptInstallApp();
      closeMenu();
      return;
    }
    setStepsOpen((open) => !open);
  }

  return (
    <div className={`relative ${className}`} ref={rootRef}>
      <button
        type="button"
        onClick={handlePillClick}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
          installed
            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
            : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-zinc-200 hover:text-white'
        }`}
        title={installed ? 'PlacementOS is installed' : 'Download the PlacementOS app'}
      >
        {installed ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5 text-red-400" />}
        <span className="hidden lg:inline">{installed ? 'App installed' : 'Download app'}</span>
      </button>

      {menuOpen && !installed && (
        <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl bg-[#0c0d14] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-3 z-50 space-y-2">
          {showApk ? (
            <>
              <ApkOption onClick={closeMenu} />
              <WebInstallOption onClick={handleWebInstall} />
              {stepsOpen && !canInstall && <Steps instructions={instructions} className="pt-1 px-1" />}
              <p className="text-[11px] text-zinc-500 px-1">{APK_HINT}</p>
            </>
          ) : (
            <Steps instructions={instructions} className="p-1" />
          )}
        </div>
      )}
    </div>
  );
}

/* ───────────────────────── Sidebar block (phones) ───────────────────────── */

export function InstallAppBlock({ className = '' }) {
  const { canInstall, installed } = useInstallApp();
  const showApk = useApkAvailable();
  const [stepsOpen, setStepsOpen] = useState(false);
  const instructions = getInstallInstructions();

  async function handleWebInstall() {
    if (canInstall) {
      await promptInstallApp();
      setStepsOpen(false);
      return;
    }
    setStepsOpen((open) => !open);
  }

  if (installed) {
    return (
      <div
        className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-300 ${className}`}
      >
        <Check className="w-4 h-4" />
        <span>App installed</span>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {showApk && <ApkOption />}

      {showApk ? (
        <WebInstallOption onClick={handleWebInstall} />
      ) : (
        <button
          type="button"
          onClick={handleWebInstall}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm font-semibold text-zinc-200 hover:text-white transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4 text-red-400" />
          <span>Download app</span>
        </button>
      )}

      {stepsOpen && !canInstall && (
        <div className="p-3 rounded-xl bg-black/40 border border-white/10">
          <Steps instructions={instructions} />
        </div>
      )}

      {showApk && <p className="text-[11px] text-zinc-500 px-1">{APK_HINT}</p>}
    </div>
  );
}

/* ───────────────────────── Dashboard card ───────────────────────── */

export function InstallAppCard() {
  const { canInstall, installed } = useInstallApp();
  const showApk = useApkAvailable();
  const [helpOpen, setHelpOpen] = useState(false);
  const instructions = getInstallInstructions();

  async function handleClick() {
    if (installed) return;
    if (canInstall) {
      await promptInstallApp();
      setHelpOpen(false);
      return;
    }
    setHelpOpen((open) => !open);
  }

  return (
    <section className="p-6 sm:p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] flex flex-col lg:flex-row lg:items-center gap-6">
      <div className="w-12 h-12 rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center shrink-0">
        <Smartphone className="w-6 h-6" />
      </div>

      <div className="flex-1 space-y-1.5">
        <h2 className="font-display font-bold text-xl text-white tracking-tight">
          {installed ? 'PlacementOS is on this device' : 'Download the PlacementOS app'}
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
          {installed
            ? 'You are using the installed app. It opens full screen from your home screen, dock, or app list, and stays signed in with this account.'
            : showApk
            ? 'Get the Android app file (APK) straight to your Downloads folder, or install the lightweight web app. Both use this same website and stay signed in with your account.'
            : 'Install PlacementOS on your phone or computer. It uses this same website, opens like an app, and stays available from your home screen or dock.'}
        </p>

        {showApk && !installed && <p className="text-xs text-zinc-500 max-w-2xl">{APK_HINT}</p>}

        {helpOpen && !installed && (
          <ol className="pt-2 space-y-1 text-xs text-zinc-300 list-decimal pl-4 max-w-xl">
            {instructions.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
      </div>

      {!installed && (
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          {showApk && (
            <a
              href={APK_URL}
              download={APK_FILE_NAME}
              className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download APK</span>
            </a>
          )}

          <button
            type="button"
            onClick={handleClick}
            className={`px-6 py-3 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
              showApk
                ? 'bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-200 hover:text-white'
                : 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/25'
            }`}
          >
            {showApk ? <Globe className="w-4 h-4" /> : <Download className="w-4 h-4" />}
            <span>{showApk ? 'Install web app' : 'Download app'}</span>
          </button>
        </div>
      )}
    </section>
  );
}