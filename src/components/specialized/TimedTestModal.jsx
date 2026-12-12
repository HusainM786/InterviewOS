import React, { useState, useEffect, useRef, useCallback } from 'react';
import { usePlacement } from '../../context/PlacementContext';
import { X, Clock, AlertTriangle, CheckCircle2, ChevronRight, ChevronLeft, RotateCcw, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateQuestionsForMockTest } from '../../utils/mockTestGenerator';

export function TimedTestModal() {
  const { activeTimedTest, setActiveTimedTest, recordTestSubmission } = usePlacement();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [testQuestions, setTestQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [testScore, setTestScore] = useState(null);

  const selectedAnswersRef = useRef(selectedAnswers);
  selectedAnswersRef.current = selectedAnswers;

  const testQuestionsRef = useRef(testQuestions);
  testQuestionsRef.current = testQuestions;

  const handleSubmitTest = useCallback(() => {
    let score = 0;
    const currentSelections = selectedAnswersRef.current;
    const currentQuestions = testQuestionsRef.current;

    currentQuestions.forEach((q) => {
      const correctIdx = q.correctIndex !== undefined ? q.correctIndex : q.correct;
      if (currentSelections[q.id] === correctIdx) {
        score++;
      }
    });

    const total = currentQuestions.length || 1;
    const percentage = Math.round((score / total) * 100);

    setTestScore({ score, total, percentage });
    setIsSubmitted(true);

    if (activeTimedTest) {
      recordTestSubmission({
        testId: activeTimedTest.id,
        title: activeTimedTest.title,
        score,
        total,
        percentage,
      });
    }

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#ef4444', '#f87171', '#ffffff'],
      });
    } catch {}
  }, [activeTimedTest, recordTestSubmission]);

  const handleSubmitRef = useRef(handleSubmitTest);
  handleSubmitRef.current = handleSubmitTest;

  // Initialize randomized question set and timer when test starts
  useEffect(() => {
    if (!activeTimedTest) {
      setIsSubmitted(false);
      setTestScore(null);
      setSelectedAnswers({});
      setTestQuestions([]);
      setCurrentIdx(0);
      return;
    }

    const generated = generateQuestionsForMockTest(activeTimedTest.id);
    setTestQuestions(generated);

    const durationSeconds = (activeTimedTest.durationMinutes || 30) * 60;
    setTimeLeftSeconds(durationSeconds);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTestScore(null);
    setCurrentIdx(0);

    const timer = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeTimedTest]);

  const handleRetakeTest = () => {
    if (!activeTimedTest) return;
    const fresh = generateQuestionsForMockTest(activeTimedTest.id);
    setTestQuestions(fresh);

    const durationSeconds = (activeTimedTest.durationMinutes || 30) * 60;
    setTimeLeftSeconds(durationSeconds);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setTestScore(null);
    setCurrentIdx(0);
  };

  if (!activeTimedTest) return null;

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${rem.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (qId, optionIdx) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qId]: optionIdx,
    }));
  };

  const currentQ = testQuestions[currentIdx] || testQuestions[0] || {};
  const currentCorrectIdx = currentQ.correctIndex !== undefined ? currentQ.correctIndex : currentQ.correct;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl h-[100dvh] sm:h-auto sm:max-h-[92vh] bg-[#0c0d14] border border-white/[0.08] rounded-none sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Header */}
        <div className="min-h-16 px-4 sm:px-6 py-3 sm:py-0 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2 bg-white/[0.02] shrink-0">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">{activeTimedTest.title}</h3>
            <span className="text-[11px] sm:text-xs text-red-400 font-medium">{activeTimedTest.company} Pattern Simulation</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {!isSubmitted && (
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] sm:text-xs font-semibold ${
                  timeLeftSeconds < 300
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30 animate-pulse'
                    : 'bg-red-500/10 text-red-300 border border-red-500/20'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTime(timeLeftSeconds)}</span>
              </div>
            )}

            {!isSubmitted ? (
              <button
                onClick={handleSubmitTest}
                className="px-3.5 sm:px-4 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Submit
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={handleRetakeTest}
                  className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  title="Generate brand new questions for this simulation"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="hidden sm:inline">Retake Fresh</span>
                </button>
                <button
                  onClick={() => setActiveTimedTest(null)}
                  className="px-3.5 sm:px-4 py-1.5 rounded-full bg-red-600 hover:bg-red-500 text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}

            <button
              onClick={() => setActiveTimedTest(null)}
              className="p-1.5 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Body */}
        {!isSubmitted ? (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 overflow-y-auto md:overflow-hidden min-h-0">
            {/* Left 2 Cols: Active Question */}
            <div className="md:col-span-2 p-4 sm:p-8 flex flex-col justify-between md:overflow-y-auto space-y-6">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400">
                    Question {currentIdx + 1} of {testQuestions.length}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-red-500/10 text-red-300 border border-red-500/20">
                    {currentQ?.category || 'Syllabus Topic'} {currentQ?.topic ? `• ${currentQ.topic}` : ''}
                  </span>
                </div>

                <h4 className="font-display font-medium text-lg text-white leading-relaxed">
                  {currentQ?.question || currentQ?.q}
                </h4>

                <div className="space-y-3">
                  {currentQ?.options?.map((option, optIdx) => {
                    const isSelected = selectedAnswers[currentQ.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(currentQ.id, optIdx)}
                        className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-red-600/20 border-red-500 text-white font-medium'
                            : 'bg-white/[0.02] border-white/10 text-zinc-300 hover:bg-white/[0.06] hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-6 h-6 rounded-lg bg-white/[0.04] text-xs font-mono font-bold flex items-center justify-center text-zinc-400">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{option}</span>
                        </div>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-red-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Nav Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-white/5">
                <button
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] disabled:opacity-30 disabled:pointer-events-none text-xs font-semibold text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                {currentIdx < testQuestions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIdx((prev) => Math.min(testQuestions.length - 1, prev + 1))}
                    className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmitTest}
                    className="px-6 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 transition-colors cursor-pointer"
                  >
                    Finish & Submit Test
                  </button>
                )}
              </div>
            </div>

            {/* Right 1 Col: Question Navigation Grid Palette */}
            <div className="border-t md:border-t-0 md:border-l border-white/[0.08] p-4 sm:p-6 bg-[#090a0f] flex flex-col justify-between md:overflow-y-auto">
              <div className="space-y-4">
                <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Question Palette ({testQuestions.length})
                </h5>

                <div className="grid grid-cols-5 gap-2">
                  {testQuestions.map((q, idx) => {
                    const isAnswered = selectedAnswers[q.id] !== undefined;
                    const isCurrent = currentIdx === idx;

                    return (
                      <button
                        key={q.id || idx}
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-9 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                          isCurrent
                            ? 'ring-2 ring-red-400 bg-red-600 text-white'
                            : isAnswered
                            ? 'bg-red-950/60 text-red-300 border border-red-500/40'
                            : 'bg-white/[0.03] text-zinc-400 border border-white/5 hover:bg-white/[0.08]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 space-y-2 text-[11px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-950 border border-red-500/40 inline-block" />
                  <span>Answered ({Object.keys(selectedAnswers).length})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-white/[0.03] border border-white/5 inline-block" />
                  <span>Unanswered ({testQuestions.length - Object.keys(selectedAnswers).length})</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Results Screen with Explanations */
          <div className="flex-1 p-6 sm:p-10 overflow-y-auto space-y-8">
            <div className="p-6 rounded-3xl bg-red-600/10 border border-red-500/30 text-center space-y-3">
              <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">
                Simulation Completed
              </span>
              <h3 className="font-display font-bold text-3xl sm:text-4xl text-white">
                {testScore?.score || 0} / {testScore?.total || 0} Correct
              </h3>
              <p className="text-sm text-zinc-300">
                Performance Score: <strong className="text-red-300">{testScore?.percentage || 0}%</strong>.
              </p>
              <div className="pt-2">
                <button
                  onClick={handleRetakeTest}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-md shadow-red-600/30 inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake with Fresh Randomized Questions</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-base font-bold text-white">Question Review & Plain-English Explanations:</h4>
              {testQuestions.map((q, idx) => {
                const userChoice = selectedAnswers[q.id];
                const correctOptionIdx = q.correctIndex !== undefined ? q.correctIndex : q.correct;
                const isCorrect = userChoice === correctOptionIdx;

                return (
                  <div
                    key={q.id || idx}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-zinc-400">Question {idx + 1}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] text-zinc-300">
                            {q.category || q.topic}
                          </span>
                        </div>
                        <h5 className="text-sm font-medium text-white">{q.question || q.q}</h5>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${
                          isCorrect
                            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                            : 'bg-rose-500/10 text-rose-300 border border-rose-500/20'
                        }`}
                      >
                        {isCorrect ? 'Correct' : userChoice === undefined ? 'Skipped' : 'Incorrect'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-black/40 text-zinc-300">
                        <span className="text-zinc-500 block text-[10px]">Your Answer:</span>
                        {userChoice !== undefined ? q.options[userChoice] : 'Not attempted'}
                      </div>
                      <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-emerald-300">
                        <span className="text-emerald-500 block text-[10px]">Correct Answer:</span>
                        {q.options[correctOptionIdx]}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/20 text-xs text-red-200">
                      <strong className="block mb-0.5 text-red-400">Plain English Explanation:</strong>
                      {q.explanation || q.exp}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TimedTestModal;
