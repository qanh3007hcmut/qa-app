'use client';

import React, { useState, useEffect } from 'react';
import AppHeader from '../components/AppHeader';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import DraggableHeader from '../components/DraggableHeader';
import { Task } from '../types';
import { callGemini } from '../utils/aiService';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isAiBreakingDown, setIsAiBreakingDown] = useState(false);
  const [isAiBriefing, setIsAiBriefing] = useState(false);
  const [aiBriefingMessage, setAiBriefingMessage] = useState<string | null>(null);
  const [taskName, setTaskName] = useState<string>('');
  const [taskDueDate, setTaskDueDate] = useState<string>('');

  // Initialize
  useEffect(() => {
    const savedTasks = localStorage.getItem('anime_tasks');
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (e) { console.error(e); }
    } else {
      setTasks([
        { id: 1, name: "Hoàn thành Core System", dueDate: "", completed: false, createdAt: Date.now() },
        { id: 2, name: "Thiết kế UI Anime Theme", dueDate: "", completed: false, createdAt: Date.now() },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('anime_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e: React.FormEvent) => {
    const newTask: Task = {
      id: Date.now(),
      name: taskName.trim(),
      dueDate: taskDueDate,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks(prev => [newTask, ...prev]);
    setTaskName('');
    setTaskDueDate('');
  };

  const handleAiBreakdown = async () => {
    setIsAiBreakingDown(true);
    
    const systemPrompt = "Bạn là một Hệ thống Chiến thuật Anime (Tactical AI System). Nhiệm vụ của bạn là nhận vào một mục tiêu lớn và chia nhỏ nó thành 3 đến 5 nhiệm vụ con (sub-missions) cụ thể, hành động được ngay. Output chỉ trả về một JSON Array chứa các string (tên nhiệm vụ con), không kèm markdown hay text thừa. Ví dụ: [\"Kiểm tra perimeter\", \"Hack hệ thống\"]. Ngôn ngữ: Tiếng Việt.";
    
    const result = await callGemini(`Phân tích mục tiêu: "${taskName}". Hãy chia nhỏ mục tiêu này.`, systemPrompt);

    if (result) {
      try {
        const cleanJson = result.replace(/```json/g, '').replace(/```/g, '').trim();
        const subTasks: string[] = JSON.parse(cleanJson);
        
        if (Array.isArray(subTasks)) {
          const newTasks: Task[] = subTasks.map((name, i) => ({
            id: Date.now() + i,
            name: name,
            dueDate: taskDueDate,
            completed: false,
            createdAt: Date.now() + i
          }));
          
          setTasks(prev => [...newTasks, ...prev]);
          setTaskName('');
          setTaskDueDate('');
        }
      } catch (e) {
        console.error("AI JSON Parse Error", e);
        alert("Hệ thống AI gặp lỗi khi phân tích dữ liệu.");
      }
    } else {
      alert("Kết nối tới máy chủ AI thất bại.");
    }
    
    setIsAiBreakingDown(false);
  };

  const handleAiBriefing = async () => {
    if (tasks.filter(t => !t.completed).length === 0) {
      setAiBriefingMessage("Hệ thống sạch bóng. Không có nhiệm vụ nào cần báo cáo, Chỉ huy!");
      return;
    }

    setIsAiBriefing(true);
    setAiBriefingMessage(null);

    const activeTaskNames = tasks.filter(t => !t.completed).map(t => t.name).join(", ");
    const systemPrompt = "Bạn là một AI trợ lý ảo phong cách Anime Cyberpunk (lạnh lùng nhưng trung thành, gọi người dùng là 'Chỉ huy' hoặc 'Commander'). Hãy phân tích danh sách các nhiệm vụ đang chờ và đưa ra một lời nhận xét ngắn gọn (tối đa 2 câu) để báo cáo tình hình hoặc thúc giục người dùng làm việc. Ngôn ngữ: Tiếng Việt.";
    
    const result = await callGemini(`Danh sách nhiệm vụ hiện tại: ${activeTaskNames}`, systemPrompt);
    
    if (result) {
      setAiBriefingMessage(result);
    }
    setIsAiBriefing(false);
  };

  const handleDeleteTask = (id: number) => {
    if (window.confirm('Xác nhận hủy bỏ nhiệm vụ này?')) {
      setTasks(prev => prev.filter(task => task.id !== id));
    }
  };

  const handleToggleTask = (id: number) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDragStart = (index: number) => setDraggedIndex(index);
  const handleDragOver = (e: React.DragEvent, index: number) => e.preventDefault();
  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;
    const newTasks = [...tasks];
    const [draggedItem] = newTasks.splice(draggedIndex, 1);
    newTasks.splice(targetIndex, 0, draggedItem);
    setTasks(newTasks);
    setDraggedIndex(null);
  };

  const handleMoveTask = (index: number, direction: 'top' | 'up' | 'down' | 'bottom') => {
    const newTasks = [...tasks];
    const [item] = newTasks.splice(index, 1);
    switch (direction) {
      case 'top': newTasks.unshift(item); break;
      case 'up': if (index > 0) newTasks.splice(index - 1, 0, item); else newTasks.unshift(item); break;
      case 'down': if (index < newTasks.length) newTasks.splice(index + 1, 0, item); else newTasks.push(item); break;
      case 'bottom': newTasks.push(item); break;
    }
    setTasks(newTasks);
  };

  const handleClearCompleted = () => setTasks(prev => prev.filter(t => !t.completed));

  return (
    <div className="min-h-screen bg-[#09090b] text-white font-sans selection:bg-pink-500 selection:text-white overflow-x-hidden relative">
      <DraggableHeader />
      
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[30px_30px] mask-[radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />
      </div>

      <div className="container mx-auto px-4 py-6 max-w-2xl relative z-10">
        <AppHeader
          tasks={tasks}
          isAiBriefing={isAiBriefing}
          aiBriefingMessage={aiBriefingMessage}
          onAiBriefing={handleAiBriefing}
        />

        <TaskForm
          taskName={taskName}
          taskDueDate={taskDueDate}
          isAiBreakingDown={isAiBreakingDown}
          onTaskNameChange={setTaskName}
          onTaskDueDateChange={setTaskDueDate}
          onAddTask={handleAddTask}
          onAiBreakdown={handleAiBreakdown}
        />

        <TaskList
          tasks={tasks}
          draggedIndex={draggedIndex}
          onDelete={handleDeleteTask}
          onToggle={handleToggleTask}
          onMove={handleMoveTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onClearCompleted={handleClearCompleted}
        />
      </div>
    </div>
  );
}