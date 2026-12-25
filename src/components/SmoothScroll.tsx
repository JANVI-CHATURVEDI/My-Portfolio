'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { getLenis, setLenis } from '../lib/scroll';

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    // Every document gets at most one welcome cover. Set this before the
    // reduced-motion bail so a direct load of another route followed by client
    // navigation to home never mounts the intro for the first time with it unset.
    window.__ctIntroShown = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.14,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: false,
      syncTouch: false,
    });
    setLenis(lenis);
    // The welcome cover may have started before Lenis was created.
    if (document.documentElement.classList.contains('ct-daisy-active')) {
      lenis.stop();
    }
    let frame = 0;
    const raf = (time: number) => {
      if (!document.hidden) {
        lenis.raf(time);
      }
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;
    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }
    const id = window.setTimeout(() => lenis.resize(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
