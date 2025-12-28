'use client';

import React from 'react';
import { 
  Trash2, Calendar, Check, 
  ChevronsUp, ChevronUp, ChevronDown, ChevronsDown, 
  GripVertical
} from 'lucide-react';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  index: number;
  totalTasks: number;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onMove: (index: number, direction: 'top' | 'up' | 'down' | 'bottom') => void;
  onDragStart: (index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDrop: (e: React.DragEvent, index: number) => void;
  isDragging: boolean;
}

const getDynamicStyle = (index: number, total: number) => {
  if (total <= 1) return {
    color: 'rgb(236, 72, 153)',
    borderColor: 'rgba(236, 72, 153, 0.5)',
    background: 'linear-gradient(to right, rgba(236, 72, 153, 0.1), transparent)'
  };

  const percent = index / (total - 1);
  const startHue = 340; 
  const endHue = 190;
  const hue = startHue - (percent * (startHue - endHue));
  
  const color = `hsl(${hue}, 90%, 65%)`;
  const borderColor = `hsla(${hue}, 90%, 65%, 0.4)`;
  const bgGradient = `linear-gradient(90deg, hsla(${hue}, 90%, 60%, 0.15) 0%, transparent 100%)`;

  return { color, borderColor, background: bgGradient };
};

export default function TaskItem({ 
  task, index, totalTasks, 
  onDelete, onToggle, onMove, 
  onDragStart, onDragOver, onDrop, isDragging 
}: TaskItemProps) {
  
  const style = getDynamicStyle(index, totalTasks);
  
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(task.id);
  };

  return (
    <div 
      draggable={!task.completed}
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDrop={(e) => onDrop(e, index)}
      className={`
        group relative flex items-center gap-3 p-3 mb-3 rounded-lg border-l-4 transition-all duration-300
        ${isDragging ? 'opacity-40 scale-95 border-dashed border-white' : 'hover:scale-[1.01] hover:shadow-[0_0_15px_rgba(0,0,0,0.5)]'}
        ${task.completed ? 'bg-black/20 border-gray-600 grayscale opacity-60' : 'bg-black/40 backdrop-blur-md'}
      `}
      style={{
        borderColor: task.completed ? undefined : style.color,
        background: task.completed ? undefined : style.background
      }}
    >
      {!task.completed && (
        <div className="cursor-grab active:cursor-grabbing text-white/20 hover:text-white/80 transition-colors p-1">
          <GripVertical size={16} />
        </div>
      )}

      <button
        onClick={() => onToggle(task.id)}
        className={`
          flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-300
          ${task.completed
            ? 'bg-gray-500 border-gray-500 text-white'
            : 'bg-transparent hover:bg-white/10'
          }
        `}
        style={{ borderColor: task.completed ? undefined : style.color }}
      >
        {task.completed && <Check size={14} strokeWidth={4} />}
      </button>

      <div className="flex-grow min-w-0 flex flex-col justify-center">
        <h3 className={`font-bold truncate tracking-wide text-sm md:text-base transition-colors ${task.completed ? 'text-gray-500 line-through' : 'text-white'}`}>
          {task.name}
        </h3>
        
        <div className="flex items-center gap-3 mt-1 text-[10px] uppercase font-mono tracking-widest text-white/50">
          <span style={{ color: task.completed ? undefined : style.color }}>
            Priority {index + 1 < 10 ? `0${index + 1}` : index + 1}
          </span>
          {task.dueDate && (
            <span className="flex items-center gap-1">
              <Calendar size={10} />
              {new Date(task.dueDate).toLocaleDateString('vi-VN')}
            </span>
          )}
        </div>
      </div>

      {!task.completed && (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="flex flex-col gap-0.5 bg-black/50 rounded p-1 border border-white/10">
            <button onClick={() => onMove(index, 'top')} title="Lên đầu (Top Priority)" className="text-white/50 hover:text-pink-400 hover:scale-110 transition-transform">
              <ChevronsUp size={12} />
            </button>
            <button onClick={() => onMove(index, 'up')} disabled={index === 0} title="Lên 1 bậc" className="text-white/50 hover:text-purple-400 hover:scale-110 transition-transform disabled:opacity-20">
              <ChevronUp size={12} />
            </button>
            <button onClick={() => onMove(index, 'down')} disabled={index === totalTasks - 1} title="Xuống 1 bậc" className="text-white/50 hover:text-blue-400 hover:scale-110 transition-transform disabled:opacity-20">
              <ChevronDown size={12} />
            </button>
            <button onClick={() => onMove(index, 'bottom')} title="Xuống đáy" className="text-white/50 hover:text-cyan-400 hover:scale-110 transition-transform">
              <ChevronsDown size={12} />
            </button>
          </div>
        </div>
      )}

      <button
        onClick={handleDelete}
        className="p-2 text-white/20 hover:text-red-500 hover:bg-red-500/10 rounded transition-all"
        title="Xóa task"
      >
        <Trash2 size={16} />
      </button>

      {!task.completed && (
        <div 
          className="absolute bottom-0 left-0 h-[1px] w-full opacity-30" 
          style={{ background: `linear-gradient(90deg, ${style.color}, transparent)` }} 
        />
      )}
    </div>
  );
}