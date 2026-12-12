import React from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlacement } from '../context/PlacementContext';
import { InstallAppCard } from '../components/specialized/InstallAppButton';
import {
  Flame,
  CheckCircle2,
  Clock,
  ArrowRight,
  Code2,
  BookOpen,
  Trophy,
  Target,
  Users,
  Compass
} from 'lucide-react';

export function HomePage() {
  const navigate = useNavigate();
  const { userProfile, performanceStats, setActiveCodeProblem, dsaProblems, mockTests, setActiveTimedTest } = usePlacement();

  const dailyDsaProblem = dsaProblems[0]; // Two Sum

  return (
    <div className="space-y-10">
      {/* ───────────────────────────────────────────────────────────── */}
      {/* WELCOME HERO BANNER (Spacious, Clean, Student-First) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#131118] via-[#0d0f15] to-[#06070a] border border-white/[0.08] relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
              Welcome back, {userProfile.name}
            </span>
            <span className="text-xs text-zinc-400">
              {userProfile.college} • {userProfile.graduationYear}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-snug">
            Everything you need to crack your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-300 via-red-400 to-rose-400">
              Campus & Off-Campus Placements
            </span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-sans max-w-2xl">
            Practice company previous-year questions, master aptitude topics, code DSA in your browser, and revise core CS fundamentals with simple, clear explanations.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => navigate('/aptitude')}
              className="px-6 py-3 rounded-full bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-lg shadow-red-600/25 flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Start Daily Practice</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/companies')}
              className="px-6 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Explore Company Tracks
            </button>
          </div>
        </div>
      </section>

      <InstallAppCard />

      {/* ───────────────────────────────────────────────────────────── */}
      {/* KEY METRICS & DAILY STREAK (Generous 4-Column Cards) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/30 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Study Streak</span>
            <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
              <Flame className="w-5 h-5 fill-red-400 text-red-400" />
            </div>
          </div>
          <div className="font-display font-bold text-3xl text-white mb-1">
            {performanceStats.currentStreak} Days
          </div>
          <p className="text-xs text-zinc-400">Practice daily to stay sharp before company exams</p>
        </div>

        <div className="p-6 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/30 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Questions Solved</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div className="font-display font-bold text-3xl text-white mb-1">
            {userProfile.totalQuestionsSolved}
          </div>
          <p className="text-xs text-zinc-400">Across Aptitude, Core CS, and DSA</p>
        </div>

        <div className="p-6 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/30 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Test Accuracy</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-purple-400" />
            </div>
          </div>
          <div className="font-display font-bold text-3xl text-white mb-1">
            {performanceStats.avgTestScore}%
          </div>
          <p className="text-xs text-zinc-400">Above typical first-round campus cutoffs</p>
        </div>

        <div className="p-6 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/30 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Dream Companies</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Target className="w-5 h-5 text-amber-400" />
            </div>
          </div>
          <div className="font-display font-bold text-3xl text-white mb-1">
            {userProfile.targetCompanies.length}
          </div>
          <p className="text-xs text-zinc-400">TCS, Amazon, Infosys, and more</p>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* TODAY'S FOCUSED ACTIONS (Generous 2-Column Section) */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-2xl text-white">Recommended for Today</h2>
          <span className="text-xs text-zinc-400">Curated based on your target companies</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Daily DSA Problem */}
          <div className="p-7 rounded-3xl bg-[#0f1118] border border-white/[0.07] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {dailyDsaProblem.difficulty}
                </span>
                <span className="text-xs font-mono text-zinc-400">{dailyDsaProblem.tag}</span>
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                {dailyDsaProblem.title}
              </h3>
              <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                {dailyDsaProblem.description}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {dailyDsaProblem.companies.map((c) => (
                  <span key={c} className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.03] text-zinc-300 border border-white/5">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => setActiveCodeProblem(dailyDsaProblem)}
              className="w-full py-2.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-md shadow-red-600/25 transition-colors cursor-pointer"
            >
              <Code2 className="w-4 h-4" />
              <span>Solve in Browser Code Editor</span>
            </button>
          </div>

          {/* Card 2: Core CS Revision */}
          <div className="p-7 rounded-3xl bg-[#0f1118] border border-white/[0.07] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/10 text-purple-300 border border-purple-500/20">
                  5-Min Quick Quiz
                </span>
                <span className="text-xs text-zinc-400">Core Subject</span>
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                DBMS: ACID Properties & SQL
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Review fundamental database transaction guarantees and practice 3 questions asked in almost every technical interview.
              </p>
              <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 text-xs text-zinc-300 space-y-1">
                <strong className="text-zinc-200 block text-[11px]">Quick Concept:</strong>
                <span>Atomicity: All operations succeed or none do. Prevents half-completed bank transfers.</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/core-cs')}
              className="w-full py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-red-400" />
              <span>Read Notes & Take Quiz</span>
            </button>
          </div>

          {/* Card 3: Target Company PYQ */}
          <div className="p-7 rounded-3xl bg-[#0f1118] border border-white/[0.07] flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
                  TCS NQT Track
                </span>
                <span className="text-xs text-zinc-400">Campus Favorite</span>
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                Previous-Year Questions (PYQs)
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Explore the complete 3-round hiring blueprint for TCS (Foundation + Advanced) including packages up to 9 LPA.
              </p>
              <div className="p-3 rounded-2xl bg-red-950/20 border border-red-500/20 text-xs text-red-200">
                <strong className="text-red-300 block text-[11px]">Exam Pattern Highlight:</strong>
                <span>Negative marking applies in Foundation Quant; Advanced section contains coding questions in C/C++/Java/Python.</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/companies')}
              className="w-full py-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>View Company Tracks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* UPCOMING TESTS & ALUMNI NETWORK SECTION */}
      {/* ───────────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Upcoming Mock Tests */}
        <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-xl text-white">Upcoming Timed Mock Tests</h3>
              <p className="text-xs text-zinc-400 mt-1">Simulate real campus recruitment tests under countdown timers</p>
            </div>
            <button
              onClick={() => navigate('/tests')}
              className="text-xs text-red-400 hover:text-red-300 font-semibold cursor-pointer"
            >
              View All →
            </button>
          </div>

          <div className="space-y-4">
            {mockTests.slice(0, 2).map((test) => (
              <div
                key={test.id}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/10 text-red-300 border border-red-500/20">
                      {test.company}
                    </span>
                    <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {test.durationMinutes} mins
                    </span>
                  </div>
                  <h4 className="font-bold text-sm text-white">{test.title}</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">{test.totalQuestions} Questions • {test.difficulty}</p>
                </div>

                <button
                  onClick={() => setActiveTimedTest(test)}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  Start Test
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Alumni Connect Spotlight */}
        <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-xl text-white">Institute Alumni Network</h3>
                <p className="text-xs text-zinc-400 mt-1">Connect with seniors from your college working at top companies</p>
              </div>
              <button
                onClick={() => navigate('/alumni')}
                className="text-xs text-red-400 hover:text-red-300 font-semibold cursor-pointer"
              >
                Browse All →
              </button>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed font-sans mb-4">
              Reaching out to alumni is the #1 way students secure referrals and genuine placement insights. We provide pre-written, respectful LinkedIn messages so you never have to worry about what to say.
            </p>

            <div className="p-4 rounded-2xl bg-red-950/20 border border-red-500/20 text-xs text-red-200 space-y-1">
              <strong className="text-red-300 block">IIIT Naya Raipur & Partner Colleges Network</strong>
              <span>Alumni working across Amazon, Microsoft, TCS, Infosys, and Deloitte are open to junior guidance.</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/alumni')}
            className="w-full py-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Users className="w-4 h-4 text-red-400" />
            <span>Connect with College Alumni on LinkedIn</span>
          </button>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
