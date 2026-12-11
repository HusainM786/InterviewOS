import React, { useState, useEffect } from 'react';
import { usePlacement } from '../context/PlacementContext';
import {
  BookOpen,
  CheckCircle2,
  Award,
  ChevronRight,
  HelpCircle,
  RefreshCw,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CORE_CS_QUESTION_BANKS, getRandomSubjectQuiz } from '../data/coreCsQuestions';

export function CoreSubjectsPage() {
  const { coreSubjects, subjectQuizRecords, recordSubjectQuizScore } = usePlacement();
  const [activeSubjectKey, setActiveSubjectKey] = useState('dbms');
  const [activeQuizQuestions, setActiveQuizQuestions] = useState([]);
  const [userQuizAnswers, setUserQuizAnswers] = useState({});
  const [showQuizResult, setShowQuizResult] = useState(false);

  const activeSubject = coreSubjects[activeSubjectKey] || coreSubjects.dbms;

  // Initialize randomized quiz sprint from the subject question bank
  useEffect(() => {
    loadFreshQuiz(activeSubjectKey);
  }, [activeSubjectKey]);

  const loadFreshQuiz = (subjectKey) => {
    const freshQuestions = getRandomSubjectQuiz(subjectKey, 5);
    setActiveQuizQuestions(freshQuestions);
    setUserQuizAnswers({});
    setShowQuizResult(false);
  };

  const handleSelectOption = (qIdx, optIdx) => {
    if (showQuizResult) return;
    setUserQuizAnswers((prev) => ({
      ...prev,
      [qIdx]: optIdx,
    }));
  };

  const handleSubmitQuiz = () => {
    let score = 0;
    activeQuizQuestions.forEach((q, idx) => {
      if (userQuizAnswers[idx] === q.correct) {
        score++;
      }
    });
    recordSubjectQuizScore(activeSubjectKey, score, activeQuizQuestions.length || 5);
    setShowQuizResult(true);
  };

  const handleSubjectChange = (key) => {
    setActiveSubjectKey(key);
  };

  const totalBankCount = CORE_CS_QUESTION_BANKS[activeSubjectKey]?.length || 15;

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="space-y-2">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
          Core Computer Science Hub
        </h1>
        <p className="text-zinc-400 text-sm max-w-3xl leading-relaxed">
          Bite-sized revision cheat sheets and dynamic 5-minute diagnostic quizzes for DBMS, Operating Systems, Computer Networks, OOPs, and Digital Architecture.
          Every attempt generates fresh questions from our verified 65+ campus interview bank.
        </p>
      </div>

      {/* Subject Tabs (Generous Segmented Buttons) */}
      <div className="flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-[#0f1118] border border-white/[0.07]">
        {Object.entries(coreSubjects).map(([key, subj]) => (
          <button
            key={key}
            onClick={() => handleSubjectChange(key)}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-2 ${
              activeSubjectKey === key
                ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]'
            }`}
          >
            <span>{subj.shortName || subj.title || subj.name}</span>
            {subjectQuizRecords[key] && (
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            )}
          </button>
        ))}
      </div>

      {/* 2-Column Layout: Bite-Sized Notes & 5-Min Quiz */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Revision Notes */}
        <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6">
          <div className="flex items-start justify-between pb-4 border-b border-white/5 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="font-display font-bold text-xl text-white">
                    {activeSubject.title || activeSubject.name} — Cheat Sheet Notes
                  </h2>
                  {activeSubject.badge && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-300 border border-red-500/20">
                      {activeSubject.badge}
                    </span>
                  )}
                </div>
                {activeSubject.summary && (
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    {activeSubject.summary}
                  </p>
                )}
              </div>
            </div>
            <span className="text-xs text-zinc-400 font-medium shrink-0">Quick Read (3 mins)</span>
          </div>

          <div className="space-y-4">
            {activeSubject.notes?.map((note, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3 hover:border-red-500/20 transition-colors"
              >
                <h3 className="font-bold text-sm text-red-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                  <span>{note.heading || note.title}</span>
                </h3>

                {note.points && Array.isArray(note.points) ? (
                  <ul className="space-y-2 pl-3">
                    {note.points.map((pt, pIdx) => {
                      const colonIndex = pt.indexOf(':');
                      if (colonIndex > 0 && colonIndex < 35) {
                        const term = pt.substring(0, colonIndex);
                        const rest = pt.substring(colonIndex + 1);
                        return (
                          <li key={pIdx} className="text-xs leading-relaxed text-zinc-300 flex items-start gap-2">
                            <span className="text-red-400/80 text-xs mt-0.5 font-bold">•</span>
                            <span>
                              <strong className="text-white font-semibold">{term}:</strong>
                              {rest}
                            </span>
                          </li>
                        );
                      }
                      return (
                        <li key={pIdx} className="text-xs leading-relaxed text-zinc-300 flex items-start gap-2">
                          <span className="text-red-400/80 text-xs mt-0.5 font-bold">•</span>
                          <span>{pt}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <>
                    {note.summary && (
                      <p className="text-xs leading-relaxed text-zinc-300 font-sans">
                        {note.summary}
                      </p>
                    )}
                    {note.example && (
                      <div className="p-3 rounded-xl bg-black/50 text-[11px] text-zinc-300 font-mono border border-white/5">
                        {note.example}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive 5-Minute Quiz */}
        <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-xl text-white">
                    5-Minute Diagnostic Sprint
                  </h2>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {activeQuizQuestions.length} Questions drawn randomly from {totalBankCount} {activeSubject.shortName} bank questions
                  </p>
                </div>
              </div>

              <button
                onClick={() => loadFreshQuiz(activeSubjectKey)}
                className="px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-white border border-white/10 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                title="Shuffle a new set of 5 questions"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Shuffle Quiz</span>
              </button>
            </div>

            <div className="space-y-6">
              {activeQuizQuestions.map((q, qIdx) => {
                const userChoice = userQuizAnswers[qIdx];
                const questionPrompt = q.question || q.q;

                return (
                  <div key={q.id || qIdx} className="space-y-3 p-4 rounded-2xl bg-white/[0.015] border border-white/5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">
                        Question {qIdx + 1} of {activeQuizQuestions.length}
                      </span>
                      {showQuizResult && (
                        <span
                          className={`text-[11px] font-semibold flex items-center gap-1 ${
                            userChoice === q.correct ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {userChoice === q.correct ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                            </>
                          ) : (
                            'Incorrect'
                          )}
                        </span>
                      )}
                    </div>

                    <h4 className="font-medium text-sm text-white leading-relaxed">
                      {questionPrompt}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = userChoice === optIdx;
                        const isCorrect = optIdx === q.correct;

                        let btnStyle =
                          'bg-white/[0.02] border-white/10 text-zinc-300 hover:bg-white/[0.05]';

                        if (showQuizResult) {
                          if (isCorrect) {
                            btnStyle =
                              'bg-emerald-950/40 border-emerald-500/50 text-emerald-200 font-semibold';
                          } else if (isSelected && !isCorrect) {
                            btnStyle =
                              'bg-rose-950/40 border-rose-500/50 text-rose-200';
                          } else {
                            btnStyle =
                              'bg-white/[0.01] border-white/5 text-zinc-500 opacity-60';
                          }
                        } else if (isSelected) {
                          btnStyle =
                            'bg-red-600/20 border-red-500 text-white font-semibold';
                        }

                        return (
                          <button
                            key={optIdx}
                            onClick={() => handleSelectOption(qIdx, optIdx)}
                            className={`p-3 rounded-xl border text-left text-xs transition-colors cursor-pointer flex items-center gap-2 ${btnStyle}`}
                          >
                            <span className="font-mono text-zinc-400 text-[11px] shrink-0">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {showQuizResult && (q.explanation || q.exp) && (
                      <div className="p-3 rounded-xl bg-zinc-900/90 border border-white/10 text-xs text-zinc-300 mt-2 space-y-1">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 block">
                          Conceptual Explanation:
                        </span>
                        <p className="leading-relaxed text-zinc-300">
                          {q.explanation || q.exp}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-6 border-t border-white/5 flex items-center justify-between">
            {!showQuizResult ? (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(userQuizAnswers).length === 0}
                className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-500 disabled:opacity-40 disabled:pointer-events-none text-white text-xs font-semibold shadow-md shadow-red-600/30 transition-colors cursor-pointer"
              >
                Submit Quiz & See Score
              </button>
            ) : (
              <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-zinc-300">
                  Score:{' '}
                  <strong className="text-emerald-400 text-sm">
                    {
                      activeQuizQuestions.filter(
                        (q, idx) => userQuizAnswers[idx] === q.correct
                      ).length || 0
                    }{' '}
                    / {activeQuizQuestions.length} Correct
                  </strong>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => loadFreshQuiz(activeSubjectKey)}
                    className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Generate Fresh 5 Questions</span>
                  </button>

                  <button
                    onClick={() => {
                      setUserQuizAnswers({});
                      setShowQuizResult(false);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Retry Current Set
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoreSubjectsPage;
