'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { setLenis } from '../utils/scroll';
export default function SmoothScroll() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return;
        const lenis = new Lenis({
            duration: 1.35,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 0.92,
            touchMultiplier: 1.4,
            lerp: 0.085,
            autoRaf: false,
            syncTouch: false,
        });
        setLenis(lenis);
        let frame = 0;
        const raf = (time: number) => {
            lenis.raf(time);
            frame = requestAnimationFrame(raf);
        };
        frame = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(frame);
            setLenis(null);
            lenis.destroy();
        };
    }, []);
    return null;
}
