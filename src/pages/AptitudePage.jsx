import React, { useState } from 'react';
import { usePlacement } from '../context/PlacementContext';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  RefreshCw,
  PlusCircle,
  Zap,
} from 'lucide-react';

export function AptitudePage() {
  const {
    aptitudeQuestions,
    aptitudeProgress,
    recordAptitudeAnswer,
    clearAptitudeAnswer,
    replaceWithNewVariation,
    generateInfiniteQuestion,
    generateBatchQuestions,
  } = usePlacement();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  const categories = ['All', 'Quantitative', 'Logical Reasoning', 'Verbal Ability'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  const filteredQuestions = aptitudeQuestions.filter((q) => {
    const matchCat = categoryFilter === 'All' || q.category === categoryFilter;
    const matchDiff = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
    return matchCat && matchDiff;
  });

  const totalAnsweredInFilter = filteredQuestions.filter((q) => aptitudeProgress[q.id] !== undefined).length;
  const allCompleted = filteredQuestions.length > 0 && totalAnsweredInFilter === filteredQuestions.length;

  return (
    <div className="space-y-8">
      {/* Page Title & Explanation Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Aptitude Practice Arena
          </h1>
          <p className="text-zinc-400 text-sm max-w-3xl leading-relaxed">
            Quantitative, Logical, and Verbal aptitude problems asked in campus screening rounds.
            Answer to see step-by-step explanations, or generate infinite procedural variations with randomized numbers!
          </p>
        </div>

        {/* Global Generator Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => generateInfiniteQuestion(categoryFilter === 'All' ? 'Quantitative' : categoryFilter)}
            className="px-4 py-2 rounded-xl bg-red-600/15 hover:bg-red-600/25 border border-red-500/30 text-xs font-semibold text-red-300 hover:text-white flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>Generate New Question</span>
          </button>

          <button
            onClick={() => generateBatchQuestions(3, categoryFilter === 'All' ? 'Quantitative' : categoryFilter)}
            className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-medium text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Generate 3 fresh dynamic questions"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>+3 Batch</span>
          </button>
        </div>
      </div>

      {/* Filter Toolbar (Segmented Filters - Generous Spacing) */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-[#0f1118] border border-white/[0.07]">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-zinc-400 mr-2 font-medium">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-red-600 text-white font-semibold shadow-md shadow-red-600/30'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Difficulty Filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-zinc-400 mr-2 font-medium">Level:</span>
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => setDifficultyFilter(diff)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                difficultyFilter === diff
                  ? 'bg-white text-black font-semibold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* All-Completed Infinite Prompt Banner */}
      {allCompleted && (
        <div className="p-6 rounded-3xl bg-gradient-to-r from-red-950/40 via-red-900/20 to-black/40 border border-red-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-display font-bold text-base text-white flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>You've solved all {filteredQuestions.length} questions in this view!</span>
            </h3>
            <p className="text-xs text-zinc-300">
              Never run out of practice material. Generate procedurally fresh questions with calculated answers.
            </p>
          </div>
          <button
            onClick={() => generateBatchQuestions(3, categoryFilter === 'All' ? 'Quantitative' : categoryFilter)}
            className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 flex items-center gap-2 transition-all cursor-pointer shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Generate 3 Fresh Questions</span>
          </button>
        </div>
      )}

      {/* Questions Stack (Generous, Breathable Cards) */}
      <div className="space-y-6">
        {filteredQuestions.map((q, qIndex) => {
          const userAns = aptitudeProgress[q.id];
          const hasAnswered = userAns !== undefined;

          return (
            <div
              key={q.id}
              className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6 transition-colors relative"
            >
              {/* Question Header Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-300 border border-red-500/20">
                    {q.category}
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">{q.topic}</span>
                  {q.isDynamic && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1">
                      <Zap className="w-2.5 h-2.5" /> Dynamic Variation
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      q.difficulty === 'Easy'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : q.difficulty === 'Medium'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {q.difficulty}
                  </span>

                  {hasAnswered && (
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-semibold flex items-center gap-1 ${
                          userAns.isCorrect ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {userAns.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Incorrect
                          </>
                        )}
                      </span>

                      {/* Retry with a BRAND NEW question variation */}
                      <button
                        onClick={() => replaceWithNewVariation(q.id)}
                        className="px-2.5 py-1 rounded-lg bg-red-600/10 hover:bg-red-600/20 border border-red-500/30 text-[11px] text-red-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 font-medium"
                        title="Generate a brand new question variation on this exact topic"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Retry with New Question</span>
                      </button>

                      {/* Simple reset answer if they want to re-select on this specific question */}
                      <button
                        onClick={() => clearAptitudeAnswer(q.id)}
                        className="px-2 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-[11px] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                        title="Clear current selection"
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Question Text */}
              <h3 className="font-display font-medium text-lg text-white leading-relaxed">
                <span className="text-zinc-500 mr-2 font-mono">{qIndex + 1}.</span>
                {q.question}
              </h3>

              {/* Options Grid (Generous 2-Column Buttons) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {q.options.map((option, optIndex) => {
                  const isSelected = userAns?.selectedIndex === optIndex;
                  const isTheCorrectAnswer = optIndex === q.correctIndex;

                  let optionStyle =
                    'bg-white/[0.02] border-white/10 text-zinc-300 hover:bg-white/[0.06] hover:border-white/20';

                  if (hasAnswered) {
                    if (isTheCorrectAnswer) {
                      optionStyle = 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200 font-medium';
                    } else if (isSelected && !isTheCorrectAnswer) {
                      optionStyle = 'bg-rose-950/40 border-rose-500/50 text-rose-200';
                    } else {
                      optionStyle = 'bg-white/[0.01] border-white/5 text-zinc-500 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={optIndex}
                      onClick={() => recordAptitudeAnswer(q.id, optIndex)}
                      className={`p-4 rounded-2xl border text-left text-sm transition-colors cursor-pointer flex items-center justify-between ${optionStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-lg bg-white/[0.04] text-xs font-mono font-bold flex items-center justify-center text-zinc-400">
                          {String.fromCharCode(65 + optIndex)}
                        </span>
                        <span>{option}</span>
                      </div>

                      {hasAnswered && isTheCorrectAnswer && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {hasAnswered && isSelected && !isTheCorrectAnswer && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Friendly Step-by-Step Explanation Banner */}
              {hasAnswered && (
                <div className="p-5 rounded-2xl bg-red-950/20 border border-red-500/20 space-y-3 text-xs text-red-200 font-sans">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-red-400 font-semibold text-xs">
                      <HelpCircle className="w-4 h-4" />
                      <span>Plain English Step-by-Step Explanation:</span>
                    </div>

                    <button
                      onClick={() => replaceWithNewVariation(q.id)}
                      className="text-[11px] text-zinc-400 hover:text-white underline underline-offset-2 flex items-center gap-1 cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-red-400" />
                      <span>Generate new question on this topic</span>
                    </button>
                  </div>
                  <p className="leading-relaxed text-zinc-200 text-xs">
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AptitudePage;
