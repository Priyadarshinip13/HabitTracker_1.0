
import React, { useState, useEffect, useCallback } from 'react';
import { Habit, AppState, AIInsight, Frequency } from './types';
import { getHabitInsights } from './services/geminiService';
import HabitCard from './components/HabitCard';
import HabitModal from './components/HabitModal';
import AIInsightPanel from './components/AIInsightPanel';
import Navbar from './components/Navbar';
import StatsOverview from './components/StatsOverview';

const STORAGE_KEY = 'neon_habit_tracker_data';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      habits: [],
      insights: [
        {
          id: 'initial',
          text: "System initialized. I am your silent observer. Start by defining your core disciplines.",
          type: 'analytical',
          timestamp: new Date().toISOString()
        }
      ],
      silentMode: false
    };
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRefreshingInsight, setIsRefreshingInsight] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addHabit = (name: string, description: string, frequency: Frequency, icon: string, color: string) => {
    const newHabit: Habit = {
      id: crypto.randomUUID(),
      name,
      description,
      frequency,
      createdAt: new Date().toISOString(),
      logs: [],
      icon,
      color
    };
    setState(prev => ({
      ...prev,
      habits: [...prev.habits, newHabit]
    }));
    setIsModalOpen(false);
  };

  const deleteHabit = (id: string) => {
    setState(prev => ({
      ...prev,
      habits: prev.habits.filter(h => h.id !== id)
    }));
  };

  const toggleHabit = (id: string, date: string) => {
    setState(prev => ({
      ...prev,
      habits: prev.habits.map(h => {
        if (h.id === id) {
          const existingLogIndex = h.logs.findIndex(l => l.date === date);
          const newLogs = [...h.logs];
          if (existingLogIndex >= 0) {
            newLogs[existingLogIndex].completed = !newLogs[existingLogIndex].completed;
          } else {
            newLogs.push({ date, completed: true });
          }
          return { ...h, logs: newLogs };
        }
        return h;
      })
    }));
  };

  const refreshInsights = async () => {
    if (isRefreshingInsight) return;
    setIsRefreshingInsight(true);
    const newText = await getHabitInsights(state.habits);
    const newInsight: AIInsight = {
      id: crypto.randomUUID(),
      text: newText,
      type: 'analytical',
      timestamp: new Date().toISOString()
    };
    setState(prev => ({
      ...prev,
      insights: [newInsight, ...prev.insights].slice(0, 10)
    }));
    setIsRefreshingInsight(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-gray-100 flex flex-col md:flex-row">
      {/* Sidebar for Mobile / Desktop layout toggle */}
      <div className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 space-y-8">
        <Navbar 
          onAddClick={() => setIsModalOpen(true)} 
          silentMode={state.silentMode} 
          onToggleSilent={() => setState(p => ({...p, silentMode: !p.silentMode}))}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-8">
            <StatsOverview habits={state.habits} />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold tracking-tight">Active Disciplines</h2>
                <span className="text-sm text-gray-500">{state.habits.length} total</span>
              </div>
              
              {state.habits.length === 0 ? (
                <div className="glass p-12 rounded-3xl flex flex-col items-center justify-center text-center space-y-4 border-dashed border-2 border-white/5">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-2xl">⚡</div>
                  <div>
                    <h3 className="text-lg font-medium">No habits established</h3>
                    <p className="text-sm text-gray-500 mt-1">Discipline starts with a single intent. Define yours.</p>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="mt-4 px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-full transition-all font-medium text-sm shadow-lg shadow-cyan-900/20"
                  >
                    Define Intent
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {state.habits.map(habit => (
                    <HabitCard 
                      key={habit.id} 
                      habit={habit} 
                      onToggle={toggleHabit} 
                      onDelete={deleteHabit}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* AI Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <AIInsightPanel 
              insights={state.insights} 
              onRefresh={refreshInsights}
              isLoading={isRefreshingInsight}
            />
          </div>
        </div>
      </div>

      <HabitModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={addHabit}
      />
    </div>
  );
};

export default App;
