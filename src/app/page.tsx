"use client";

import React, { useState, useEffect } from "react";
import AppHeader from "../components/AppHeader";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import DraggableHeader from "../components/DraggableHeader";
import { Task } from "../types";
import { callGemini } from "../utils/aiService";
import { dataService } from "../utils/dataService";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isAiBreakingDown, setIsAiBreakingDown] = useState(false);
  const [isAiBriefing, setIsAiBriefing] = useState(false);
  const [aiBriefingMessage, setAiBriefingMessage] = useState<string | null>(
    null
  );
  const [taskName, setTaskName] = useState<string>("");
  const [taskDueDate, setTaskDueDate] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks from AppData on component mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const savedTasks = await dataService.loadTasks();
        if (savedTasks.length > 0) {
          setTasks(savedTasks);
        } else {
          // Default tasks if no saved data
          const defaultTasks = [
            {
              id: 1,
              name: "Hoàn thành Core System",
              dueDate: "",
              completed: false,
              createdAt: Date.now(),
            },
            {
              id: 2,
              name: "Thiết kế UI Anime Theme",
              dueDate: "",
              completed: false,
              createdAt: Date.now(),
            },
          ];
          setTasks(defaultTasks);
        }
      } catch (error) {
        console.error('Error loading tasks:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadTasks();
  }, []);

  // Save tasks to AppData whenever tasks change
  useEffect(() => {
    if (!isLoading && tasks.length > 0) {
      dataService.saveTasks(tasks);
    }
  }, [tasks, isLoading]);

  const handleAddTask = (e: React.FormEvent) => {
    const newTask: Task = {
      id: Date.now(),
      name: taskName.trim(),
      dueDate: taskDueDate,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setTaskName("");
    setTaskDueDate("");
  };

  const handleAiBreakdown = async () => {
    setIsAiBreakingDown(true);

    const systemPrompt =
      'Bạn là một Hệ thống Chiến thuật Anime (Tactical AI System). Nhiệm vụ của bạn là nhận vào một mục tiêu lớn và chia nhỏ nó thành 3 đến 5 nhiệm vụ con (sub-missions) cụ thể, hành động được ngay. Output chỉ trả về một JSON Array chứa các string (tên nhiệm vụ con), không kèm markdown hay text thừa. Ví dụ: ["Kiểm tra perimeter", "Hack hệ thống"]. Ngôn ngữ: Tiếng Việt.';

    const result = await callGemini(
      `Phân tích mục tiêu: "${taskName}". Hãy chia nhỏ mục tiêu này.`,
      systemPrompt
    );

    if (result) {
      try {
        const cleanJson = result
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();
        const subTasks: string[] = JSON.parse(cleanJson);

        if (Array.isArray(subTasks)) {
          const newTasks: Task[] = subTasks.map((name, i) => ({
            id: Date.now() + i,
            name: name,
            dueDate: taskDueDate,
            completed: false,
            createdAt: Date.now() + i,
          }));

          setTasks((prev) => [...newTasks, ...prev]);
          setTaskName("");
          setTaskDueDate("");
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
    if (tasks.filter((t) => !t.completed).length === 0) {
      setAiBriefingMessage(
        "Hệ thống sạch bóng. Không có nhiệm vụ nào cần báo cáo, Chỉ huy!"
      );
      return;
    }

    setIsAiBriefing(true);
    setAiBriefingMessage(null);

    const activeTaskNames = tasks
      .filter((t) => !t.completed)
      .map((t) => t.name)
      .join(", ");
    const systemPrompt =
      "Bạn là một AI trợ lý ảo phong cách Anime Cyberpunk (lạnh lùng nhưng trung thành, gọi người dùng là 'Chỉ huy' hoặc 'Commander'). Hãy phân tích danh sách các nhiệm vụ đang chờ và đưa ra một lời nhận xét ngắn gọn (tối đa 2 câu) để báo cáo tình hình hoặc thúc giục người dùng làm việc. Ngôn ngữ: Tiếng Việt.";

    const result = await callGemini(
      `Danh sách nhiệm vụ hiện tại: ${activeTaskNames}`,
      systemPrompt
    );

    if (result) {
      setAiBriefingMessage(result);
    }
    setIsAiBriefing(false);
  };

  const handleDeleteTask = (id: number) => {
    if (window.confirm("Xác nhận hủy bỏ nhiệm vụ này?")) {
      setTasks((prev) => prev.filter((task) => task.id !== id));
    }
  };

  const handleToggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDragStart = (index: number) => setDraggedIndex(index);
  const handleDragOver = (e: React.DragEvent, index: number) =>
    e.preventDefault();
  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;
    const newTasks = [...tasks];
    const [draggedItem] = newTasks.splice(draggedIndex, 1);
    newTasks.splice(targetIndex, 0, draggedItem);
    setTasks(newTasks);
    setDraggedIndex(null);
  };

  const handleMoveTask = (
    index: number,
    direction: "top" | "up" | "down" | "bottom"
  ) => {
    const newTasks = [...tasks];
    const [item] = newTasks.splice(index, 1);
    switch (direction) {
      case "top":
        newTasks.unshift(item);
        break;
      case "up":
        if (index > 0) newTasks.splice(index - 1, 0, item);
        else newTasks.unshift(item);
        break;
      case "down":
        if (index < newTasks.length) newTasks.splice(index + 1, 0, item);
        else newTasks.push(item);
        break;
      case "bottom":
        newTasks.push(item);
        break;
    }
    setTasks(newTasks);
  };

  const handleClearCompleted = () =>
    setTasks((prev) => prev.filter((t) => !t.completed));

  if (isLoading) {
    return (
      <div className="flex flex-col h-screen bg-[#09090b] text-white font-sans items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mb-4"></div>
        <p className="text-gray-400">Đang tải dữ liệu...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#09090b] text-white font-sans selection:bg-pink-500 selection:text-white overflow-hidden relative">
      <div className="flex-none z-20 bg-[#09090b]">
        <DraggableHeader />
        <div className="mx-auto max-w-2xl px-4 pt-6 pb-2">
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
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-8">
        <div className="mx-auto max-w-2xl space-y-6">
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
    </div>
  );
}
