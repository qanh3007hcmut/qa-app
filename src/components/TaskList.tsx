'use client';

import React from 'react';
import TaskItem from './TaskItem';
import { Task } from '../types';

interface TaskListProps {
  tasks: Task[];
  draggedIndex: number | null;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onMove: (index: number, direction: 'top' | 'up' | 'down' | 'bottom') => void;
  onDragStart: (index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDrop: (e: React.DragEvent, index: number) => void;
  onClearCompleted: () => void;
}

export default function TaskList({
  tasks,
  draggedIndex,
  onDelete,
  onToggle,
  onMove,
  onDragStart,
  onDragOver,
  onDrop,
  onClearCompleted
}: TaskListProps) {
  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <div className="space-y-8">
      {/* Active Tasks */}
      <section>
        <div className="flex justify-between items-end mb-4 px-2">
          <h2 className="text-xl font-bold italic text-white flex items-center gap-2">
            <span className="w-1 h-6 bg-pink-500 block"></span>
            ACTIVE MISSIONS
          </h2>
          <span className="text-xs font-mono text-gray-500">DRAG TO REORDER PRIORITY</span>
        </div>

        <div className="space-y-0 relative min-h-25 overflow-y-auto no-scrollbar">
          {activeTasks.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-xl">
              <p className="text-gray-500">No active missions. Systems clear.</p>
            </div>
          ) : (
            activeTasks.map((task) => {
              const realIndex = tasks.findIndex(t => t.id === task.id);
              return (
                <TaskItem
                  key={task.id}
                  task={task}
                  index={realIndex}
                  totalTasks={activeTasks.length}
                  onDelete={onDelete}
                  onToggle={onToggle}
                  onMove={onMove}
                  onDragStart={() => onDragStart(realIndex)}
                  onDragOver={onDragOver}
                  onDrop={(e) => onDrop(e, realIndex)}
                  isDragging={draggedIndex === realIndex}
                />
              );
            })
          )}
        </div>
      </section>

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <section className="opacity-60 hover:opacity-100 transition-opacity duration-500">
          <div className="flex justify-between items-center mb-4 px-2 pt-8 border-t border-white/10">
            <h2 className="text-lg font-bold text-gray-400 flex items-center gap-2">
              <span className="w-1 h-5 bg-gray-600 block"></span>
              ARCHIVED LOGS
            </h2>
            <button onClick={onClearCompleted} className="text-xs text-red-400 hover:text-red-300 hover:underline">
              CLEAR ALL
            </button>
          </div>
          
          <div>
            {completedTasks.map((task) => {
              const realIndex = tasks.findIndex(t => t.id === task.id);
              return (
                <TaskItem
                  key={task.id}
                  task={task}
                  index={realIndex}
                  totalTasks={tasks.length}
                  onDelete={onDelete}
                  onToggle={onToggle}
                  onMove={() => {}} 
                  onDragStart={() => {}} 
                  onDragOver={() => {}}
                  onDrop={() => {}}
                  isDragging={false}
                />
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}