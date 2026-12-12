import React, { useState, useMemo } from 'react';
import { usePlacement } from '../context/PlacementContext';
import {
  Code2,
  CheckCircle2,
  Play,
  Terminal,
  Sparkles,
  Search,
  Shuffle,
  X,
  Filter,
  Layers,
  Building2,
  BookOpen,
} from 'lucide-react';

export function DsaArenaPage() {
  const { dsaProblems, solvedProblems, setActiveCodeProblem } = usePlacement();

  const [searchQuery, setSearchQuery] = useState('');
  const [tagFilter, setTagFilter] = useState('All');
  const [diffFilter, setDiffFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All'); // 'All' | 'Unsolved' | 'Solved'

  const tags = ['All', ...Array.from(new Set(dsaProblems.map((p) => p.tag)))];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const solvedCount = dsaProblems.filter((p) => solvedProblems.includes(p.id)).length;
  const unsolvedCount = dsaProblems.length - solvedCount;
  const progressPercent = Math.round((solvedCount / Math.max(1, dsaProblems.length)) * 100);

  // Filter problems based on search, tags, difficulty, and status
  const filteredProblems = useMemo(() => {
    return dsaProblems.filter((p) => {
      const isSolved = solvedProblems.includes(p.id);

      // Status match
      if (statusFilter === 'Solved' && !isSolved) return false;
      if (statusFilter === 'Unsolved' && isSolved) return false;

      // Tag & Difficulty match
      const matchTag = tagFilter === 'All' || p.tag === tagFilter;
      const matchDiff = diffFilter === 'All' || p.difficulty === diffFilter;
      if (!matchTag || !matchDiff) return false;

      // Search query match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTitle = p.title.toLowerCase().includes(q);
        const inTag = p.tag.toLowerCase().includes(q);
        const inDesc = p.description.toLowerCase().includes(q);
        const inCompanies = p.companies?.some((c) => c.toLowerCase().includes(q));
        if (!inTitle && !inTag && !inDesc && !inCompanies) return false;
      }

      return true;
    });
  }, [dsaProblems, solvedProblems, statusFilter, tagFilter, diffFilter, searchQuery]);

  // Pick One / Shuffle button: selects a random unsolved problem or random problem
  const handlePickRandom = () => {
    const candidates = dsaProblems.filter((p) => !solvedProblems.includes(p.id));
    const pool = candidates.length > 0 ? candidates : dsaProblems;
    const randomIndex = Math.floor(Math.random() * pool.length);
    setActiveCodeProblem(pool[randomIndex]);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setTagFilter('All');
    setDiffFilter('All');
    setStatusFilter('All');
  };

  return (
    <div className="space-y-8">
      {/* Title & Description with Stats Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-red-500/10 text-red-300 border border-red-500/20">
              LeetCode & Blind 75 Screening Parity
            </span>
            <span className="text-zinc-500 text-xs font-mono">
              Live In-Browser V8 Execution
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
            DSA Coding Arena
          </h1>
          <p className="text-zinc-400 text-sm max-w-3xl leading-relaxed">
            {dsaProblems.length} premier algorithm problems tested across Amazon, TCS Digital, Infosys SP, and Google drives.
            Complete with Tab key indentation ergonomics, line numbers, custom testcase execution, console print capture, and Big-O complexity editorials.
          </p>
        </div>

        {/* Progress Tracker Pill & Random Problem Action */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <button
            onClick={handlePickRandom}
            className="px-4 py-3 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-white border border-white/10 flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:scale-[1.02] active:scale-[0.98]"
            title="Pick a random problem to solve"
          >
            <Shuffle className="w-4 h-4 text-red-400" />
            <span>Pick Random Problem</span>
          </button>

          <div className="p-4 rounded-2xl bg-[#0f1118] border border-white/[0.07] shrink-0 w-full sm:w-auto sm:min-w-[220px] space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-400">Curriculum Progress</span>
              <span className="text-emerald-400 font-bold">
                {solvedCount} / {dsaProblems.length}
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Control Bar: Search Input, Status Filter, Tags, and Difficulties */}
      <div className="p-5 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-4">
        {/* Row 1: Search Bar & Status Filter */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search problems by title, company, tag (e.g. Amazon, Kadane, Binary Search)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-black/40 border border-white/10 text-xs font-sans text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-red-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Status Filter: All / Unsolved / Solved */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/40 border border-white/5 self-start md:self-auto">
            <button
              onClick={() => setStatusFilter('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === 'All'
                  ? 'bg-white/10 text-white font-semibold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              All ({dsaProblems.length})
            </button>
            <button
              onClick={() => setStatusFilter('Unsolved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === 'Unsolved'
                  ? 'bg-amber-500/15 text-amber-300 font-semibold border border-amber-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Unsolved ({unsolvedCount})
            </button>
            <button
              onClick={() => setStatusFilter('Solved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === 'Solved'
                  ? 'bg-emerald-500/15 text-emerald-400 font-semibold border border-emerald-500/20'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Solved ({solvedCount})
            </button>
          </div>
        </div>

        {/* Row 2: Topic Tags and Difficulty */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-zinc-500 mr-1.5 font-medium">Topic:</span>
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setTagFilter(t)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  tagFilter === t
                    ? 'bg-red-600 text-white font-semibold shadow-sm shadow-red-600/30'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-zinc-500 mr-1.5 font-medium">Difficulty:</span>
            {difficulties.map((d) => (
              <button
                key={d}
                onClick={() => setDiffFilter(d)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  diffFilter === d
                    ? 'bg-white text-black font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Problems List (Generous Cards) */}
      {filteredProblems.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {filteredProblems.map((problem) => {
            const isSolved = solvedProblems.includes(problem.id);

            return (
              <div
                key={problem.id}
                className="p-5 sm:p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/30 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6"
              >
                <div className="space-y-3 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        problem.difficulty === 'Easy'
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          : problem.difficulty === 'Medium'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}
                    >
                      {problem.difficulty}
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/10 text-red-300 border border-red-500/20">
                      {problem.tag}
                    </span>

                    {problem.acceptance && (
                      <span className="text-[11px] text-zinc-500 font-mono">
                        Acceptance: {problem.acceptance}
                      </span>
                    )}

                    {isSolved && (
                      <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Solved
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-xl text-white">
                    {problem.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans line-clamp-2">
                    {problem.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-[11px] text-zinc-500">Asked in:</span>
                    {problem.companies?.map((c) => (
                      <button
                        key={c}
                        onClick={() => setSearchQuery(c)}
                        className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 border border-white/5 font-medium transition-colors cursor-pointer"
                        title={`Filter problems asked at ${c}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 w-full md:w-auto">
                  <button
                    onClick={() => setActiveCodeProblem(problem)}
                    className={`w-full md:w-auto px-6 py-3 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-md ${
                      isSolved
                        ? 'bg-white/[0.06] hover:bg-white/[0.12] text-white border border-white/10'
                        : 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30'
                    }`}
                  >
                    <Code2 className="w-4 h-4" />
                    <span>{isSolved ? 'Review / Re-solve' : 'Solve in Browser'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-3">
          <Code2 className="w-10 h-10 mx-auto text-zinc-600" />
          <h3 className="text-white font-bold text-base">No problems found</h3>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            No DSA problems match your search criteria. Try modifying your search query or reset your filters.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}

export default DsaArenaPage;
