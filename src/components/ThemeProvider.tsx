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
  theme: 'dark',
  mounted: false,
  toggleTheme: () => {},
  setThemeMode: () => {},
});

function applyThemeToDom(next: ThemeMode) {
  const root = document.documentElement;
  root.dataset.theme = next;
  root.classList.toggle('dark', next === 'dark');
  root.style.colorScheme = next;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let initial: ThemeMode = 'dark';
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        initial = saved;
      } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        initial = 'light';
      }
    } catch {
    }
    applyThemeToDom(initial);
    setTheme(initial);
    setMounted(true);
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
