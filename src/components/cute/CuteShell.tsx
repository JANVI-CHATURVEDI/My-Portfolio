'use client';

import { usePathname } from 'next/navigation';
import PageTransition from '../PageTransition';
import CuteHeader from './CuteHeader';
import CuteFooter from './CuteFooter';

/**
 * The centered content column with dashed side rails. Every portfolio route
 * lives inside it; playback pages and admin screens stay full-bleed.
 */
export default function CuteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const chromeless =
    pathname === '/puff' || pathname.startsWith('/admin') || pathname.startsWith('/api');
  const wide = pathname.startsWith('/components');

  if (chromeless) return <>{children}</>;

  return (
    <div className={`ct-shell${wide ? ' ct-shell--wide' : ''}`}>
      <CuteHeader />
      <PageTransition>{children}</PageTransition>
      <CuteFooter />
    </div>
  );
}
