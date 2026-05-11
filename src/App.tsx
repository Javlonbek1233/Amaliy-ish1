/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ExpenseProvider, useExpenses } from './context/ExpenseContext';
import { Dashboard } from './components/Dashboard';
import { AIEntry } from './components/AIEntry';
import { ExpenseList } from './components/ExpenseList';
import { AIAdvice } from './components/AIAdvice';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Settings, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  Wallet,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './utils/utils';

type ActiveTab = 'dashboard' | 'expenses' | 'ai';

function AppContent() {
  const { state, dispatch } = useExpenses();
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'expenses', label: 'Xarajatlar', icon: Wallet },
  ];

  return (
    <div className="min-h-screen flex text-slate-200 dark:text-slate-200 font-sans bg-[#0A0A0B]">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 p-6 border-r border-slate-800 bg-[#0F0F12] fixed h-full z-50">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="p-2 w-10 h-10 bg-indigo-600 rounded-xl text-white flex items-center justify-center font-bold text-xl">
            A
          </div>
          <h1 className="font-bold text-lg tracking-tight">Aqlli Moliya</h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as ActiveTab)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-semibold",
                activeTab === item.id 
                  ? "bg-indigo-600/10 text-indigo-400 border border-indigo-600/20 shadow-sm shadow-indigo-600/5" 
                  : "text-slate-400 hover:bg-slate-800 hover:text-slate-200"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-800">
          <button
            onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-all text-sm font-semibold"
          >
            {state.darkMode ? <Sun size={20} /> : <Moon size={20} />}
            {state.darkMode ? 'Yorug\' rejim' : 'Tungi rejim'}
          </button>
        </div>
      </aside>

      {/* Sidebar - Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className="lg:hidden fixed inset-y-0 left-0 w-72 bg-white dark:bg-zinc-950 p-6 z-[70] shadow-2xl"
            >
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-500/20">
                    <Wallet size={24} />
                  </div>
                  <h1 className="font-bold text-lg tracking-tight">Aqlli Moliya</h1>
                </div>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl">
                  <X />
                </button>
              </div>

              <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as ActiveTab);
                      setIsSidebarOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 text-sm font-semibold",
                      activeTab === item.id 
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" 
                        : "text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    )}
                  >
                    <item.icon size={20} />
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-zinc-200/50 dark:border-zinc-800/50">
                <button
                  onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all text-sm font-semibold"
                >
                  {state.darkMode ? <Sun size={20} /> : <Moon size={20} />}
                  {state.darkMode ? 'Yorug\' rejim' : 'Tungi rejim'}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-4 md:p-8 lg:p-12 mb-20 lg:mb-0 bg-[#0A0A0B] min-h-screen transition-colors duration-300 overflow-x-hidden">
        <header className="flex items-center justify-between mb-10">
          <div className="lg:hidden flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-3 bg-[#14141A] border border-slate-800 rounded-xl text-slate-400"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-bold text-lg text-white">Aqlli Moliya</h1>
          </div>
          
          <div className="hidden lg:block">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              {activeTab === 'dashboard' ? 'Xush kelibsiz!' : 'Xarajatlar tarixi'}
            </h1>
            <p className="text-slate-400 font-medium">Bundaysiz moliyaviy amallaringiz nazoratda.</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-indigo-600/10 text-indigo-400 px-4 py-2 rounded-xl font-bold border border-indigo-600/20">
              {new Date().toLocaleDateString('uz-UZ', { month: 'long', year: 'numeric' })}
            </div>
          </div>
        </header>

        {state.error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl flex items-center gap-3"
          >
            <AlertCircle size={20} />
            <p className="font-medium text-sm">{state.error}</p>
            <button 
              onClick={() => dispatch({ type: 'SET_ERROR', payload: null })}
              className="ml-auto p-1 hover:bg-rose-500/10 rounded-lg"
            >
              <X size={16} />
            </button>
          </motion.div>
        )}

        <div className="max-w-6xl mx-auto">
          {activeTab === 'dashboard' ? (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2 space-y-8">
                <AIEntry />
                <Dashboard />
              </div>
              <div className="space-y-8">
                <AIAdvice />
                <div>
                  <h3 className="font-semibold text-white mb-4 px-1">Oxirgi amallar</h3>
                  <div className="space-y-3">
                    {state.expenses.slice(0, 5).map(e => (
                      <motion.div 
                        key={e.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-4 bg-[#14141A] border border-slate-800/60 rounded-xl flex items-center justify-between hover:border-indigo-500/30 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center text-slate-500 font-bold">
                            {e.category.charAt(0)}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-white truncate max-w-[120px]">{e.description}</p>
                            <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{e.category}</p>
                          </div>
                        </div>
                        <p className="font-bold text-sm text-white">{new Intl.NumberFormat('uz-UZ').format(e.amount)}</p>
                      </motion.div>
                    ))}
                    {state.expenses.length === 0 && (
                      <p className="text-center py-8 text-slate-500 text-sm italic">Hali xarajatlar yo'q.</p>
                    )}
                    <button 
                      onClick={() => setActiveTab('expenses')}
                      className="w-full py-3 bg-slate-800/40 hover:bg-slate-800 text-slate-400 text-xs font-bold uppercase tracking-widest rounded-xl transition-all"
                    >
                      Hammasini ko'rish
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <ExpenseList />
          )}
        </div>
      </main>

      {/* Bottom Nav - Mobile */}
      <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-sm h-16 bg-[#0F0F12]/90 backdrop-blur-2xl border border-slate-800 rounded-2xl z-50 flex items-center justify-around px-4 shadow-2xl">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as ActiveTab)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 transition-all",
              activeTab === item.id ? "text-indigo-600" : "text-zinc-400"
            )}
          >
            <item.icon size={22} className={cn(activeTab === item.id && "fill-indigo-600/10")} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <ExpenseProvider>
      <AppContent />
    </ExpenseProvider>
  );
}
