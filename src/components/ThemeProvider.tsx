'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'portfolio:theme';

interface ThemeContextValue {
  theme: ThemeMode;
  mounted: boolean;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setThemeMode: (next: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  mounted: false,
  toggleTheme: () => {},
  setThemeMode: () => {},
});

function applyThemeToDom(next: ThemeMode) {
  const root = document.documentElement;
  root.dataset.theme = next;
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;
  if (location.pathname !== '/') {
    const bar = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (bar) bar.content = next === 'dark' ? '#000000' : '#ffffff';
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = (next: ThemeMode) => {
      applyThemeToDom(next);
      setTheme(next);
    };
    sync(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
    setMounted(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        sync(event.newValue === 'dark' ? 'dark' : 'light');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setThemeMode = useCallback((next: ThemeMode) => {
    applyThemeToDom(next);
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
    }
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as Document & {
        startViewTransition?: (callback: () => void) => { ready: Promise<void> };
      };

      if (calm || !doc.startViewTransition) {
        setThemeMode(next);
        return;
      }

      const x = origin?.x ?? window.innerWidth - 40;
      const y = origin?.y ?? 36;
      const R = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const vt = doc.startViewTransition(() => setThemeMode(next));
      vt.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`],
            },
            {
              duration: 750,
              easing: 'cubic-bezier(0.65, 0, 0.25, 1)',
              pseudoElement: '::view-transition-new(root)',
            } as KeyframeAnimationOptions & { pseudoElement: string }
          );
        })
        .catch(() => {});
    },
    [setThemeMode]
  );

  return (
    <ThemeContext.Provider value={{ theme, mounted, toggleTheme, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
