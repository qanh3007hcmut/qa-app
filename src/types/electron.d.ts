declare global {
  interface Window {
    electronAPI: {
      startDrag: (position: { x: number; y: number }) => void;
      dragMove: (position: { screenX: number; screenY: number }) => void;
      dragEnd: () => void;
    };
  }
}

export {};