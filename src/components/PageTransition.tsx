'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { scrollToId } from '../utils/scroll';
import { EASE } from '../lib/motion';
export default function PageTransition({ children }: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    useEffect(() => {
        const hash = window.location.hash.replace('#', '');
        if (!hash)
            return;
        const timer = window.setTimeout(() => scrollToId(hash, -16), isReduced ? 0 : 520);
        return () => window.clearTimeout(timer);
    }, [pathname, isReduced]);
    return (<AnimatePresence mode="wait" initial={false}>
      <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: isReduced ? 0 : 0.5, ease: EASE } }} exit={{ opacity: 0, transition: { duration: isReduced ? 0 : 0.2, ease: 'easeIn' } }}>
        {children}
      </motion.div>
    </AnimatePresence>);
}
