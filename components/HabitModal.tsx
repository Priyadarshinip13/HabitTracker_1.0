
import React, { useState } from 'react';
import { Frequency } from '../types';

interface HabitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, description: string, frequency: Frequency, icon: string, color: string) => void;
}

const COLORS = [
  { class: 'bg-cyan-500', name: 'Cyan' },
  { class: 'bg-purple-500', name: 'Purple' },
  { class: 'bg-blue-500', name: 'Blue' },
  { class: 'bg-indigo-500', name: 'Indigo' },
  { class: 'bg-pink-500', name: 'Pink' },
  { class: 'bg-orange-500', name: 'Orange' },
];

const ICONS = ['🔥', '💪', '🧠', '🧘', '💧', '🏃', '📚', '💻', '☀️', '🌙'];

const HabitModal: React.FC<HabitModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('daily');
  const [icon, setIcon] = useState(ICONS[0]);
  const [color, setColor] = useState(COLORS[0].class);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="glass relative w-full max-w-lg p-8 rounded-[40px] border border-white/10 shadow-2xl overflow-hidden">
        {/* Glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-600/20 blur-[80px] rounded-full" />
        
        <div className="relative space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold tracking-tight">New Discipline</h2>
            <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-gray-500 hover:text-white transition-all">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-1 ml-1">Intent Name</label>
              <input 
                autoFocus
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Morning Meditation..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-1 ml-1">Description (Optional)</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Why does this matter?"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all resize-none"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 ml-1">Frequency</label>
                <div className="flex bg-white/5 rounded-xl p-1 border border-white/5">
                  {(['daily', 'weekly'] as Frequency[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFrequency(f)}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all capitalize ${frequency === f ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 ml-1">Identity Icon</label>
                <div className="flex bg-white/5 rounded-xl p-1 border border-white/5 overflow-x-auto no-scrollbar">
                  {ICONS.map((i) => (
                    <button
                      key={i}
                      onClick={() => setIcon(i)}
                      className={`min-w-[40px] h-10 flex items-center justify-center text-lg rounded-lg transition-all ${icon === i ? 'bg-white/10 scale-110' : 'opacity-40 hover:opacity-100'}`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 uppercase tracking-widest mb-2 ml-1">System Color</label>
              <div className="flex space-x-3">
                {COLORS.map((c) => (
                  <button
                    key={c.class}
                    onClick={() => setColor(c.class)}
                    className={`w-8 h-8 rounded-full ${c.class} transition-all ${color === c.class ? 'ring-2 ring-offset-2 ring-offset-black ring-white scale-110' : 'opacity-60'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={() => onSave(name, description, frequency, icon, color)}
            disabled={!name}
            className="w-full py-4 bg-white text-black font-bold rounded-2xl hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_10px_30px_rgba(255,255,255,0.1)]"
          >
            Establish Discipline
          </button>
        </div>
      </div>
    </div>
  );
};

export default HabitModal;
