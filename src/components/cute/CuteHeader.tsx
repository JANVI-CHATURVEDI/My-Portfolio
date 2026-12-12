'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../ThemeProvider';
import { Flower, RuleFlowers } from './Flower';
import CuteNavFolder from './CuteNavFolder';
import CuteNavAbout from './CuteNavAbout';
import CuteNavSayHi from './CuteNavSayHi';

export default function CuteHeader() {
  const { theme, toggleTheme } = useTheme();
  const themeRef = useRef<HTMLButtonElement>(null);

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
      <div className="ct-header-video" aria-hidden="true">
        <video
          src="/videos/portfolio-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="ct-video"
        />
      </div>

      <div className="ct-header-row">
        <Link href="/" className="ct-logo" aria-label="Janvi — home">
          <span>janvi</span>
          <span className="ct-logo-dot">.</span>
          <Flower
            className="ct-logo-flower"
            variant="daisy"
            size={19}
            rotate={12}
          />
        </Link>

        <nav className="ct-nav" aria-label="Primary">
          <CuteNavFolder />
          <CuteNavAbout />
          <CuteNavSayHi />

          <button
            ref={themeRef}
            type="button"
            className="ct-theme-toggle"
            onClick={handleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            <Sun size={17} strokeWidth={1.8} className="ct-theme-sun" aria-hidden="true" />
            <Moon size={17} strokeWidth={1.8} className="ct-theme-moon" aria-hidden="true" />
          </button>
        </nav>
      </div>

      <RuleFlowers position="bottom" />
    </header>
  );
}
