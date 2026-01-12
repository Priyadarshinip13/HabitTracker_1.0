
import React from 'react';
import { Habit } from '../types';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string, date: string) => void;
  onDelete: (id: string) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle, onDelete }) => {
  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = habit.logs.some(l => l.date === today && l.completed);

  // Simple streak calculation
  const calculateStreak = () => {
    let streak = 0;
    const sortedLogs = [...habit.logs].sort((a, b) => b.date.localeCompare(a.date));
    for (const log of sortedLogs) {
      if (log.completed) streak++;
      else if (log.date !== today) break;
    }
    return streak;
  };

  const streak = calculateStreak();

  return (
    <div className={`glass relative overflow-hidden group p-5 rounded-3xl transition-all hover:border-white/20 border border-white/10 ${isCompletedToday ? 'shadow-lg shadow-cyan-950/20' : ''}`}>
      {/* Accent glow */}
      <div className={`absolute -top-12 -right-12 w-24 h-24 blur-3xl rounded-full opacity-20 ${habit.color.replace('bg-', 'bg-')}`}></div>

      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-2xl ${habit.color} bg-opacity-10 border border-white/5 flex items-center justify-center text-xl`}>
            {habit.icon}
          </div>
          <div>
            <h3 className="font-bold text-gray-100">{habit.name}</h3>
            <p className="text-xs text-gray-500 capitalize">{habit.frequency}</p>
          </div>
        </div>
        <button 
          onClick={() => onDelete(habit.id)}
          className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-all text-gray-600"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>

      <p className="text-xs text-gray-400 mb-6 line-clamp-1">{habit.description || 'Consistency is the only metric.'}</p>

      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <div className="text-2xl font-bold tracking-tighter text-white">
            {streak}
            <span className="text-xs font-normal text-gray-500 ml-1">day streak</span>
          </div>
          {/* Sparkline approximation */}
          <div className="flex space-x-1 h-1.5">
            {[...Array(7)].map((_, i) => {
              const d = new Date();
              d.setDate(d.getDate() - (6 - i));
              const dStr = d.toISOString().split('T')[0];
              const completed = habit.logs.some(l => l.date === dStr && l.completed);
              return (
                <div 
                  key={i} 
                  className={`flex-1 rounded-full transition-all duration-500 ${completed ? 'bg-cyan-400' : 'bg-white/5'}`}
                />
              );
            })}
          </div>
        </div>

        <button
          onClick={() => onToggle(habit.id, today)}
          className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
            isCompletedToday 
            ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]' 
            : 'bg-white/5 hover:bg-white/10 text-gray-500 hover:text-white'
          }`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default HabitCard;
