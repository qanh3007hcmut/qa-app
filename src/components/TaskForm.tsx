'use client';

import React, { useRef } from 'react';
import { Sparkles, Zap, BrainCircuit } from 'lucide-react';
import { Task } from '../types';

interface TaskFormProps {
  taskName: string;
  taskDueDate: string;
  isAiBreakingDown: boolean;
  onTaskNameChange: (name: string) => void;
  onTaskDueDateChange: (date: string) => void;
  onAddTask: (e: React.FormEvent) => void;
  onAiBreakdown: () => void;
}

export default function TaskForm({
  taskName,
  taskDueDate,
  isAiBreakingDown,
  onTaskNameChange,
  onTaskDueDateChange,
  onAddTask,
  onAiBreakdown
}: TaskFormProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) {
      inputRef.current?.focus();
      return;
    }
    onAddTask(e);
  };

  const handleAiClick = () => {
    if (!taskName.trim()) {
      inputRef.current?.focus();
      return;
    }
    onAiBreakdown();
  };

  return (
    <div className="bg-black/40 backdrop-blur-xl rounded-xl border border-white/10 p-1 mb-10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2">
        <div className="grow relative group">
          <input
            ref={inputRef}
            type="text"
            value={taskName}
            onChange={(e) => onTaskNameChange(e.target.value)}
            placeholder="Nhập nhiệm vụ mới..."
            className="w-full bg-transparent text-white px-4 py-3 outline-none placeholder:text-gray-600 font-medium"
          />
          <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-pink-500 to-cyan-500 transition-all duration-500 group-focus-within:w-full" />
        </div>
        
        <div className="flex gap-2">
          <div className="relative">
            <input 
              type="date" 
              value={taskDueDate}
              onChange={(e) => onTaskDueDateChange(e.target.value)}
              className="bg-white/5 text-gray-300 border border-white/10 rounded-lg px-3 py-3 text-sm focus:border-pink-500 focus:outline-none h-full"
            />
          </div>

          <button
            type="button"
            onClick={handleAiClick}
            disabled={!taskName.trim() || isAiBreakingDown}
            className="bg-purple-600/20 border border-purple-500/50 text-purple-300 px-3 rounded-lg hover:bg-purple-600/40 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center"
            title="AI Tactical Breakdown (Chia nhỏ nhiệm vụ)"
          >
            {isAiBreakingDown ? <BrainCircuit size={18} className="animate-spin" /> : <Sparkles size={18} />}
          </button>

          <button
            type="submit"
            disabled={!taskName.trim() || isAiBreakingDown}
            className="bg-white text-black font-black uppercase tracking-wider px-6 py-3 rounded-lg hover:bg-linear-to-r hover:from-pink-500 hover:to-purple-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
          >
            <Zap size={18} fill="currentColor" /> Deploy
          </button>
        </div>
      </form>
    </div>
  );
}