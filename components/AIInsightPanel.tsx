
import React from 'react';
import { AIInsight } from '../types';

interface AIInsightPanelProps {
  insights: AIInsight[];
  onRefresh: () => void;
  isLoading: boolean;
}

const AIInsightPanel: React.FC<AIInsightPanelProps> = ({ insights, onRefresh, isLoading }) => {
  return (
    <div className="glass h-full rounded-[40px] border border-white/10 flex flex-col overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/10 blur-[60px] rounded-full pointer-events-none" />
      
      <div className="p-6 border-b border-white/10 flex justify-between items-center relative z-10">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <h2 className="text-sm font-bold tracking-widest text-gray-400 uppercase">Neural Insight</h2>
        </div>
        <button 
          onClick={onRefresh}
          disabled={isLoading}
          className={`p-2 hover:bg-white/5 rounded-xl transition-all ${isLoading ? 'animate-spin opacity-50' : 'text-gray-500 hover:text-white'}`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar relative z-10">
        {insights.length === 0 ? (
          <div className="text-gray-600 italic text-sm text-center py-10">Waiting for data patterns...</div>
        ) : (
          insights.map((insight, idx) => (
            <div 
              key={insight.id} 
              className={`space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-700 ${idx === 0 ? '' : 'opacity-40 hover:opacity-100 transition-opacity'}`}
            >
              <div className="flex items-start space-x-3">
                <div className="mt-1 text-cyan-400">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                </div>
                <div className="space-y-1">
                  <p className="text-[15px] leading-relaxed font-medium text-gray-200">
                    {insight.text}
                  </p>
                  <p className="text-[10px] text-gray-600 uppercase tracking-tighter">
                    {new Date(insight.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-4 bg-white/5 border-t border-white/10">
        <div className="flex items-center space-x-2 text-[11px] text-gray-500 font-mono">
          <span className="text-green-500">●</span>
          <span>Analytic Core: V3.2 Flash-Active</span>
        </div>
      </div>
    </div>
  );
};

export default AIInsightPanel;
