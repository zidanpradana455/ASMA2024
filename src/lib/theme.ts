import {useEffect, useState} from 'react';

export type Theme = 'dark' | 'light';
const KEY = 'jsosce_theme';

export function readTheme(): Theme {
  try {
    return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    (document.documentElement.getAttribute('data-theme') as Theme) || readTheme());
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#F3EEE0' : '#040A1C');
    try { localStorage.setItem(KEY, theme); } catch { /* penyimpanan tidak tersedia */ }
    window.dispatchEvent(new Event('themechange'));
  }, [theme]);
  return {theme, toggle: () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))};
}
