import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, useNavigate } from 'react-router-dom';
import { usePlacement } from '../../context/PlacementContext';
import { InstallAppButton } from '../specialized/InstallAppButton';
import {
  X,
  Flame,
  LogOut,
  LayoutDashboard,
  Target,
  Code2,
  BookOpen,
  Building2,
  Clock,
  TrendingUp,
  Users,
} from 'lucide-react';

const icons = {
  '/workspace': LayoutDashboard,
  '/aptitude': Target,
  '/dsa': Code2,
  '/core-cs': BookOpen,
  '/companies': Building2,
  '/tests': Clock,
  '/performance': TrendingUp,
  '/alumni': Users,
};

export function MobileSidebar({ isOpen, onClose, navLinks }) {
  const navigate = useNavigate();
  const { userProfile, isAuthenticated, setIsProfileModalOpen, logout } = usePlacement();

  // Lock background scroll and close on Escape while the drawer is open
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return createPortal(
    <div
      className={`xl:hidden fixed inset-0 z-[70] ${isOpen ? '' : 'pointer-events-none'}`}
      aria-hidden={!isOpen}
    >
      {/* Dark backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Sliding panel */}
      <aside
        className={`absolute left-0 top-0 h-full w-[82%] max-w-[320px] bg-[#090a0f] border-r border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
      >
        {/* Top: logo + close */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.08] shrink-0">
          <span className="font-display font-bold text-xl text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-red-400">
            PlacementOS
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile card */}
        {isAuthenticated && (
          <button
            onClick={() => {
              onClose();
              setIsProfileModalOpen(true);
            }}
            className="mx-4 mt-4 flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10 text-left shrink-0"
          >
            <div className="w-10 h-10 rounded-full bg-red-600/30 text-red-300 flex items-center justify-center font-bold">
              {userProfile.name ? userProfile.name.charAt(0) : 'U'}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate">{userProfile.name}</div>
              <div className="flex items-center gap-1 text-xs text-red-300">
                <Flame className="w-3 h-3 fill-red-400 text-red-400" />
                {userProfile.currentStreak} day streak
              </div>
            </div>
          </button>
        )}

        {/* Links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
          {navLinks.map((link) => {
            const Icon = icons[link.to] || LayoutDashboard;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-red-600 text-white font-semibold shadow-[0_0_15px_rgba(239,68,68,0.35)]'
                      : 'text-zinc-300 hover:text-white hover:bg-white/[0.06]'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom: install + sign out */}
        <div className="px-4 py-4 border-t border-white/[0.08] space-y-3 shrink-0">
          <InstallAppButton className="w-full flex justify-center" />
          {isAuthenticated && (
            <button
              onClick={() => {
                onClose();
                logout();
                navigate('/');
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-sm text-zinc-300 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          )}
        </div>
      </aside>
    </div>,
    document.body
  );
}

export default MobileSidebar;