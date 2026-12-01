'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { scrollToId } from '../utils/scroll';
import { EASE } from '../lib/motion';

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isReduced = mounted && !!reduced;

  useEffect(() => {
    let frame = 0;
    let timer = 0;

    const scrollToCurrentHash = () => {
      const rawHash = window.location.hash.slice(1);
      if (!rawHash) return;

      let hash = rawHash;
      try {
        hash = decodeURIComponent(rawHash);
      } catch {
      }

      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      frame = window.requestAnimationFrame(() => {
        timer = window.setTimeout(() => scrollToId(hash, -16), isReduced ? 0 : 420);
      });
    };

    scrollToCurrentHash();
    window.addEventListener('hashchange', scrollToCurrentHash);

    return () => {
      window.removeEventListener('hashchange', scrollToCurrentHash);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname, isReduced]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { duration: isReduced ? 0 : 0.28, ease: EASE },
        }}
        exit={{
          opacity: 0,
          transition: { duration: isReduced ? 0 : 0.14, ease: 'easeIn' },
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
