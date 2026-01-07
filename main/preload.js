const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  startDrag: (position) => ipcRenderer.send('start-drag', position),
  dragMove: (position) => ipcRenderer.send('drag-move', position),
  dragEnd: () => ipcRenderer.send('drag-end'),
  saveData: (data) => ipcRenderer.invoke('save-data', data),
  loadData: () => ipcRenderer.invoke('load-data')
});