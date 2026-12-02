'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useHydratedReducedMotion } from '../lib/reduced-motion';
function Word({ children, progress, range, }: {
    children: string;
    progress: MotionValue<number>;
    range: [
        number,
        number
    ];
}) {
    const opacity = useTransform(progress, range, [0.16, 1]);
    return (<motion.span style={{ opacity }} className="mr-[0.24em] inline-block">
      {children}
    </motion.span>);
}
export default function ScrollWords({ text, className = '', }: {
    text: string;
    className?: string;
}) {
    const ref = useRef<HTMLParagraphElement>(null);
    const isReduced = useHydratedReducedMotion();
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start 0.85', 'end 0.55'],
    });
    const words = text.split(' ');
    const span = 0.55;
    return (<p ref={ref} className={className}>
      {isReduced
            ? text
            : words.map((word, i) => {
                const start = (i / words.length) * span;
                return (<Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, Math.min(start + 0.3, 1)]}>
                {word}
              </Word>);
            })}
    </p>);
}
