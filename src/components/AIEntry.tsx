import React, { useState } from 'react';
import { Sparkles, Loader2, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from './GlassCard';
import { parseExpenseWithAI } from '../services/gemini';
import { useExpenses } from '../context/ExpenseContext';

export const AIEntry: React.FC = () => {
  const [text, setText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const { dispatch } = useExpenses();

  const handleProcess = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || isProcessing) return;

    setIsProcessing(true);
    dispatch({ type: 'SET_ERROR', payload: null });

    try {
      const parsed = await parseExpenseWithAI(text);
      if (parsed.amount) {
        dispatch({
          type: 'ADD_EXPENSE',
          payload: {
            id: crypto.randomUUID(),
            ...parsed,
            category: parsed.category || 'Boshqa',
          },
        });
        setText('');
      } else {
        dispatch({ type: 'SET_ERROR', payload: "Xarajatni aniqlab bo'lmadi. Iltimos, aniqroq yozing." });
      }
    } catch (error) {
      console.error(error);
      dispatch({ type: 'SET_ERROR', payload: "AI xizmatida xatolik yuz berdi." });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <GlassCard className="mb-8">
      <form onSubmit={handleProcess} className="relative">
        <div className="flex items-center gap-2 mb-4 text-indigo-400">
          <Sparkles className="w-5 h-5" />
          <h2 className="font-semibold text-lg text-white">AI orqali kiritish</h2>
        </div>
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={isProcessing}
            placeholder='Masalan: "Bugun tushlikka 50 ming ketdi..."'
            className="w-full bg-[#0A0A0B] border border-slate-700 rounded-xl p-4 pr-16 min-h-[100px] focus:border-indigo-500 focus:outline-none transition-all resize-none text-slate-200 placeholder:text-slate-600 shadow-inner"
          />
          <button
            type="submit"
            disabled={isProcessing || !text.trim()}
            className="absolute bottom-4 right-4 p-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white rounded-xl transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center h-12 w-12"
          >
            {isProcessing ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
        <div className="mt-3 flex gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest bg-slate-800/50 text-slate-400 px-3 py-1 rounded-full border border-slate-700/50">"Kofega 25 ming"</span>
          <span className="text-[10px] uppercase font-bold tracking-widest bg-slate-800/50 text-slate-400 px-3 py-1 rounded-full border border-slate-700/50">"Bozorlik 300 ming"</span>
        </div>
      </form>
    </GlassCard>
  );
};
