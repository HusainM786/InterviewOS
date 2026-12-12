import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Code2,
  BookOpen,
  Building2,
  Clock,
  Users,
  Trophy,
  Flame,
  CheckCircle2,
  Target,
  Sparkles,
  X,
  ExternalLink,
  LogIn,
  Download,
  Menu,
} from 'lucide-react';
import { InteractiveWavesBackground } from '../components/canvas/InteractiveWavesBackground';
import { usePlacement } from '../context/PlacementContext';
import {
  APK_DOWNLOAD_PATH,
  APK_FILE_NAME,
  isRunningInAndroidApp,
} from '../utils/appDownload';

const PLACEMENT_PROTOCOLS = {
  eliminationStrategy: {
    id: 'eliminationStrategy',
    tag: 'Round 1 Screening Protocol',
    title: 'The Aptitude Elimination Strategy',
    subtitle: 'Tactical execution rules to clear Tier-1 campus screening cutoffs without falling into negative marking traps.',
    sections: [
      {
        heading: '1. The 3-Pass Rule in Online Assessments',
        body: 'Pass 1 (First 20 mins): Solve all 100% confidence questions instantly (Percentages, Blood Relations, Synonyms). Pass 2 (Next 25 mins): Attack multi-step Quantitative problems (Time & Work, Speed & Distance). Pass 3 (Last 15 mins): Verify calculations; never guess blindly if negative marking applies.',
      },
      {
        heading: '2. Sectional Cutoff Protection',
        body: 'TCS, Infosys, and Cognizant enforce hard sectional cutoffs. Scoring 95% in Quant but 30% in Verbal will lead to immediate automated rejection. Balance your time strictly across all sections.',
      },
      {
        heading: '3. Mental Math & Vedic Shortcuts',
        body: 'Memorize squares up to 30, cubes up to 15, and fraction-to-percentage conversions (1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%) to cut per-question calculation time by over 45%.',
      },
    ],
  },
  starInterview: {
    id: 'starInterview',
    tag: 'Technical Interview Repertoire',
    title: 'The SDE Technical STAR Blueprint',
    subtitle: 'Standardized framework for structuring high-impact, 3-minute responses in Amazon and service MNC interviews.',
    sections: [
      {
        heading: '1. Situation: High-Stakes Context (30s)',
        body: 'State the engineering problem immediately with quantified constraints: "In our final-year capstone project, our IoT backend was dropping 18% of sensor packets under concurrent loads."',
      },
      {
        heading: '2. Task: Concrete Ownership (20s)',
        body: 'Define your exact role clearly: "I was directly responsible for designing the message queuing architecture and database write throttling."',
      },
      {
        heading: '3. Action: Algorithmic & Architectural Choices (90s)',
        body: 'Detail the concrete data structures and mechanisms chosen: "We introduced Redis caching with TTL eviction, reducing direct MongoDB write operations by 65%. I handled race conditions using optimistic locking."',
      },
      {
        heading: '4. Result: Verifiable Business & System Impact (40s)',
        body: 'Conclude with measurable numbers: "Throughput scaled from 200 req/sec to 1,400 req/sec with zero packet drops, and our team won the departmental technical award."',
      },
    ],
  },
  coreCsSOP: {
    id: 'coreCsSOP',
    tag: 'Foundational Knowledge SOP',
    title: 'Core CS 48-Hour Rapid Revision SOP',
    subtitle: 'The high-frequency concept checklist asked across 90%+ of technical placement interviews.',
    sections: [
      {
        heading: 'DBMS Mandatory Checklist',
        body: 'ACID properties (Atomicity, Consistency, Isolation, Durability) with banking transaction analogies, B+ Tree indexing vs Hash indexing, Normalization forms (1NF to 3NF & BCNF), and INNER vs LEFT JOIN query mechanics.',
      },
      {
        heading: 'Operating Systems Checklist',
        body: 'Process vs Thread memory layouts, Deadlock necessary conditions (Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait) and Banker\'s algorithm, Virtual Memory paging & page faults, and CPU scheduling algorithms.',
      },
      {
        heading: 'Computer Networks Checklist',
        body: 'TCP 3-way handshake & teardown, TCP vs UDP header sizes and reliability trade-offs, DNS recursive lookup workflow, and HTTP vs HTTPS TLS handshake.',
      },
    ],
  },
  alumniOutreach: {
    id: 'alumniOutreach',
    tag: 'Networking & Referral Protocol',
    title: 'Alumni Cold Outreach & Referral Protocol',
    subtitle: 'How to connect with college alumni at Amazon, Google, and TCS with respectful, high-conversion LinkedIn messages.',
    sections: [
      {
        heading: '1. Shared Institution Grounding',
        body: 'Always open with your shared college connection in the first sentence. Alumni are 4x more likely to accept connection requests from their alma mater juniors.',
      },
      {
        heading: '2. Zero Friction Ask',
        body: 'Never ask "Can you give me a referral?" in the very first message. Ask for advice on interview expectations or team culture first, and link your resume cleanly.',
      },
      {
        heading: '3. Follow-Up Courtesy',
        body: 'If an alumnus refers you or shares guidance, send a polite follow-up update within 2 weeks informing them of your test progress or interview rounds.',
      },
    ],
  },
};

export function HeroPage() {
  const navigate = useNavigate();
  const { userProfile, isAuthenticated, setIsAuthModalOpen, performanceStats } = usePlacement();
  const [activeProtocol, setActiveProtocol] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const inAndroidApp = isRunningInAndroidApp();

  return (
    <div className="min-h-screen w-full bg-[#06070a] text-white font-sans relative selection:bg-red-500/30 selection:text-white overflow-x-hidden">
      {/* ───────────────────────────────────────────────────────────── */}
      {/* INTERACTIVE WAVES CANVAS (Black & Crimson Physics) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <InteractiveWavesBackground
          lineColor="rgba(239, 68, 68, 0.13)"
          backgroundColor="transparent"
          waveSpeedX={0.012}
          waveSpeedY={0.005}
          waveAmpX={32}
          waveAmpY={16}
          friction={0.925}
          tension={0.007}
          maxCursorMove={120}
          xGap={14}
          yGap={36}
          showCursorDot={false}
        />
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* Multi-Stop Ambient Atmospheric Lighting Pools (Black & Crimson) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div
        className="pointer-events-none fixed -top-48 left-1/2 -translate-x-1/2 w-[1150px] h-[550px] opacity-45 blur-[140px] rounded-full z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.38), rgba(225, 29, 72, 0.22), rgba(159, 18, 57, 0.08), transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none fixed top-24 -right-40 w-[680px] h-[520px] opacity-25 blur-[130px] rounded-full z-0"
        style={{
          background: 'radial-gradient(circle, rgba(244, 63, 94, 0.28), rgba(225, 29, 72, 0.12), transparent 70%)',
        }}
      />

      {/* ───────────────────────────────────────────────────────────── */}
      {/* HERO NAVIGATION BAR */}
      {/* ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full bg-[#090a0f]/95 backdrop-blur-md border-b border-white/[0.08] px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-3">
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-3 cursor-pointer select-none shrink-0"
        >
          <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-red-400">
            PlacementOS
          </span>
          <span className="hidden xl:inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-400 border border-red-500/20">
            Campus & Job Prep
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs text-zinc-400 font-medium">
          <button onClick={() => navigate('/aptitude')} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
            Aptitude Arena
          </button>
          <button onClick={() => navigate('/dsa')} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
            DSA Studio
          </button>
          <button onClick={() => navigate('/core-cs')} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
            Core CS Hub
          </button>
          <button onClick={() => navigate('/companies')} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
            Company Tracks
          </button>
          <button onClick={() => navigate('/tests')} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
            Mock Tests
          </button>
          <button onClick={() => navigate('/alumni')} className="hover:text-white transition-colors cursor-pointer whitespace-nowrap">
            Alumni Network
          </button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {!inAndroidApp && (
            <a
              href={APK_DOWNLOAD_PATH}
              download={APK_FILE_NAME}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white/[0.05] hover:bg-red-600 text-zinc-200 hover:text-white border border-white/10 hover:border-transparent text-[11px] sm:text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
              title="Download PlacementOS APK"
            >
              <Download className="w-3.5 h-3.5 text-red-400" />
              <span className="sm:hidden">APK</span>
              <span className="hidden sm:inline">Get APK</span>
            </a>
          )}

          {isAuthenticated ? (
            <button
              onClick={() => navigate('/workspace')}
              className="px-4 sm:px-5 py-2 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-md shadow-red-600/30 flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="hidden sm:flex px-4 py-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-white transition-colors cursor-pointer items-center gap-1.5"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
              <button
                onClick={() => navigate('/workspace')}
                className="px-4 sm:px-5 py-2 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-md shadow-red-600/30 flex items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Enter Arena</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            title="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-[#0c0d14]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl p-4 z-50 space-y-3">
            <div className="grid grid-cols-2 gap-2 max-w-lg mx-auto">
              {[
                { label: 'Aptitude Arena', to: '/aptitude' },
                { label: 'DSA Studio', to: '/dsa' },
                { label: 'Core CS Hub', to: '/core-cs' },
                { label: 'Company Tracks', to: '/companies' },
                { label: 'Mock Tests', to: '/tests' },
                { label: 'Alumni Network', to: '/alumni' },
              ].map((item) => (
                <button
                  key={item.to}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate(item.to);
                  }}
                  className="p-3 rounded-xl bg-white/[0.03] border border-white/5 text-xs font-medium text-zinc-200 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer text-center"
                >
                  {item.label}
                </button>
              ))}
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
              {!isAuthenticated && (
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="sm:hidden py-2.5 px-4 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* FLAGSHIP HERO HEADLINE & CTA */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="relative z-10 pt-12 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-12 max-w-5xl mx-auto text-center space-y-6 sm:space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-xs text-red-300 font-semibold tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-red-400" />
          <span>CAMPUS PLACEMENT COMMAND SYSTEM • BATCH 2026/2027 & OFF-CAMPUS</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.08]">
          Crack Campus Placements &{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-100 to-red-400">
            Secure Elite SDE Offers.
          </span>
        </h1>

        <p className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-sans">
          The all-in-one preparation platform built specifically for final-year college students and early-career job seekers.
          Master aptitude, code DSA in your browser, revise core CS fundamentals, and practice real company PYQs.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => navigate('/workspace')}
            className="px-8 py-4 rounded-full bg-red-600 hover:bg-red-500 text-white text-sm font-semibold shadow-xl shadow-red-600/30 flex items-center gap-2.5 transition-all cursor-pointer hover:scale-105"
          >
            <span>Enter Placement Arena</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => navigate('/companies')}
            className="px-8 py-4 rounded-full bg-[#0f1118] hover:bg-[#151823] border border-white/10 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Explore Company Playbooks
          </button>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* LIVE METRIC COUNTERS (STUDIO CARDS) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="relative z-10 px-6 sm:px-12 max-w-6xl mx-auto pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-6 rounded-3xl bg-[#0f1118] border border-white/[0.07] studio-card-shadow space-y-1">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
              <span>Study Streak</span>
              <Flame className="w-4 h-4 text-red-400 fill-red-400" />
            </div>
            <div className="font-display font-bold text-3xl text-white">
              {performanceStats.currentStreak} Days
            </div>
            <p className="text-[11px] text-zinc-400">Consecutive daily prep</p>
          </div>

          <div className="p-6 rounded-3xl bg-[#0f1118] border border-white/[0.07] studio-card-shadow space-y-1">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
              <span>Questions Solved</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-display font-bold text-3xl text-white">
              {userProfile.totalQuestionsSolved}
            </div>
            <p className="text-[11px] text-zinc-400">Across all domains</p>
          </div>

          <div className="p-6 rounded-3xl bg-[#0f1118] border border-white/[0.07] studio-card-shadow space-y-1">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
              <span>Test Accuracy</span>
              <Trophy className="w-4 h-4 text-purple-400" />
            </div>
            <div className="font-display font-bold text-3xl text-white">
              {performanceStats.avgTestScore}%
            </div>
            <p className="text-[11px] text-emerald-400">Above campus cutoffs</p>
          </div>

          <div className="p-6 rounded-3xl bg-[#0f1118] border border-white/[0.07] studio-card-shadow space-y-1">
            <div className="flex items-center justify-between text-zinc-400 text-xs font-semibold">
              <span>Target Recruiters</span>
              <Target className="w-4 h-4 text-amber-400" />
            </div>
            <div className="font-display font-bold text-3xl text-white">
              {userProfile.targetCompanies.length}
            </div>
            <p className="text-[11px] text-zinc-400">TCS, Amazon, Infosys</p>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 6 CORE CAPABILITY MODULES (INTERACTIVE GRID) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="relative z-10 px-6 sm:px-12 max-w-6xl mx-auto pb-24 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Placement Modules
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Everything Built Into One Unified System
          </h2>
          <p className="text-zinc-400 text-sm max-w-2xl mx-auto">
            Click on any module to jump straight into active preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Aptitude Arena */}
          <div
            onClick={() => navigate('/aptitude')}
            className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/40 crimson-glass-card transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-red-300 transition-colors">
                Aptitude Practice Arena
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Quantitative, Logical Reasoning, and Verbal Ability sorted by topic and difficulty, with instant step-by-step explanations.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-400 group-hover:text-white transition-colors pt-2 border-t border-white/5">
              <span>Start Practice</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: DSA Coding Studio */}
          <div
            onClick={() => navigate('/dsa')}
            className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/40 crimson-glass-card transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-emerald-300 transition-colors">
                DSA Coding Studio
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Curated data structures and algorithms with an in-browser code editor supporting Python, Java, C++, and JavaScript.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-400 group-hover:text-white transition-colors pt-2 border-t border-white/5">
              <span>Open Studio</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Core CS Revision */}
          <div
            onClick={() => navigate('/core-cs')}
            className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/40 crimson-glass-card transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-purple-300 transition-colors">
                Core CS Revision Hub
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                DBMS, Operating Systems, Computer Networks, OOPs, and Digital Logic broken into bite-sized cheat sheets and 5-min quizzes.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-400 group-hover:text-white transition-colors pt-2 border-t border-white/5">
              <span>Read Notes & Take Quizzes</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Company Playbooks */}
          <div
            onClick={() => navigate('/companies')}
            className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/40 crimson-glass-card transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-amber-300 transition-colors">
                Company Tracks & PYQs
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Detailed hiring rounds, exam patterns, CTC breakdowns, and real previous-year questions for TCS, Infosys, Wipro, and Amazon.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-400 group-hover:text-white transition-colors pt-2 border-t border-white/5">
              <span>Explore Playbooks</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 5: Timed Mock Tests */}
          <div
            onClick={() => navigate('/tests')}
            className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/40 crimson-glass-card transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-red-300 transition-colors">
                Timed Mock Assessments
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Real exam countdown simulator with question palette, auto-scoring, results analysis, and detailed answer explanations.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-400 group-hover:text-white transition-colors pt-2 border-t border-white/5">
              <span>Start Assessment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 6: Alumni Connect */}
          <div
            onClick={() => navigate('/alumni')}
            className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/40 crimson-glass-card transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-sky-300 transition-colors">
                Alumni LinkedIn Connect
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                Connect directly with seniors from your college working at top tech firms, equipped with 1-click polite outreach message copy.
              </p>
            </div>
            <div className="flex items-center justify-between text-xs text-zinc-400 group-hover:text-white transition-colors pt-2 border-t border-white/5">
              <span>Connect on LinkedIn</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* EXECUTIVE PLACEMENT PLAYBOOKS (ACCESSIBLE MODAL TRIGGER) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="relative z-10 px-6 sm:px-12 max-w-6xl mx-auto pb-24 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-red-400">
            Placement Protocols
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Tested Strategies for High-Stakes Drives
          </h2>
          <p className="text-zinc-400 text-sm max-w-2xl mx-auto font-sans">
            Standard operating procedures to eliminate interview anxiety and maximize test clearance rates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.values(PLACEMENT_PROTOCOLS).map((protocol) => (
            <div
              key={protocol.id}
              onClick={() => setActiveProtocol(protocol)}
              className="p-7 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/40 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
            >
              <div>
                <span className="text-[11px] font-semibold text-red-400 uppercase tracking-wider block mb-1">
                  {protocol.tag}
                </span>
                <h3 className="font-display font-bold text-xl text-white group-hover:text-red-300 transition-colors mb-2">
                  {protocol.title}
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  {protocol.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400 group-hover:text-white transition-colors">
                <span>Read Full Protocol</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* ACCESSIBLE MODAL FOR PROTOCOLS */}
      {/* ───────────────────────────────────────────────────────────── */}
      {activeProtocol && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/85 transition-opacity"
            onClick={() => setActiveProtocol(null)}
          />

          <div className="relative w-full max-w-2xl bg-[#0c0d14] border border-white/10 rounded-3xl shadow-2xl p-6 sm:p-8 z-10 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-red-400 block mb-1">
                  {activeProtocol.tag}
                </span>
                <h3 className="font-display font-bold text-xl text-white">
                  {activeProtocol.title}
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  {activeProtocol.subtitle}
                </p>
              </div>

              <button
                onClick={() => setActiveProtocol(null)}
                className="p-2 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {activeProtocol.sections.map((sec, idx) => (
                <div key={idx} className="space-y-1.5 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <h4 className="text-xs font-semibold text-white">
                    {sec.heading}
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setActiveProtocol(null)}
                className="px-6 py-2 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-md shadow-red-600/30 cursor-pointer transition-colors"
              >
                Dismiss Protocol
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ───────────────────────────────────────────────────────────── */}
      {/* MINIMALIST FOOTER */}
      {/* ───────────────────────────────────────────────────────────── */}
      <footer className="py-12 px-6 sm:px-12 border-t border-white/[0.08] relative z-10 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-sans">
        <div>
          <span className="text-zinc-300 font-medium">PlacementOS</span> • Complete Campus & Off-Campus Placement Preparation
        </div>
        <div className="flex items-center gap-6 text-zinc-400">
          <button
            onClick={() => setActiveProtocol(PLACEMENT_PROTOCOLS.eliminationStrategy)}
            className="hover:text-zinc-200 transition-colors cursor-pointer"
          >
            Aptitude Strategy
          </button>
          <button
            onClick={() => setActiveProtocol(PLACEMENT_PROTOCOLS.alumniOutreach)}
            className="hover:text-zinc-200 transition-colors cursor-pointer"
          >
            Alumni Outreach
          </button>
          <button
            onClick={() => navigate('/workspace')}
            className="text-red-400 hover:text-red-300 transition-colors cursor-pointer"
          >
            Enter Platform →
          </button>
        </div>
      </footer>
    </div>
  );
}

export default HeroPage;
