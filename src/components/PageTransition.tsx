'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { scrollToId } from '../lib/scroll';
import { useHydratedReducedMotion } from '../lib/reduced-motion';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isReduced = useHydratedReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    let frame = 0;
    let timer = 0;

    const scrollToCurrentHash = () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      if (document.documentElement.classList.contains('ct-intro-active')) return;

      const rawHash = window.location.hash.slice(1);
      if (!rawHash) return;

      let hash = rawHash;
      try {
        hash = decodeURIComponent(rawHash);
      } catch {
        hash = rawHash;
      }

      frame = window.requestAnimationFrame(() => {
        timer = window.setTimeout(() => {
          if (!document.documentElement.classList.contains('ct-intro-active')) {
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

  return (
    <motion.div
      key={pathname}
      className="ct-page-transition"
      initial={mounted && !isReduced ? { opacity: 0.4, y: 9 } : false}
      animate={{
        opacity: 1,
        y: 0,
        transition: isReduced
          ? { duration: 0 }
          : { duration: 0.34, ease: [0.2, 0.75, 0.2, 1] },
      }}
    >
      {children}
    </motion.div>
  );
}
