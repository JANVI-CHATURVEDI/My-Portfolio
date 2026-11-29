'use client';
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
type Mode = 'default' | 'link' | 'view' | 'drag';
const LABELS: Record<Mode, string> = {
    default: '',
    link: '',
    view: 'View',
    drag: 'Drag',
};
export default function CustomCursor() {
    const reduced = useReducedMotion();
    const [enabled, setEnabled] = useState(false);
    const [mode, setMode] = useState<Mode>('default');
    const [onDark, setOnDark] = useState(false);
    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const rx = useSpring(x, { stiffness: 500, damping: 38, mass: 0.6 });
    const ry = useSpring(y, { stiffness: 500, damping: 38, mass: 0.6 });
    useEffect(() => {
        if (reduced)
            return;
        const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (!fine)
            return;
        setEnabled(true);
        document.documentElement.classList.add('custom-cursor');
        let current: Mode = 'default';
        const move = (e: PointerEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            const target = e.target as HTMLElement | null;
            const marker = target?.closest?.('[data-cursor]') as HTMLElement | null;
            const next: Mode = marker
                ? (marker.dataset.cursor as Mode) || 'link'
                : target?.closest?.('a, button, [role="button"], input, textarea, select')
                    ? 'link'
                    : 'default';
            if (next !== current) {
                current = next;
                setMode(next);
            }
            const dark = Boolean(target?.closest?.('[data-dark]'));
            setOnDark(dark);
        };
        window.addEventListener('pointermove', move, { passive: true });
        return () => {
            window.removeEventListener('pointermove', move);
            document.documentElement.classList.remove('custom-cursor');
        };
    }, [reduced, x, y]);
    if (!enabled)
        return null;
    const big = mode === 'view' || mode === 'drag';
    return (<div aria-hidden className="custom-cursor-root pointer-events-none fixed inset-0 z-[190]">
      <motion.span style={{ x, y, translateX: '-50%', translateY: '-50%' }} animate={{ opacity: big ? 0 : 1, scale: big ? 0 : 1 }} transition={{ duration: 0.25 }} className={`absolute left-0 top-0 block h-[5px] w-[5px] rounded-full ${onDark ? 'bg-paper' : 'bg-ink'}`}/>
      <motion.span style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }} animate={{
            width: big ? 84 : mode === 'link' ? 48 : 34,
            height: big ? 84 : mode === 'link' ? 48 : 34,
            backgroundColor: mode === 'link' && !big ? (onDark ? 'rgba(255,255,255,0.08)' : 'rgba(11,11,12,0.05)') : 'rgba(255,255,255,0)',
            borderColor: big ? (onDark ? 'rgba(255,255,255,0.9)' : 'rgba(11,11,12,0.9)') : (onDark ? 'rgba(255,255,255,0.4)' : 'rgba(11,11,12,0.35)'),
        }} transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }} className="absolute left-0 top-0 flex items-center justify-center rounded-full border">
        <motion.span animate={{ opacity: big ? 1 : 0 }} transition={{ duration: 0.2 }} className="micro-sm whitespace-nowrap text-ink">
          {LABELS[mode]}
        </motion.span>
      </motion.span>
    </div>);
}
