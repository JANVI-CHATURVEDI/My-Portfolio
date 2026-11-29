'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { lockScroll } from '../utils/scroll';
import PhraseRotator from './PhraseRotator';
import { EASE } from '../lib/motion';
const MIN_STAY_MS = 5000;
const HERO_IMAGE = 'https://i.pinimg.com/1200x/43/73/7e/43737e29ea5dcf2e3d113744d49051fe.jpg';
const keyframes = `
@keyframes puffSlowZoom {
  from { transform: scale(1.05); }
  to   { transform: scale(1.13); }
}
`;
export default function Preloader() {
    const [open, setOpen] = useState(true);
    const [count, setCount] = useState(0);
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    const raf = useRef(0);
    useEffect(() => {
        lockScroll(true);
        const duration = isReduced ? 350 : MIN_STAY_MS;
        const start = performance.now();
        const closeAfterMin = () => {
            const elapsed = performance.now() - start;
            const delay = Math.max(isReduced ? 200 : 900, MIN_STAY_MS - elapsed);
            window.setTimeout(() => setOpen(false), delay);
        };
        const failSafe = window.setTimeout(() => setOpen(false), Math.max(duration + (isReduced ? 200 : 900), MIN_STAY_MS));
        const tick = (t: number) => {
            const p = Math.min((t - start) / duration, 1);
            setCount(Math.round((1 - Math.pow(1 - p, 2)) * 100));
            if (p < 1) {
                raf.current = requestAnimationFrame(tick);
            }
            else {
                closeAfterMin();
            }
        };
        raf.current = requestAnimationFrame(tick);
        return () => {
            window.clearTimeout(failSafe);
            cancelAnimationFrame(raf.current);
            lockScroll(false);
        };
    }, [isReduced]);
    return (<AnimatePresence onExitComplete={() => {
            lockScroll(false);
        }}>
      {open && (<motion.div key="intro" initial={false} exit={{ y: '-100%' }} transition={{ duration: isReduced ? 0 : 1.05, ease: EASE }} className="fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-[#0a0a0a] px-5 py-6 text-white sm:px-8 sm:py-8 lg:px-12" aria-hidden="true">
          <style dangerouslySetInnerHTML={{ __html: keyframes }}/>

          <div className="pointer-events-none absolute inset-0 z-0" style={{
                backgroundImage: `url('${HERO_IMAGE}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.78) contrast(1.15)',
                transform: 'scale(1.05)',
                animation: isReduced ? undefined : 'puffSlowZoom 25s ease-in-out infinite alternate',
            }}/>
          <div className="pointer-events-none absolute inset-0 z-0" style={{ background: 'radial-gradient(ellipse at center, transparent 5%, rgba(0,0,0,0.78) 100%)' }}/>

          <div className="pointer-events-none absolute right-10 top-10 z-10 text-[1.25rem] tracking-[0.18em] text-white/[0.28]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            031
          </div>

          <div className="pointer-events-none absolute inset-x-0 top-1/2 z-10 -translate-y-1/2 px-5 text-center sm:px-8 lg:px-12">
            <PhraseRotator />
          </div>

          <div className="pointer-events-none absolute bottom-[55px] left-1/2 z-10 h-px w-9 -translate-x-1/2 bg-white/35"/>

          <div className="relative z-10 flex items-end justify-between gap-6">
            <div className="w-full max-w-md">
              <div className="h-px w-full bg-white/15">
                <motion.div className="h-px bg-white" animate={{ width: `${count}%` }} transition={{ duration: 0.15, ease: 'linear' }}/>
              </div>
              <p className="micro-sm mt-3 text-white/45">Full-stack developer</p>
            </div>
            <span className="numeral text-[2.6rem] leading-none text-white sm:text-[3.4rem]">
              {String(count).padStart(3, '0')}
            </span>
          </div>
        </motion.div>)}
    </AnimatePresence>);
}
