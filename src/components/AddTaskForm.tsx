'use client';

import { useState } from 'react';

interface Task {
  id: number;
  name: string;
  priority: number;
  dueDate: string;
}

interface AddTaskFormProps {
  onAddTask: (task: Omit<Task, 'id'>) => void;
}

export default function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  const [name, setName] = useState('');
  const [priority, setPriority] = useState(5);
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dueDate) {
      alert('Please fill out both task name and due date.');
      return;
    }
    onAddTask({ name, priority, dueDate });
    setName('');
    setDueDate('');
    setPriority(5);
  };

  return (
    <div className="mb-8">
      <form onSubmit={handleSubmit} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl border border-pink-200 dark:border-purple-700">
        <div className="flex flex-wrap gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="✨ Enter a magical task..."
            className="grow border-2 border-pink-200 dark:border-purple-600 p-3 rounded-xl bg-white/90 dark:bg-gray-700/90 dark:text-white placeholder-pink-400 dark:placeholder-purple-300 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 transition-all duration-300"
          />
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border-2 border-pink-200 dark:border-purple-600 p-3 rounded-xl bg-white/90 dark:bg-gray-700/90 dark:text-white focus:border-purple-400 focus:ring-2 focus:ring-purple-200 transition-all duration-300"
          />
          <div className="flex flex-col">
            <label className="text-sm font-medium text-purple-600 dark:text-purple-300 mb-1">Priority: {priority}</label>
            <input
              type="range"
              min="1"
              max="10"
              value={priority}
              onChange={(e) => setPriority(Number(e.target.value))}
              className="w-32 h-2 bg-gradient-to-r from-green-300 via-yellow-300 via-orange-300 to-red-400 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
          <button 
            type="submit" 
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-purple-500 shadow-lg hover:shadow-xl"
          >
            🌟 Add Task
          </button>
        </div>
      </form>
    </div>
  );
}
