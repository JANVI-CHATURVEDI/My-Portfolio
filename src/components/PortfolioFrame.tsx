'use client';

import { usePathname } from 'next/navigation';
import MotionProvider from './MotionProvider';
import SmoothScroll from './SmoothScroll';
import CustomCursor from './CustomCursor';
import FloatingPuff from './FloatingPuff';
import ScrollIllumination from './ScrollIllumination';
import CuteShell from './cute/CuteShell';

export default function PortfolioFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/') return <>{children}</>;

  return (
    <>
      <SmoothScroll />
      <MotionProvider>
        <CuteShell>{children}</CuteShell>
        <ScrollIllumination />
        <FloatingPuff />
        <CustomCursor />
      </MotionProvider>
    </>
  );
}
