import React from 'react';
import { usePlacement } from '../context/PlacementContext';
import { Clock, CheckCircle2, Award } from 'lucide-react';

export function AssessmentsPage() {
  const { mockTests, testResults, setActiveTimedTest } = usePlacement();

  return (
    <div className="space-y-10">
      {/* Title */}
      <div className="space-y-2">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
          Timed Mock Assessments
        </h1>
        <p className="text-zinc-400 text-sm max-w-3xl leading-relaxed">
          Simulate real campus recruitment online assessments with live countdown timers, automatic grading, and detailed answer explanations.
        </p>
      </div>

      {/* Available Tests Grid (Generous Responsive Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockTests.map((test) => (
          <div
            key={test.id}
            className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] hover:border-red-500/40 transition-colors flex flex-col justify-between shadow-xl space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-300 border border-red-500/20">
                  {test.company} Track
                </span>
                <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {test.durationMinutes} mins
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  {test.title}
                </h3>
                <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                  {test.description}
                </p>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-white/5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                  Sections Covered:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {test.sections.map((sec) => (
                    <span
                      key={sec}
                      className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/[0.03] text-zinc-300 border border-white/5"
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setActiveTimedTest(test)}
              className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold shadow-md shadow-red-600/30 transition-colors cursor-pointer"
            >
              Start Timed Test
            </button>
          </div>
        ))}
      </div>

      {/* Recent Attempts History Table */}
      <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-xl text-white">Your Past Assessment Scores</h3>
          <span className="text-xs text-zinc-400">Synced to Local Device</span>
        </div>

        {testResults.length === 0 ? (
          <div className="p-8 text-center text-zinc-500 text-xs">
            No mock tests completed yet. Start your first timed simulation above!
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {testResults.map((res) => (
              <div
                key={res.id}
                className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div>
                  <h4 className="font-bold text-sm text-white">{res.title}</h4>
                  <span className="text-xs text-zinc-400">Attempted {res.date}</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-xs font-mono text-zinc-300 block">
                      {res.score} / {res.total} Correct
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        res.percentage >= 70 ? 'text-emerald-400' : 'text-amber-400'
                      }`}
                    >
                      {res.percentage}% Accuracy
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      res.percentage >= 70
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}
                  >
                    {res.percentage >= 70 ? 'Passed' : 'Needs Review'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AssessmentsPage;
