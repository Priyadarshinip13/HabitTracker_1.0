
import React, { useMemo } from 'react';
import { Habit } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface StatsOverviewProps {
  habits: Habit[];
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ habits }) => {
  const chartData = useMemo(() => {
    const last7Days = [...Array(7)].map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    return last7Days.map(date => {
      const completions = habits.filter(h => h.logs.some(l => l.date === date && l.completed)).length;
      return {
        name: date.slice(5),
        completions
      };
    });
  }, [habits]);

  const stats = useMemo(() => {
    const totalCompletions = habits.reduce((acc, h) => acc + h.logs.filter(l => l.completed).length, 0);
    const avgCompletion = habits.length 
      ? Math.round((totalCompletions / (habits.length * 30)) * 100) // Rough avg for month
      : 0;
    
    return {
      total: totalCompletions,
      avg: Math.min(avgCompletion, 100),
      count: habits.length
    };
  }, [habits]);

  return (
    <div className="glass p-8 rounded-[40px] border border-white/10 space-y-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-600/5 blur-[100px] rounded-full" />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        <div className="space-y-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">Total Logs</p>
          <p className="text-4xl font-black text-white">{stats.total}</p>
          <div className="h-1 w-12 bg-cyan-500 rounded-full" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">System Load</p>
          <p className="text-4xl font-black text-white">{stats.count}</p>
          <div className="h-1 w-12 bg-purple-500 rounded-full" />
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-widest">Efficiency</p>
          <p className="text-4xl font-black text-white">{stats.avg}%</p>
          <div className="h-1 w-12 bg-indigo-500 rounded-full" />
        </div>
      </div>

      <div className="h-[180px] w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1f2937" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 10}} dy={10} />
            <Tooltip 
              contentStyle={{backgroundColor: '#111827', borderColor: '#374151', borderRadius: '12px', fontSize: '12px'}}
              itemStyle={{color: '#06b6d4'}}
            />
            <Area type="monotone" dataKey="completions" stroke="#06b6d4" fillOpacity={1} fill="url(#colorComp)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatsOverview;
