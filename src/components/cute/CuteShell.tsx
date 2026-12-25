'use client';

import { usePathname } from 'next/navigation';
import PageTransition from '../PageTransition';
import CuteHeader from './CuteHeader';
import CuteFooter from './CuteFooter';
import DaisyReveal from '../DaisyReveal';

/**
 * The centered content column with dashed side rails. Every portfolio route
 * lives inside it; playback pages and admin screens stay full-bleed.
 *
 * The first-visit welcome cover is mounted as a sibling of the shell (not
 * inside it) so it is server rendered for `/` without inheriting the shell's
 * stacking context or page-transition transform.
 */
export default function CuteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const chromeless =
    pathname === '/puff' || pathname.startsWith('/admin') || pathname.startsWith('/api');

  if (chromeless) return <>{children}</>;

  return (
    <>
      <div className="ct-shell">
        <CuteHeader />
        <PageTransition>{children}</PageTransition>
        <CuteFooter />
      </div>
      {pathname === '/' ? <DaisyReveal /> : null}
    </>
  );
}
