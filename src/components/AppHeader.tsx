'use client';

import React from 'react';
import { Sparkles, BrainCircuit, MessageSquare } from 'lucide-react';
import { Task } from '../types';

interface AppHeaderProps {
  tasks: Task[];
  isAiBriefing: boolean;
  aiBriefingMessage: string | null;
  onAiBriefing: () => void;
}

export default function AppHeader({
  tasks,
  isAiBriefing,
  aiBriefingMessage,
  onAiBriefing
}: AppHeaderProps) {
  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <header className="mb-10 text-center relative">
      <div className="absolute right-0 top-0">
        <button 
          onClick={onAiBriefing}
          disabled={isAiBriefing}
          className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-900/20 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-900/40 hover:scale-105 transition-all disabled:opacity-50"
          title="AI Tactical Briefing"
        >
          {isAiBriefing ? (
            <BrainCircuit size={16} className="animate-pulse" />
          ) : (
            <MessageSquare size={16} />
          )}
          <span className="text-xs font-bold uppercase tracking-wider hidden sm:block">Briefing</span>
        </button>
      </div>

      <div className="inline-flex items-center justify-center gap-2 mb-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
        <Sparkles size={14} className="text-yellow-400" />
        <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase">System Active</span>
      </div>
      
      <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">
        TASK<span className="text-white">FORCE</span>
      </h1>
      
      <p className="mt-4 text-gray-400 font-mono text-sm">
        <span className="text-pink-500">Pending:</span> {activeTasks.length} &nbsp;/&nbsp; <span className="text-cyan-500">Archived:</span> {completedTasks.length}
      </p>

      {aiBriefingMessage && (
        <div className="mt-6 mx-auto max-w-lg animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="bg-cyan-950/30 border border-cyan-500/30 rounded-lg p-4 relative">
            <div className="absolute -top-3 left-4 bg-[#09090b] px-2 text-xs font-mono text-cyan-400 flex items-center gap-1">
              <BrainCircuit size={12} /> AI SYSTEM LOG
            </div>
            <p className="text-cyan-100 text-sm italic">"{aiBriefingMessage}"</p>
          </div>
        </div>
      )}
    </header>
  );
}