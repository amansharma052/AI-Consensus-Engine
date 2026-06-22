import { useState, useEffect } from 'react';
import { InputBox } from './components/InputBox';
import { ResponseCard } from './components/ResponseCard';
import { JudgeCard } from './components/JudgeCard';
import { invokeGraph } from './services/api';
import type { InvokeResponse } from './services/api';
import { Sun, Moon } from 'lucide-react';

function App() {
  const [data, setData] = useState<InvokeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleReview = async (input: string) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const response = await invokeGraph(input);
      if (response && response.success) {
        setData(response);
      } else {
        throw new Error('API request failed');
      }
    } catch (err: any) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        err.message ||
        'Failed to connect to backend server. Make sure it is running on http://localhost:3000.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen transition-colors duration-350 bg-slate-50 text-slate-900 dark:bg-[#0F172A] dark:text-slate-100 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="max-w-4xl w-full space-y-8">
        
        {/* Top bar with Theme Toggler */}
        <div className="flex justify-end">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-850 dark:text-slate-200 transition-colors shadow-sm cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Title / Hero */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            AI Consensus Engine
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base max-w-xl mx-auto font-light">
            Enter a programming problem and compare responses from two AI models.
          </p>
        </div>

        {/* Input Form */}
        <InputBox onSubmit={handleReview} isLoading={isLoading} />

        {/* Error Card */}
        {error && (
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-500/30 rounded-xl p-4 text-rose-600 dark:text-rose-300 text-sm flex gap-3 items-center">
            <svg className="h-5 w-5 shrink-0 text-rose-500 dark:text-rose-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {/* Output Grid */}
        {data && data.result && (
          <div className="space-y-8 animate-fadeIn">
            {/* Solutions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ResponseCard 
                title="Solution 1" 
                code={data.result.solution_1} 
              />
              <ResponseCard 
                title="Solution 2" 
                code={data.result.solution_2} 
              />
            </div>

            {/* Judge Comparison Card */}
            <JudgeCard judge={data.result.judge} />
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
