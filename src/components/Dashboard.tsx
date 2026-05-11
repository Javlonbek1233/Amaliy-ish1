import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area 
} from 'recharts';
import { useExpenses } from '../context/ExpenseContext';
import { GlassCard } from './GlassCard';
import { formatCurrency } from '../utils/utils';
import { Wallet, TrendingUp, Calendar, Tag } from 'lucide-react';

const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e', '#06b6d4'];

export const Dashboard: React.FC = () => {
  const { state } = useExpenses();
  const { expenses } = state;

  const totalExpense = useMemo(() => 
    expenses.reduce((sum, e) => sum + e.amount, 0), 
  [expenses]);

  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    expenses.forEach(e => {
      counts[e.category] = (counts[e.category] || 0) + e.amount;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const weeklyData = useMemo(() => {
    const days = ['Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan', 'Yak'];
    const data = days.map(day => ({ name: day, amount: 0 }));
    
    expenses.forEach(e => {
      const date = new Date(e.date);
      const dayIndex = (date.getDay() + 6) % 7; // Adjust Sunday=0 to be the last
      data[dayIndex].amount += e.amount;
    });
    
    return data;
  }, [expenses]);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Jami xarajat', value: formatCurrency(totalExpense), icon: Wallet, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
          { title: 'Haftalik statistika', value: formatCurrency(weeklyData.reduce((s,d) => s+d.amount, 0)), icon: TrendingUp, color: 'text-purple-400', bg: 'bg-purple-500/10' },
          { title: 'Xaridlar soni', value: expenses.length, icon: Calendar, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { title: 'O\'rtacha xarajat', value: formatCurrency(expenses.length ? totalExpense / expenses.length : 0), icon: Tag, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        ].map((stat, i) => (
          <GlassCard key={i} className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stat.title}</p>
              <h3 className="text-xl font-bold text-white">{stat.value}</h3>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 min-h-[400px] flex flex-col">
          <h3 className="text-lg font-bold mb-6 text-white">Haftalik dinamika</h3>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1E1E26" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 10}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#14141A', 
                    borderRadius: '12px', 
                    border: '1px solid #1E293B',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                  }} 
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => [formatCurrency(value), 'Summa']}
                />
                <Area type="monotone" dataKey="amount" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="min-h-[400px] flex flex-col">
          <h3 className="text-lg font-bold mb-6 text-white text-center">Kategoriyalar</h3>
          <div className="flex-1 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#14141A', borderRadius: '12px', border: '1px solid #1E293B' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => formatCurrency(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] uppercase font-bold text-slate-500">
            {categoryData.slice(0, 4).map((c, i) => (
              <div key={i} className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="truncate">{c.name}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
