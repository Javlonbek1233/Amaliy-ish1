import React, { useState, useMemo } from 'react';
import { useExpenses } from '../context/ExpenseContext';
import { GlassCard } from './GlassCard';
import { formatCurrency, formatDate } from '../utils/utils';
import { Search, Filter, Trash2, Edit2, Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Category, Expense } from '../types';

const CATEGORIES: Category[] = [
  'Oziq-ovqat', 'Transport', 'Ko\'ngilochar', 'Uy-joy', 'Sog\'liqni saqlash', 'Ta\'lim', 'Xaridlar', 'Boshqa'
];

export const ExpenseList: React.FC = () => {
  const { state, dispatch } = useExpenses();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Barcha');

  const filteredExpenses = useMemo(() => {
    return state.expenses.filter(e => {
      const matchesSearch = e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           e.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Barcha' || e.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [state.expenses, searchTerm, selectedCategory]);

  const handleDelete = (id: string) => {
    if (confirm('Haqiqatdan ham ushbu xarajatni oʻchirmoqchimisiz?')) {
      dispatch({ type: 'DELETE_EXPENSE', payload: id });
    }
  };

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state.expenses, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "xarajatlar.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="space-y-6 mt-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">Barcha xarajatlar</h2>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={exportData}
            className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 rounded-2xl transition-all text-sm font-medium"
          >
            <Download size={16} />
            Export JSON
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative md:col-span-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input 
            type="text" 
            placeholder="Xarajatlarni qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/70 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-zinc-800 dark:text-zinc-100"
          />
        </div>
        
        <div className="relative">
          <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-white/70 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-2xl py-3 pl-12 pr-10 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-zinc-800 dark:text-zinc-100 appearance-none cursor-pointer"
          >
            <option value="Barcha">Barcha kategoriyalar</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredExpenses.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 text-zinc-500"
            >
              Hech qanday xarajat topilmadi.
            </motion.div>
          ) : (
            filteredExpenses.map((expense) => (
              <GlassCard 
                key={expense.id} 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group p-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#0A0A0B] border-slate-800/50 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xl flex-shrink-0">
                    {expense.category.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-white truncate">{expense.description}</h4>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <p className="text-xs text-slate-500">
                        {formatDate(expense.date)} • {expense.category}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">-{formatCurrency(expense.amount)}</p>
                    <div className="flex gap-2 justify-end mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleDelete(expense.id)}
                        className="text-xs text-rose-400 hover:text-rose-300"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
