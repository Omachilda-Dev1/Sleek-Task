import { useState, useEffect, useCallback } from 'react';
import { loadValue, saveValue } from './usePersistence';

const STORAGE_KEY = 'sleek_task_theme';

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = loadValue(STORAGE_KEY, null);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0A1C36' : '#12305C');
    saveValue(STORAGE_KEY, theme);
  }, [theme]);

  const toggle = useCallback(() => setTheme(t => (t === 'dark' ? 'light' : 'dark')), []);

  return { theme, toggle };
}
