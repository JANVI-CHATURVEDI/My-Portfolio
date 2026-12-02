'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Blocks, BriefcaseBusiness, House, Mail, Search, UserRound } from 'lucide-react';
import { scrollToId } from '../../utils/scroll';
import { openCommandPalette } from '../command-palette/events';

const NAV_ITEMS = [
  { label: 'Home', href: '/', icon: House },
  { label: 'Projects', href: '/projects', icon: BriefcaseBusiness },
  { label: 'Components', href: '/components', icon: Blocks },
  { label: 'About', href: '/about', icon: UserRound },
  { label: 'Contact', href: '#site-footer', icon: Mail },
];

/**
 * Floating bottom navigation pill restyled with v2 tokens (surface bg,
 * 1px border, rounded-full, backdrop blur) while preserving routes & Ctrl+K.
 */
export default function PortfolioDock() {
  const pathname = usePathname();
  if (pathname === '/puff') return null;

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : Boolean(pathname?.startsWith(href));

  return (
    <div className="v2-dock-wrap">
      <nav aria-label="Primary" className="v2-dock-nav">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              aria-label={item.label}
              title={item.label}
              onClick={item.label === 'Contact' ? (event) => {
                event.preventDefault();
                scrollToId('site-footer');
              } : undefined}
              className={`v2-dock-link${active ? ' is-active' : ''}`}
            >
              <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
            </Link>
          );
        })}

        <span className="v2-dock-sep" aria-hidden="true" />

        <button
          type="button"
          onClick={openCommandPalette}
          aria-label="Open quick navigation (Ctrl+K or /)"
          title="Quick navigation (Ctrl+K or /)"
          className="v2-dock-search"
        >
          <Search size={14} aria-hidden="true" />
          <span className="v2-dock-kbd">Ctrl K</span>
        </button>
      </nav>
    </div>
  );
}
