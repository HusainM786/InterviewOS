import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PlacementProvider, usePlacement } from './context/PlacementContext';
import { Layout } from './components/layout/Layout';
import { AuthGatewayPage } from './pages/AuthGatewayPage';
import { HeroPage } from './pages/HeroPage';
import { HomePage } from './pages/HomePage';
import { AptitudePage } from './pages/AptitudePage';
import { DsaArenaPage } from './pages/DsaArenaPage';
import { CoreSubjectsPage } from './pages/CoreSubjectsPage';
import { CompanyTracksPage } from './pages/CompanyTracksPage';
import { AssessmentsPage } from './pages/AssessmentsPage';
import { PerformancePage } from './pages/PerformancePage';
import { AlumniConnectPage } from './pages/AlumniConnectPage';
import { AuthModal } from './components/specialized/AuthModal';
import { ProfileModal } from './components/specialized/ProfileModal';
import { CodeEditorModal } from './components/specialized/CodeEditorModal';
import { TimedTestModal } from './components/specialized/TimedTestModal';
import { AlumniMessageModal } from './components/specialized/AlumniMessageModal';

// Global Overlays mounted at root so they are available from every route (including / HeroPage)
function GlobalAppOverlays() {
  const { toasts } = usePlacement();

  return (
    <>
      <AuthModal />
      <ProfileModal />
      <CodeEditorModal />
      <TimedTestModal />
      <AlumniMessageModal />

      {/* Toast Notification Stack */}
      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 sm:max-w-sm z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto px-5 py-3 rounded-xl border shadow-xl text-xs font-medium transition-all ${
              toast.type === 'success'
                ? 'bg-[#151013] border-red-500/40 text-red-200 shadow-red-950/40'
                : 'bg-[#121319] border-white/10 text-zinc-200 shadow-black/60'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </>
  );
}

export function App() {
  return (
    <PlacementProvider>
      <BrowserRouter>
        {/* Global modals and notifications mounted everywhere */}
        <GlobalAppOverlays />

        <Routes>
          {/* Root Route: Dedicated Sign In / Sign Up Gateway */}
          <Route path="/" element={<AuthGatewayPage />} />
          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="/register" element={<Navigate to="/" replace />} />
          <Route path="/hero" element={<HeroPage />} />
          <Route path="/overview" element={<HeroPage />} />

          {/* Protected Mission Control & Workspace Views (Requires Auth) */}
          <Route element={<Layout />}>
            <Route path="/workspace" element={<HomePage />} />
            <Route path="/dashboard" element={<Navigate to="/workspace" replace />} />
            <Route path="/aptitude" element={<AptitudePage />} />
            <Route path="/dsa" element={<DsaArenaPage />} />
            <Route path="/core-cs" element={<CoreSubjectsPage />} />
            <Route path="/companies" element={<CompanyTracksPage />} />
            <Route path="/tests" element={<AssessmentsPage />} />
            <Route path="/performance" element={<PerformancePage />} />
            <Route path="/alumni" element={<AlumniConnectPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PlacementProvider>
  );
}

export default App;
