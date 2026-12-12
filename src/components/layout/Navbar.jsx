import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { usePlacement } from '../../context/PlacementContext';
import { InstallAppButton } from '../specialized/InstallAppButton';
import { MobileSidebar } from './MobileSidebar';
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
} from 'lucide-react';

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

const quickActions = [
  { label: 'Practice Aptitude', to: '/aptitude', Icon: Target, color: 'text-red-400' },
  { label: 'Solve DSA Challenge', to: '/dsa', Icon: Code2, color: 'text-emerald-400' },
  { label: '5-Min Core CS Quiz', to: '/core-cs', Icon: BookOpen, color: 'text-purple-400' },
  { label: 'Company PYQ Playbooks', to: '/companies', Icon: Building2, color: 'text-amber-400' },
  { label: 'Take Timed Mock Test', to: '/tests', Icon: Clock, color: 'text-red-400' },
  { label: 'Connect with Alumni', to: '/alumni', Icon: Users, color: 'text-sky-400' },
];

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

  // Close mobile sidebar on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#090a0f] border-b border-white/[0.08] px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-2">
      {/* Left: hamburger (phone/tablet) + brand */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          className="xl:hidden shrink-0 p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div
          onClick={() => navigate(isAuthenticated ? '/workspace' : '/')}
          className="flex items-center gap-3 cursor-pointer select-none min-w-0"
          title="PlacementOS Home"
        >
          <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-red-400 truncate">
            PlacementOS
          </span>
          <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-400 border border-red-500/20">
            IIIT Naya Raipur
          </span>
        </div>
      </div>

      {/* Desktop segmented navigation (xl and up only) */}
      <nav className="hidden xl:flex items-center gap-1.5 p-1 rounded-full bg-white/[0.03] border border-white/10">
        {navLinks.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-150 cursor-pointer ${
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

      {/* Right controls */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Quick Action (hidden on phones, those links are in the sidebar) */}
        <div className="relative hidden md:block" ref={actionsRef}>
          <button
            type="button"
            onClick={() => setIsActionsDropdownOpen((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600/15 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/30 hover:border-transparent text-xs font-semibold transition-all cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Quick Action</span>
            <ChevronDown className="w-3 h-3 text-red-400" />
          </button>

          {isActionsDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-[#0c0d14] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-1.5 z-50">
              <div className="p-1 space-y-1 font-sans text-xs">
                {quickActions.map(({ label, to, Icon, color }) => (
                  <button
                    key={to}
                    type="button"
                    onClick={() => {
                      navigate(to);
                      setIsActionsDropdownOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Icon className={`w-3.5 h-3.5 ${color}`} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <InstallAppButton className="hidden sm:block" />

        {/* Streak pill */}
        <div
          className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-300 whitespace-nowrap"
          title={`${userProfile.currentStreak} day study streak`}
        >
          <Flame className="w-3.5 h-3.5 text-red-400 fill-red-400" />
          <span>{userProfile.currentStreak} Days</span>
        </div>

        {/* Profile / Sign in */}
        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center gap-2 px-2 sm:px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-white transition-colors cursor-pointer whitespace-nowrap"
              title="Edit Profile"
            >
              <div className="w-5 h-5 rounded-full bg-red-600/30 text-red-300 flex items-center justify-center text-[10px] font-bold">
                {userProfile.name ? userProfile.name.charAt(0) : 'U'}
              </div>
              <span className="hidden sm:inline">{userProfile.name}</span>
            </button>

            <button
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="hidden sm:block p-1.5 rounded-full hover:bg-white/10 text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsAuthModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 transition-colors cursor-pointer whitespace-nowrap"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Sign In</span>
          </button>
        )}
      </div>

      {/* Left slide-in sidebar (phone/tablet) */}
      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navLinks={navLinks}
      />
    </header>
  );
}

export default Navbar;