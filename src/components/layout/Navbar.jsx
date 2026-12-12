import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { usePlacement } from '../../context/PlacementContext';
import {
  APK_DOWNLOAD_PATH,
  APK_FILE_NAME,
  isRunningInAndroidApp,
} from '../../utils/appDownload';
import {
  Flame,
  LogIn,
  LogOut,
  Plus,
  ChevronDown,
  Target,
  Code2,
  BookOpen,
  Building2,
  Clock,
  Users,
  Menu,
  X,
  Download,
  Smartphone,
} from 'lucide-react';

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    userProfile,
    isAuthenticated,
    setIsAuthModalOpen,
    setIsProfileModalOpen,
    logout,
  } = usePlacement();

  const [isActionsDropdownOpen, setIsActionsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const actionsRef = useRef(null);
  const inAndroidApp = isRunningInAndroidApp();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (actionsRef.current && !actionsRef.current.contains(event.target)) {
        setIsActionsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Dashboard', to: '/workspace' },
    { name: 'Aptitude', to: '/aptitude' },
    { name: 'DSA Arena', to: '/dsa' },
    { name: 'Core CS', to: '/core-cs' },
    { name: 'Company Tracks', to: '/companies' },
    { name: 'Mock Tests', to: '/tests' },
    { name: 'Progress', to: '/performance' },
    { name: 'Alumni Connect', to: '/alumni' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090a0f]/95 backdrop-blur-md border-b border-white/[0.08] px-3 sm:px-5 2xl:px-10 h-16 sm:h-20 flex items-center justify-between gap-2">
      {/* Brand Logo Wordmark */}
      <div
        onClick={() => navigate(isAuthenticated ? '/workspace' : '/')}
        className="flex items-center gap-2.5 cursor-pointer select-none group shrink-0"
        title="PlacementOS Home"
      >
        <span className="font-display font-bold text-base sm:text-xl 2xl:text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-red-400">
          PlacementOS
        </span>
        <span className="hidden 2xl:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-400 border border-red-500/20 whitespace-nowrap">
          IIIT Naya Raipur
        </span>
      </div>

      {/* Pure Typography Segmented Navigation Bar (Desktop 1280px+) */}
      <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 p-1 rounded-full bg-white/[0.03] border border-white/10 min-w-0">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`px-2.5 2xl:px-3 py-1.5 rounded-full text-[11px] 2xl:text-xs font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-red-600 text-white font-semibold shadow-[0_0_15px_rgba(239,68,68,0.35)]'
                  : 'text-zinc-300 hover:text-white hover:bg-white/[0.06]'
              }`}
            >
              {link.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Right Controls: APK Download, Quick Action, Streak, Profile & Logout */}
      <div className="flex items-center gap-1.5 2xl:gap-2 shrink-0">
        {/* Download Android APK Button (Menu Bar - visible on phone & desktop) */}
        {!inAndroidApp && (
          <a
            href={APK_DOWNLOAD_PATH}
            download={APK_FILE_NAME}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 2xl:px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-red-600 text-zinc-200 hover:text-white border border-white/10 hover:border-transparent text-[11px] 2xl:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
            title="Download PlacementOS APK"
          >
            <Download className="w-3.5 h-3.5 text-red-400" />
            <span className="sm:hidden">APK</span>
            <span className="hidden sm:inline">Get APK</span>
          </a>
        )}

        {/* + Quick Action Menu */}
        <div className="relative hidden sm:block" ref={actionsRef}>
          <button
            type="button"
            onClick={() => setIsActionsDropdownOpen((prev) => !prev)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-red-600/15 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/30 hover:border-transparent text-[11px] 2xl:text-xs font-semibold transition-all cursor-pointer shadow-sm whitespace-nowrap"
            title="Quick Actions"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden 2xl:inline">Quick Action</span>
            <ChevronDown className="w-3 h-3 text-red-400" />
          </button>

          {isActionsDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-[#0c0d14] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="p-1 space-y-1 font-sans text-xs">
                <button
                  type="button"
                  onClick={() => {
                    navigate('/aptitude');
                    setIsActionsDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Target className="w-3.5 h-3.5 text-red-400" />
                  <span>Practice Aptitude</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigate('/dsa');
                    setIsActionsDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Solve DSA Challenge</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigate('/core-cs');
                    setIsActionsDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                  <span>5-Min Core CS Quiz</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigate('/companies');
                    setIsActionsDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Building2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Company PYQ Playbooks</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigate('/tests');
                    setIsActionsDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Clock className="w-3.5 h-3.5 text-red-400" />
                  <span>Take Timed Mock Test</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigate('/alumni');
                    setIsActionsDropdownOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Users className="w-3.5 h-3.5 text-sky-400" />
                  <span>Connect with Alumni</span>
                </button>

                {!inAndroidApp && (
                  <a
                    href={APK_DOWNLOAD_PATH}
                    download={APK_FILE_NAME}
                    onClick={() => setIsActionsDropdownOpen(false)}
                    className="w-full text-left px-3 py-2 rounded-xl text-red-300 hover:text-white hover:bg-red-600/20 border-t border-white/5 mt-1 pt-2 transition-colors cursor-pointer flex items-center gap-2 font-medium"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-red-400" />
                    <span>Download Android App (APK)</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Streak Pill */}
        <div
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-[11px] 2xl:text-xs font-semibold text-red-300 whitespace-nowrap"
          title={`${userProfile.currentStreak} day study streak`}
        >
          <Flame className="w-3.5 h-3.5 text-red-400 fill-red-400" />
          <span className="2xl:hidden">{userProfile.currentStreak}d</span>
          <span className="hidden 2xl:inline">{userProfile.currentStreak} Days</span>
        </div>

        {/* Authenticated Profile & Logout Button */}
        {isAuthenticated ? (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[11px] 2xl:text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
              title="Edit Profile"
            >
              <div className="w-5 h-5 rounded-full bg-red-600/30 text-red-300 flex items-center justify-center text-[10px] font-bold shrink-0">
                {userProfile.name ? userProfile.name.charAt(0) : 'U'}
              </div>
              <span className="hidden md:inline max-w-[85px] 2xl:max-w-[120px] truncate">{userProfile.name}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/', { replace: true });
              }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-red-500/10 hover:bg-red-600 border border-red-500/25 hover:border-transparent text-red-300 hover:text-white text-[11px] 2xl:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
              title="Logout to Sign In page"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        )}

        {/* Mobile / Tablet Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="xl:hidden p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          title="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Navigation Dropdown Overlay */}
      {isMobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-[#0c0d14]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl p-4 z-50 animate-in slide-in-from-top-2 duration-150 space-y-3">
          <div className="grid grid-cols-2 gap-2 max-w-lg mx-auto">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`p-3 rounded-xl text-xs font-medium transition-colors cursor-pointer text-center ${
                    isActive
                      ? 'bg-red-600 text-white font-semibold shadow-md shadow-red-600/30'
                      : 'bg-white/[0.02] border border-white/5 text-zinc-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {link.name}
                </NavLink>
              );
            })}
          </div>

          <div className="max-w-lg mx-auto pt-2 border-t border-white/10 flex flex-col sm:flex-row gap-2">
            {!inAndroidApp && (
              <a
                href={APK_DOWNLOAD_PATH}
                download={APK_FILE_NAME}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl bg-red-600/15 hover:bg-red-600 border border-red-500/30 text-red-200 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Android App (.apk)</span>
              </a>
            )}

            {isAuthenticated && (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  logout();
                  navigate('/', { replace: true });
                }}
                className="py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-red-600/20 border border-white/10 text-zinc-200 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <LogOut className="w-3.5 h-3.5 text-red-400" />
                <span>Logout ({userProfile.name})</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
