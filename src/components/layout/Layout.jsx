import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Navbar } from './Navbar';
import { InteractiveWavesBackground } from '../canvas/InteractiveWavesBackground';
import { usePlacement } from '../../context/PlacementContext';

export function Layout() {
  const { isAuthenticated } = usePlacement();

  // If not authenticated, require login first before entering workspace
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-[#06070a] text-zinc-100 flex flex-col relative selection:bg-red-600/30 selection:text-white font-sans overflow-x-hidden">
      {/* ───────────────────────────────────────────────────────────── */}
      {/* INTERACTIVE WAVES BACKGROUND CANVAS (matching localhost:5174) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <InteractiveWavesBackground
          lineColor="rgba(239, 68, 68, 0.12)"
          backgroundColor="transparent"
          waveSpeedX={0.012}
          waveSpeedY={0.005}
          waveAmpX={30}
          waveAmpY={15}
          friction={0.925}
          tension={0.007}
          maxCursorMove={120}
          xGap={14}
          yGap={36}
          showCursorDot={false}
        />
      </div>

      {/* Multi-Stop Ambient Atmospheric Lighting Pools */}
      <div
        className="pointer-events-none fixed -top-48 left-1/2 -translate-x-1/2 w-[1150px] h-[550px] opacity-40 blur-[140px] rounded-full z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.35), rgba(225, 29, 72, 0.2), rgba(159, 18, 57, 0.08), transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none fixed top-24 -right-40 w-[680px] h-[520px] opacity-20 blur-[130px] rounded-full z-0"
        style={{
          background: 'radial-gradient(circle, rgba(244, 63, 94, 0.25), rgba(225, 29, 72, 0.1), transparent 70%)',
        }}
      />

      {/* Sticky Header */}
      <Navbar />

      {/* Main Content Area - Generous, Unsquished Spacing */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3.5 sm:px-8 lg:px-12 py-6 sm:py-10 relative z-10">
        <Outlet />
      </main>

      {/* Sleek Minimal Footer */}
      <footer className="border-t border-white/[0.07] py-8 sm:py-10 px-4 sm:px-12 text-center text-xs text-zinc-500 relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-[calc(2rem+env(safe-area-inset-bottom))]">
        <div>
          <span className="text-zinc-300 font-medium">PlacementOS</span> • Complete Campus & Off-Campus Preparation
        </div>
        <div className="flex items-center gap-6 text-zinc-400">
          <span>TCS • Infosys • Wipro • Amazon • Accenture</span>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
