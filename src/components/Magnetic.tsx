"use client";
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
export default function Magnetic({ children, strength = 0.35, className, }: {
    children: React.ReactNode;
    strength?: number;
    className?: string;
}) {
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    const ref = useRef<HTMLSpanElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.5 });
    const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.5 });
    const onMove = (e: React.PointerEvent) => {
        const el = ref.current;
        if (!el || e.pointerType !== 'mouse')
            return;
        const r = el.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const onLeave = () => {
        x.set(0);
        y.set(0);
    };
    if (isReduced)
        return <span className={className}>{children}</span>;
    return (<motion.span ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} style={{ x: sx, y: sy }} className={`inline-block ${className ?? ''}`}>
      {children}
    </motion.span>);
}
