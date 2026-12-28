'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { scrollToId } from '../lib/scroll';
import { useHydratedReducedMotion } from '../lib/reduced-motion';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isReduced = useHydratedReducedMotion();

  useEffect(() => {
    let frame = 0;
    let timer = 0;

    const scrollToCurrentHash = () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      if (document.documentElement.classList.contains('ct-daisy-active')) return;

      const rawHash = window.location.hash.slice(1);
      if (!rawHash) return;

      let hash = rawHash;
      try {
        hash = decodeURIComponent(rawHash);
      } catch {
        /* keep the raw hash */
      }

      frame = window.requestAnimationFrame(() => {
        timer = window.setTimeout(() => {
          if (!document.documentElement.classList.contains('ct-daisy-active')) {
            scrollToId(hash, -16);
          }
        }, isReduced ? 0 : 420);
      });
    };

    window.addEventListener('hashchange', scrollToCurrentHash);
    window.addEventListener('intro:done', scrollToCurrentHash);
    scrollToCurrentHash();

    return () => {
      window.removeEventListener('hashchange', scrollToCurrentHash);
      window.removeEventListener('intro:done', scrollToCurrentHash);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname, isReduced]);

  // No exit animation / AnimatePresence wait mode: the previous page stays
  // fully visible until the new route is ready, then swaps in with a quick
  // fade. (The old wait-mode exit could leave a blank, stuck-at-opacity-0
  // page if an animation was interrupted.)
  return (
    <motion.div
      key={pathname}
      className="ct-page-transition"
      initial={isReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: isReduced
          ? { duration: 0 }
          : { duration: 0.18, ease: 'easeOut' },
      }}
    >
      {children}
    </motion.div>
  );
}
