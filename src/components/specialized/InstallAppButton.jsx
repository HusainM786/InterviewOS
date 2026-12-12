import React, { useState, useRef, useEffect, useSyncExternalStore } from 'react';
import { Check, Download, Smartphone } from 'lucide-react';
import {
  getInstallAppServerSnapshot,
  getInstallAppSnapshot,
  getInstallInstructions,
  promptInstallApp,
  subscribeInstallApp,
} from '../../pwa/installApp';

export function useInstallApp() {
  return useSyncExternalStore(
    subscribeInstallApp,
    getInstallAppSnapshot,
    getInstallAppServerSnapshot,
  );
}

export function InstallAppButton({ className = '' }) {
  const { canInstall, installed } = useInstallApp();
  const [helpOpen, setHelpOpen] = useState(false);
  const rootRef = useRef(null);
  const instructions = getInstallInstructions();

  useEffect(() => {
    function handleClickOutside(event) {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setHelpOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
    <div className={`relative ${className}`} ref={rootRef}>
      <button
        type="button"
        onClick={handleClick}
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

      {helpOpen && !installed && (
        <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl bg-[#0c0d14] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-4 z-50">
          <p className="text-sm font-semibold text-white">{instructions.title}</p>
          <ol className="mt-2 space-y-1.5 text-xs text-zinc-300 list-decimal pl-4">
            {instructions.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

export function InstallAppCard() {
  const { canInstall, installed } = useInstallApp();
  const [helpOpen, setHelpOpen] = useState(false);
  const instructions = getInstallInstructions();

  async function handleClick() {
    if (installed) return;
    if (canInstall) {
      await promptInstallApp();
      setHelpOpen(false);
      return;
    }
    setHelpOpen(true);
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
            : 'Install PlacementOS on your phone or computer. It uses this same website, opens like an app, and stays available from your home screen or dock.'}
        </p>
        {helpOpen && !installed && (
          <ol className="pt-2 space-y-1 text-xs text-zinc-300 list-decimal pl-4 max-w-xl">
            {instructions.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        )}
      </div>
      {!installed && (
        <button
          type="button"
          onClick={handleClick}
          className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download app</span>
        </button>
      )}
    </section>
  );
}
