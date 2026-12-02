'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { Search } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { openCommandPalette } from './command-palette/events';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Components', href: '/components' },
  { label: 'About', href: '/about' },
];

export default function BottomDock() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const btnRef = useRef<HTMLButtonElement>(null);

  if (pathname === '/puff') return null;

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : Boolean(pathname?.startsWith(href));

  const onToggle = () => {
    const r = btnRef.current?.getBoundingClientRect();
    toggleTheme(
      r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : undefined
    );
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 sm:bottom-5">
      <nav
        aria-label="Primary"
        className="glass-strong dock-nav pointer-events-auto flex items-center gap-1 rounded-full p-1.5 shadow-[var(--shadow-float)]"
      >
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={`rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-all duration-300 sm:px-3.5 ${
                active
                  ? 'bg-[var(--c1)] text-white'
                  : 'text-ink/70 hover:text-[var(--c1)]'
              }`}
            >
              {item.label}
            </Link>
          );
        })}

        <span className="mx-0.5 h-4 w-px bg-ink/15" aria-hidden="true" />

        <button
          type="button"
          onClick={openCommandPalette}
          aria-label="Open quick navigation (Ctrl+K or /)"
          title="Quick navigation (Ctrl+K or /)"
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 font-mono text-[11px] text-ink/75 transition-colors duration-200 hover:bg-ink/10 hover:text-ink"
        >
          <Search size={13} aria-hidden="true" />
          <span className="hidden text-[10px] tracking-[0.06em] opacity-75 sm:inline">
            Ctrl K
          </span>
        </button>

        <button
          ref={btnRef}
          type="button"
          className="theme-toggle"
          onClick={onToggle}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <mask id="global-mode-mask">
              <rect x="-10" y="-10" width="44" height="44" fill="#fff" />
              <circle className="cut" cx="12" cy="12" r="6.5" fill="#000" />
            </mask>
            <g mask="url(#global-mode-mask)">
              <circle className="core" cx="12" cy="12" r="5" fill="currentColor" />
            </g>
            <g className="rays">
              <path d="M12 2v2.2M12 19.8V22M2 12h2.2M19.8 12H22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
            </g>
          </svg>
        </button>
      </nav>
    </div>
  );
}
