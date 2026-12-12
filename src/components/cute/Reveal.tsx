'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * Small, soft reveal used on section headings and cards. Framer Motion's
 * global `reducedMotion="user"` config turns the transform off for visitors
 * who prefer reduced motion.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        type: 'spring',
        stiffness: 110,
        damping: 18,
        mass: 0.8,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
