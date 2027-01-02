'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import { listenToCoast } from '../../lib/coast-sound';
import { useTheme } from '../ThemeProvider';
import { RuleMarks } from './InkMark';
import CuteNavFolder from './CuteNavFolder';
import CuteNavAbout from './CuteNavAbout';
import CuteNavSayHi from './CuteNavSayHi';
import CoastScene from './CoastScene';
import SoundToggle from './SoundToggle';

export default function CuteHeader() {
  const classic = usePathname() === '/classic';
  const { theme, toggleTheme } = useTheme();
  const themeRef = useRef<HTMLButtonElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sceneRef.current) return listenToCoast(sceneRef.current);
  }, []);

  const handleTheme = () => {
    const rect = themeRef.current?.getBoundingClientRect();
    toggleTheme(
      rect
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : undefined
    );
  };

  return (
    <header className="ct-header">
      <div ref={sceneRef} className="ct-header-scene" aria-hidden="true">
        <CoastScene railway />
      </div>

      <SoundToggle />

      <div className="ct-header-row">
        <a href={classic ? '/' : '/classic'} target={classic ? '_top' : undefined}
          className="ct-logo" aria-label={classic ? 'Janvi’s archive' : 'Classic portfolio'}
          title={classic ? 'Back to archive' : 'Classic portfolio'}>
          <span className="ct-logo-mark" aria-hidden="true" />
        </a>

        <nav className="ct-nav" aria-label="Primary">
          <CuteNavFolder />
          <CuteNavAbout />
          <CuteNavSayHi />

          <button
            ref={themeRef}
            type="button"
            className="ct-theme-toggle"
            data-puff-control="theme"
            onClick={handleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <Sun size={17} strokeWidth={1.8} className="ct-theme-sun" aria-hidden="true" />
            <Moon size={17} strokeWidth={1.8} className="ct-theme-moon" aria-hidden="true" />
          </button>
        </nav>
      </div>

      <RuleMarks position="bottom" />
    </header>
  );
}
