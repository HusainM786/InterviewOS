import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlacement } from '../context/PlacementContext';
import {
  Building2,
  Award,
  CheckCircle2,
  XCircle,
  ChevronRight,
  HelpCircle,
  Briefcase,
  FileCode,
  Clock,
  ArrowRight,
  Play,
  Code2,
  Sparkles,
} from 'lucide-react';

export function CompanyTracksPage() {
  const navigate = useNavigate();
  const { companyTracks, mockTests, setActiveTimedTest, dsaProblems, setActiveCodeProblem } = usePlacement();
  const [selectedCompanyId, setSelectedCompanyId] = useState(companyTracks[0]?.id || 'comp-tcs');
  const [pyqFilter, setPyqFilter] = useState('All');
  const [userPyqAnswers, setUserPyqAnswers] = useState({});

  const selectedCompany = companyTracks.find((c) => c.id === selectedCompanyId) || companyTracks[0];

  // Find matching timed mock test for this company
  const matchingTest = mockTests.find((t) =>
    t.company.toLowerCase().includes(selectedCompany.logoText.toLowerCase()) ||
    selectedCompany.name.toLowerCase().includes(t.company.toLowerCase())
  );

  const handleLaunchCodingProblem = (dsaId) => {
    const targetProblem = dsaProblems.find((p) => p.id === dsaId);
    if (targetProblem) {
      setActiveCodeProblem(targetProblem);
    }
  };

  const handleAnswerPyq = (pyqIdx, optionIdx) => {
    setUserPyqAnswers((prev) => ({
      ...prev,
      [`${selectedCompanyId}-${pyqIdx}`]: optionIdx,
    }));
  };

  const filteredPyqs = selectedCompany.pyqs?.filter((p) => {
    if (pyqFilter === 'All') return true;
    return p.type === pyqFilter;
  }) || [];

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="space-y-2">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
          Company Placement Playbooks
        </h1>
        <p className="text-zinc-400 text-sm max-w-3xl leading-relaxed">
          Interactive Previous-Year Questions (PYQs), hiring round formats, and targeted exam patterns for top recruitment drives: TCS, Infosys, Wipro, Amazon, Accenture, Cognizant, and Capgemini.
        </p>
      </div>

      {/* Company Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {companyTracks.map((comp) => {
          const isSelected = selectedCompanyId === comp.id;
          return (
            <button
              key={comp.id}
              onClick={() => {
                setSelectedCompanyId(comp.id);
                setUserPyqAnswers({});
              }}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-red-600/15 border-red-500 shadow-lg shadow-red-600/20'
                  : 'bg-[#0f1118] border-white/[0.07] hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-sm text-white">{comp.logoText}</span>
              </div>
              <span className="text-[11px] text-zinc-300 font-medium line-clamp-1">{comp.name.split('(')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Company Breakdown */}
      <div className="space-y-8">
        {/* Company Overview & Package Card */}
        <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-red-400">
                {selectedCompany.tag} Placement Playbook
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
                {selectedCompany.name}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/10 text-right">
                <span className="text-[11px] text-zinc-400 block font-medium">Hiring Roles & CTC:</span>
                <span className="text-sm font-bold text-emerald-400">
                  {selectedCompany.packageCTC || selectedCompany.roles}
                </span>
              </div>

              {matchingTest && (
                <button
                  onClick={() => setActiveTimedTest(matchingTest)}
                  className="px-5 py-2.5 rounded-2xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-md shadow-red-600/30 flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Take {matchingTest.company} Simulation</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                Eligibility Standard:
              </span>
              <span className="text-xs text-zinc-200 leading-relaxed">
                {selectedCompany.eligibility}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
              <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                Campus Drive Strategy:
              </span>
              <span className="text-xs text-zinc-200 leading-relaxed">
                {selectedCompany.examStrategy ||
                  'Clear the foundational cognitive & technical screening cutoffs with accuracy, then demonstrate clean syntax and algorithm rationale in coding rounds.'}
              </span>
            </div>
          </div>
        </div>

        {/* 2-Column: Interview Rounds & Interactive PYQ Bank */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Rounds & Exam Pattern */}
          <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6">
            <h3 className="font-display font-bold text-xl text-white">
              Hiring Rounds & Format
            </h3>
            <div className="space-y-4">
              {selectedCompany.rounds?.map((round, rIdx) => (
                <div
                  key={rIdx}
                  className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 hover:border-red-500/20 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-red-400">
                      {round.name || round.title || `Round ${rIdx + 1}`}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-400">
                      {round.duration || 'Mandatory'}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">{round.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Previous-Year Questions (PYQs) */}
          <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display font-bold text-xl text-white">
                Interactive PYQs ({filteredPyqs.length})
              </h3>

              {/* PYQ Filter Pills */}
              <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/5">
                {['All', 'Coding', 'Aptitude', 'Core CS'].map((filt) => (
                  <button
                    key={filt}
                    onClick={() => setPyqFilter(filt)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition-colors cursor-pointer ${
                      pyqFilter === filt
                        ? 'bg-red-600 text-white'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {filt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {filteredPyqs.map((item, idx) => {
                const answerKey = `${selectedCompanyId}-${idx}`;
                const userChoice = userPyqAnswers[answerKey];
                const hasAnswered = userChoice !== undefined;
                const isCorrect = hasAnswered && userChoice === item.correctIndex;

                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 space-y-3 hover:border-red-500/20 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-300 border border-red-500/20 shrink-0">
                        {item.type}
                      </span>
                    </div>

                    {item.prompt && (
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {item.prompt}
                      </p>
                    )}

                    {/* Interactive Multiple Choice Options */}
                    {Array.isArray(item.options) && (
                      <div className="space-y-2 pt-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.options.map((opt, optIdx) => {
                            const isSelected = userChoice === optIdx;
                            const isThisCorrect = optIdx === item.correctIndex;

                            let btnStyle = 'bg-white/[0.02] border-white/10 text-zinc-300 hover:bg-white/[0.06]';
                            if (hasAnswered) {
                              if (isThisCorrect) {
                                btnStyle = 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 font-semibold';
                              } else if (isSelected && !isThisCorrect) {
                                btnStyle = 'bg-rose-950/40 border-rose-500/50 text-rose-300';
                              } else {
                                btnStyle = 'bg-white/[0.01] border-white/5 text-zinc-500 opacity-60';
                              }
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleAnswerPyq(idx, optIdx)}
                                className={`p-2.5 rounded-xl border text-left text-xs transition-colors cursor-pointer flex items-center justify-between ${btnStyle}`}
                              >
                                <span>{opt}</span>
                                {hasAnswered && isThisCorrect && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                )}
                                {hasAnswered && isSelected && !isThisCorrect && (
                                  <XCircle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {hasAnswered && item.explanation && (
                          <div className="p-3 rounded-xl bg-zinc-900/90 border border-white/10 text-xs text-zinc-300 mt-2 space-y-1">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-400 block">
                              Solution Logic:
                            </span>
                            <p className="leading-relaxed text-zinc-300">{item.explanation}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Action to Solve Coding PYQ in Real Editor */}
                    {item.linkedDsaId && (
                      <div className="pt-2 flex items-center justify-between">
                        <span className="text-[11px] text-zinc-400">
                          Interactive Live V8 Sandbox
                        </span>
                        <button
                          onClick={() => handleLaunchCodingProblem(item.linkedDsaId)}
                          className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-md shadow-red-600/30 flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          <span>Solve in Code Runner</span>
                        </button>
                      </div>
                    )}

                    {/* Tips and Advice for Interviews */}
                    {item.tip && !item.linkedDsaId && !item.options && (
                      <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/20 text-xs text-red-200">
                        <strong className="block text-red-300 mb-0.5 text-[11px]">
                          Recruiter Evaluation Focus:
                        </strong>
                        {item.tip}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyTracksPage;
