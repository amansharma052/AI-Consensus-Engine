import React from 'react';

interface ResponseCardProps {
  title: string;
  code: string;
}

export const ResponseCard: React.FC<ResponseCardProps> = ({ title, code }) => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-xl flex flex-col h-[400px] overflow-hidden transition-all duration-300">
      <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 tracking-wider uppercase">{title}</h3>
      <div className="flex-1 overflow-auto bg-slate-50 dark:bg-slate-950 p-4 rounded-lg border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm leading-relaxed text-slate-850 dark:text-slate-300">
        <pre className="whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};
