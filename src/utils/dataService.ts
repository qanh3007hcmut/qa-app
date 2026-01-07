import { Task } from '../types';

export const dataService = {
  async saveTasks(tasks: Task[]): Promise<void> {
    if (window.electronAPI) {
      await window.electronAPI.saveData(tasks);
    } else {
      localStorage.setItem('anime_tasks', JSON.stringify(tasks));
    }
  },

  async loadTasks(): Promise<Task[]> {
    if (window.electronAPI) {
      return await window.electronAPI.loadData();
    } else {
      const stored = localStorage.getItem('anime_tasks');
      return stored ? JSON.parse(stored) : [];
    }
  }
};