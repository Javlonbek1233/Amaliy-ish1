import React, { useEffect, useState } from 'react';
import { useExpenses } from '../context/ExpenseContext';
import { GlassCard } from './GlassCard';
import { getAIAdvice } from '../services/gemini';
import { Lightbulb, RefreshCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export const AIAdvice: React.FC = () => {
  const { state } = useExpenses();
  const [advice, setAdvice] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchAdvice = async () => {
    setIsLoading(true);
    try {
      const res = await getAIAdvice(state.expenses);
      setAdvice(res);
    } catch (error) {
      setAdvice("Hozircha maslahat bera olmayman, iltimos keyinroq urinib ko'ring.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (state.expenses.length > 0 && !advice) {
      fetchAdvice();
    }
  }, [state.expenses]);

  if (state.expenses.length === 0) return null;

  return (
    <GlassCard className="mt-8 border-indigo-500/30 bg-indigo-600/10 shadow-xl relative overflow-hidden group">
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-2 text-indigo-400">
          <Lightbulb className="w-5 h-5" />
          <h2 className="font-bold text-sm uppercase tracking-widest">AI Maslahati</h2>
        </div>
        <button 
          onClick={fetchAdvice}
          disabled={isLoading}
          className="p-2 hover:bg-white/5 rounded-lg transition-all text-indigo-400 disabled:opacity-50"
        >
          <RefreshCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>
      
      <div className="prose prose-sm dark:prose-invert max-w-none text-slate-200 relative z-10 leading-relaxed">
        {isLoading ? (
          <div className="space-y-2 animate-pulse">
            <div className="h-4 bg-indigo-500/10 rounded w-3/4"></div>
            <div className="h-4 bg-indigo-500/10 rounded w-full"></div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ReactMarkdown>{advice}</ReactMarkdown>
          </motion.div>
        )}
      </div>
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-3xl"></div>
    </GlassCard>
  );
};
