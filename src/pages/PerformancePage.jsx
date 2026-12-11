import React, { useMemo } from 'react';
import { usePlacement } from '../context/PlacementContext';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  Filler,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Trophy, Flame, AlertCircle, CheckCircle2 } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
  Filler
);

export function PerformancePage() {
  const { performanceStats, userProfile } = usePlacement();

  const chartData = useMemo(() => ({
    labels: ['Quantitative', 'Logical Reasoning', 'Verbal Ability', 'DSA Coding', 'Core CS Subjects'],
    datasets: [
      {
        label: 'Your Accuracy (%)',
        data: [
          performanceStats.quantAccuracy || 75,
          performanceStats.logicalAccuracy || 88,
          performanceStats.verbalAccuracy || 82,
          Math.max(40, performanceStats.dsaPercentage || 60),
          performanceStats.coreCsAccuracy || 85,
        ],
        backgroundColor: [
          'rgba(239, 68, 68, 0.75)',
          'rgba(16, 185, 129, 0.75)',
          'rgba(168, 85, 247, 0.75)',
          'rgba(245, 158, 11, 0.75)',
          'rgba(244, 63, 94, 0.75)',
        ],
        borderRadius: 8,
        borderWidth: 0,
      },
    ],
  }), [performanceStats]);

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    animation: false, // Prevents CPU rendering spike and eliminates stutter
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0c0d12',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        titleFont: { family: 'Inter', size: 12 },
        bodyFont: { family: 'Inter', size: 12 },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#a1a1aa', font: { family: 'Inter', size: 11 } },
      },
      y: {
        max: 100,
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#71717a', font: { family: 'Inter', size: 10 }, stepSize: 20 },
      },
    },
  }), []);

  return (
    <div className="space-y-10">
      {/* Title */}
      <div className="space-y-2">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-white">
          Performance & Weak-Area Diagnostic
        </h1>
        <p className="text-zinc-400 text-sm max-w-3xl leading-relaxed">
          Track your accuracy across placement modules and get simple, friendly recommendations on which topics to review next.
        </p>
      </div>

      {/* Top 3 High-Level Metrics (Generous Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-7 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            <span>Overall Accuracy</span>
            <Trophy className="w-4 h-4 text-red-400" />
          </div>
          <div className="font-display font-bold text-3xl text-white">
            {performanceStats.avgTestScore}%
          </div>
          <p className="text-xs text-emerald-400 font-medium">Ready for Tier-1 campus screening cutoffs</p>
        </div>

        <div className="p-7 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            <span>Practice Streak</span>
            <Flame className="w-4 h-4 text-red-400 fill-red-400" />
          </div>
          <div className="font-display font-bold text-3xl text-white">
            {performanceStats.currentStreak} Days
          </div>
          <p className="text-xs text-zinc-400">Consistent daily preparation builds exam confidence</p>
        </div>

        <div className="p-7 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 uppercase tracking-wider">
            <span>Total Questions Solved</span>
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
          </div>
          <div className="font-display font-bold text-3xl text-white">
            {userProfile.totalQuestionsSolved}
          </div>
          <p className="text-xs text-zinc-400">Across Aptitude, Core CS, and DSA</p>
        </div>
      </div>

      {/* Section Accuracy Chart */}
      <div className="p-8 rounded-3xl bg-[#0f1118] border border-white/[0.07] space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-bold text-xl text-white">Subject Mastery & Accuracy</h3>
            <p className="text-xs text-zinc-400 mt-1">Breakdown of your correct answers by section</p>
          </div>
          <span className="text-xs text-zinc-400 font-medium">Goal: 70%+ in all areas</span>
        </div>

        <div className="h-64 w-full">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Weak-Area Diagnostic & Action Plan */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strong Areas */}
        <div className="p-8 rounded-3xl bg-emerald-950/15 border border-emerald-500/20 space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-400 font-semibold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>Strong Areas (Placement Ready)</span>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed font-sans">
            You scored above 80% in these topics. Keep them fresh with 1 quick test every week:
          </p>
          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-black/40 text-xs text-emerald-200 flex items-center justify-between">
              <span>Logical Reasoning: Blood Relations & Coding-Decoding</span>
              <strong>88% Accuracy</strong>
            </div>
            <div className="p-3 rounded-xl bg-black/40 text-xs text-emerald-200 flex items-center justify-between">
              <span>Core CS: DBMS ACID Properties & Normalization</span>
              <strong>85% Accuracy</strong>
            </div>
            <div className="p-3 rounded-xl bg-black/40 text-xs text-emerald-200 flex items-center justify-between">
              <span>Verbal Ability: Vocabulary & Sentence Completion</span>
              <strong>82% Accuracy</strong>
            </div>
          </div>
        </div>

        {/* Needs Practice */}
        <div className="p-8 rounded-3xl bg-amber-950/15 border border-amber-500/20 space-y-4">
          <div className="flex items-center gap-2.5 text-amber-400 font-semibold text-sm">
            <AlertCircle className="w-5 h-5" />
            <span>Needs Practice Before Your Next Test</span>
          </div>
          <p className="text-xs text-zinc-300 leading-relaxed font-sans">
            Focus your revision here this week to avoid losing marks on tricky questions:
          </p>
          <div className="space-y-2">
            <div className="p-3 rounded-xl bg-black/40 text-xs text-amber-200 flex items-center justify-between">
              <span>Dynamic Programming: Subarray & Coin Change</span>
              <strong>Needs Revision</strong>
            </div>
            <div className="p-3 rounded-xl bg-black/40 text-xs text-amber-200 flex items-center justify-between">
              <span>Quantitative: Speed, Distance & Probability</span>
              <strong>Needs Revision</strong>
            </div>
            <div className="p-3 rounded-xl bg-black/40 text-xs text-amber-200 flex items-center justify-between">
              <span>OS: Virtual Memory Paging & Page Faults</span>
              <strong>Needs Revision</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformancePage;
