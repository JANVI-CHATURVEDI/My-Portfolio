'use client';

import { usePathname } from 'next/navigation';
import PageTransition from '../PageTransition';
import CuteHeader from './CuteHeader';
import CuteFooter from './CuteFooter';
import SequentialPreloader from '../SequentialPreloader';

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
      {pathname === '/' ? <SequentialPreloader /> : null}
    </>
  );
}
