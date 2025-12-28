'use client';

import React, { useRef, useEffect } from 'react';
import { GripHorizontal } from 'lucide-react';

export default function DraggableHeader() {
  const dragRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dragElement = dragRef.current;
    if (!dragElement || typeof window === 'undefined' || !window.electronAPI) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      
      window.electronAPI.startDrag({ x: startX, y: startY });
      
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        window.electronAPI.dragMove({ screenX: e.screenX, screenY: e.screenY });
      }
    };

    const handleMouseUp = () => {
      if (isDragging) {
        isDragging = false;
        window.electronAPI.dragEnd();
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      }
    };

    dragElement.addEventListener('mousedown', handleMouseDown);

    return () => {
      dragElement.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div
      ref={dragRef}
      className="flex items-center justify-center w-full h-8 bg-black/20 backdrop-blur-sm border-b border-white/10 cursor-move hover:bg-white/5 transition-colors"
      style={{ WebkitAppRegion: 'drag' } as any}
    >
      <GripHorizontal size={16} className="text-white/40" />
    </div>
  );
}