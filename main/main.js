const { app, BrowserWindow, screen, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs').promises;
const os = require('os');

let user32 = null;

if (process.platform === 'win32') {
  try {
    const ffi = require('ffi-napi');
    const ref = require('ref-napi');

    const voidPtr = ref.refType(ref.types.void);
    const stringPtr = ref.refType(ref.types.CString);

    user32 = ffi.Library('user32', {
      'FindWindowA': ['long', ['string', 'string']],
      'SendMessageTimeoutA': ['long', ['long', 'uint', 'long', 'long', 'uint', 'uint', 'long']],
      'EnumWindows': ['bool', [voidPtr, 'int32']],
      'GetWindowTextA': ['long', ['long', stringPtr, 'int']],
      'IsWindowVisible': ['bool', ['long']],
      'SetParent': ['long', ['long', 'long']],
      'FindWindowExA': ['long', ['long', 'long', 'string', 'string']],
      'SetWindowPos': ['bool', ['long', 'long', 'int', 'int', 'int', 'int', 'uint']]
    });
  } catch (e) {
    console.warn("Failed to load ffi-napi. Z-Order features will not work.");
  }
}

let mainWindow;
let isDragging = false;

// Data storage functions
const getDataPath = () => {
  const appDataPath = process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming');
  const appDir = path.join(appDataPath, 'AnimeTaskTracker');
  return path.join(appDir, 'tasks.json');
};

const ensureDataDir = async () => {
  const dataPath = getDataPath();
  const dir = path.dirname(dataPath);
  try {
    await fs.access(dir);
  } catch {
    await fs.mkdir(dir, { recursive: true });
  }
};

ipcMain.handle('save-data', async (event, data) => {
  try {
    await ensureDataDir();
    await fs.writeFile(getDataPath(), JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error saving data:', error);
  }
});

ipcMain.handle('load-data', async () => {
  try {
    const data = await fs.readFile(getDataPath(), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
});

function createWidget() {
  const { width, height } = screen.getPrimaryDisplay().workAreaSize;

  mainWindow = new BrowserWindow({
    width: 500,
    height: height,
    x: width - 500,
    y: 0,
    frame: false,
    transparent: true,
    resizable: true,
    skipTaskbar: true,
    type: 'desktop',
    hasShadow: true,
    alwaysOnTop: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      devTools: true,
      preload: path.join(__dirname, 'preload.js')
    },
  });

  const isDev = !app.isPackaged;
  const startUrl = isDev 
    ? 'http://localhost:3000' 
    : `file://${path.join(__dirname, '../out/index.html')}`;

  mainWindow.loadURL(startUrl);

  // Handle drag events
  ipcMain.on('start-drag', (event, { x, y }) => {
    if (!isDragging) {
      isDragging = true;
      const [currentX, currentY] = mainWindow.getPosition();
      const startX = currentX - x;
      const startY = currentY - y;
      
      const handleMouseMove = (event, { screenX, screenY }) => {
        if (isDragging) {
          mainWindow.setPosition(screenX - x, screenY - y);
        }
      };
      
      const handleMouseUp = () => {
        isDragging = false;
        ipcMain.removeListener('drag-move', handleMouseMove);
        ipcMain.removeListener('drag-end', handleMouseUp);
      };
      
      ipcMain.on('drag-move', handleMouseMove);
      ipcMain.on('drag-end', handleMouseUp);
    }
  });

  if (process.platform === 'win32' && user32) {
    attachToDesktop(mainWindow);
  }

  mainWindow.on('closed', () => (mainWindow = null));
}

function attachToDesktop(window) {
  const windowHandle = window.getNativeWindowHandle().readInt32LE(0);
  const progman = user32.FindWindowA('Progman', null);
  
  user32.SendMessageTimeoutA(progman, 0x052C, 0, 0, 0, 1000, 0);

  let workerW = 0;
  const ffi = require('ffi-napi');
  
  const finder = ffi.Callback('bool', ['long', 'int32'], (hwnd, param) => {
    let shell = user32.FindWindowExA(hwnd, 0, "SHELLDLL_DefView", null);
    if (shell > 0) {
      workerW = hwnd;
    }
    return true;
  });
  
  user32.EnumWindows(finder, 0);
  
  if (workerW === 0) workerW = progman;

  console.log("Attaching to HWND:", workerW);
  user32.SetParent(windowHandle, workerW);
}

app.whenReady().then(createWidget);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWidget();
  }
});