const STORAGE_KEY = 'sleek_task_board';
const VERSION_KEY = 'sleek_task_version';
const CURRENT_VERSION = '3';

// Schema changed in v3 (activity log, numbered tasks, named column inks).
// Older saved boards are discarded and the fresh demo board loads instead.
try {
  if (localStorage.getItem(VERSION_KEY) !== CURRENT_VERSION) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(VERSION_KEY, CURRENT_VERSION);
  }
} catch {
  // storage unavailable (private mode); the app still runs in memory
}

export function loadBoard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const board = JSON.parse(raw);
    if (!Array.isArray(board.columnOrder) || !board.columns || !board.tasks) return null;
    if (!Array.isArray(board.activity)) board.activity = [];
    return board;
  } catch {
    return null;
  }
}

export function saveBoard(board) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  } catch {
    // storage full or unavailable
  }
}

export function loadValue(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveValue(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}
