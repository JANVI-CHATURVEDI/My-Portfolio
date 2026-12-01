'use client';

import { useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../ThemeProvider';

/**
 * Fixed top-right 44px rounded-square theme toggle button matching v2 tokens.
 */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const btnRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    toggleTheme(
      rect
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : undefined
    );
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={handleToggle}
      className="v2-theme-toggle"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      <Sun size={18} strokeWidth={1.75} className="v2-icon-sun" aria-hidden="true" />
      <Moon size={18} strokeWidth={1.75} className="v2-icon-moon" aria-hidden="true" />
    </button>
  );
}
