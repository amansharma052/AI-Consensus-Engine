import React from 'react';
import type { JudgeData } from '../services/api';

interface JudgeCardProps {
  judge: JudgeData;
}

export const JudgeCard: React.FC<JudgeCardProps> = ({ judge }) => {
  const isWinner1 = judge.solution_1_score > judge.solution_2_score;
  const isWinner2 = judge.solution_2_score > judge.solution_1_score;

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-xl w-full transition-all duration-300">
      <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-5 tracking-wider uppercase">Judge Evaluation</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Solution 1 Evaluation */}
        <div className={`p-5 rounded-lg border transition-all ${
          isWinner1 
            ? 'border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/10 shadow-[0_0_15px_-5px_rgba(16,185,129,0.2)]' 
            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Solution 1 Score</span>
            <span className={`text-xl font-bold font-mono ${isWinner1 ? 'text-emerald-500 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-450'}`}>
              {judge.solution_1_score}/10
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800/60">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Reasoning</span>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light">
              {judge.solution_1_reasoning}
            </p>
          </div>
        </div>

        {/* Solution 2 Evaluation */}
        <div className={`p-5 rounded-lg border transition-all ${
          isWinner2 
            ? 'border-emerald-500/50 bg-emerald-50 dark:bg-emerald-950/10 shadow-[0_0_15px_-5px_rgba(16,185,129,0.2)]' 
            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Solution 2 Score</span>
            <span className={`text-xl font-bold font-mono ${isWinner2 ? 'text-emerald-500 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-450'}`}>
              {judge.solution_2_score}/10
            </span>
          </div>
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800/60">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Reasoning</span>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-light">
              {judge.solution_2_reasoning}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
