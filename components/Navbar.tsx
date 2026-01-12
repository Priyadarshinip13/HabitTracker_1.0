
import React from 'react';

interface NavbarProps {
  onAddClick: () => void;
  silentMode: boolean;
  onToggleSilent: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAddClick, silentMode, onToggleSilent }) => {
  return (
    <nav className="flex items-center justify-between py-4">
      <div className="flex items-center space-y-0.5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 mr-3 flex items-center justify-center font-bold text-black text-sm">N</div>
        <h1 className="text-2xl font-bold tracking-tighter">NEON<span className="text-cyan-400">TRACK</span></h1>
      </div>

      <div className="flex items-center space-x-3">
        <button 
          onClick={onToggleSilent}
          className={`p-2 rounded-xl border transition-all ${silentMode ? 'bg-gray-800 border-gray-700 text-gray-400' : 'bg-white/5 border-white/10 text-cyan-400'}`}
          title={silentMode ? "Silent Mode Active" : "Silent Mode Inactive"}
        >
          {silentMode ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
          )}
        </button>
        <button 
          onClick={onAddClick}
          className="flex items-center space-x-2 px-4 py-2 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition-all text-sm shadow-[0_0_20px_rgba(255,255,255,0.2)]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
          <span>New Habit</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
