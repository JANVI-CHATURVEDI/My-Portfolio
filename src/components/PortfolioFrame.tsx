'use client';

import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import MotionProvider from './MotionProvider';
import SmoothScroll from './SmoothScroll';
import CustomCursor from './CustomCursor';
import FloatingPuff from './FloatingPuff';
import ScrollIllumination from './ScrollIllumination';
import CuteShell from './cute/CuteShell';

const subscribe = () => () => {};
const inPhone = () => Boolean(document.documentElement.dataset.phone);
const serverSnapshot = () => false;

export default function PortfolioFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const embedded = useSyncExternalStore(subscribe, inPhone, serverSnapshot);
  if (pathname === '/') return <>{children}</>;

  return (
    <>
      {!embedded && <SmoothScroll />}
      <MotionProvider>
        <CuteShell>{children}</CuteShell>
        {!embedded && <>
          <ScrollIllumination />
          <FloatingPuff />
          <CustomCursor />
        </>}
      </MotionProvider>
    </>
  );
}
