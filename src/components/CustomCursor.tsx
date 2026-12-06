'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { useTheme } from './ThemeProvider';

type Mode = 'default' | 'link' | 'view' | 'drag';

const LABELS: Record<Mode, string> = {
  default: '',
  link: '',
  view: 'View',
  drag: 'Drag',
};

export default function CustomCursor() {
  const reduced = useReducedMotion();
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>('default');
  const [localDark, setLocalDark] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    const returnToPage = () => setPortalTarget(document.body);
    const moveIntoDialog = (event: Event) => {
      const dialog = (event as CustomEvent<HTMLElement>).detail;
      setPortalTarget(dialog ?? document.body);
    };
    setPortalTarget(document.body);
    window.addEventListener('quick-note-dialog-open', moveIntoDialog);
    window.addEventListener('quick-note-dialog-close', returnToPage);
    return () => {
      window.removeEventListener('quick-note-dialog-open', moveIntoDialog);
      window.removeEventListener('quick-note-dialog-close', returnToPage);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor');
    let current: Mode = 'default';
    let currentDark = false;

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
      if (dark !== currentDark) {
        currentDark = dark;
        setLocalDark(dark);
      }
    };

    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.classList.remove('custom-cursor');
    };
  }, [reduced, x, y]);

  if (!enabled) return null;

  const onDark = theme === 'dark' || localDark;
  const big = mode === 'view' || mode === 'drag';

  const cursor = (
    <div aria-hidden className="custom-cursor-root pointer-events-none fixed inset-0 z-[190]">
      <motion.span
        style={{ x, y, translateX: '-50%', translateY: '-50%', willChange: 'transform' }}
        animate={{ opacity: big ? 0 : 1, scale: big ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className={`absolute left-0 top-0 block h-[5px] w-[5px] rounded-full ${
          onDark ? 'bg-[#ece6da]' : 'bg-[#17141c]'
        }`}
      />
      <motion.span
        style={{ x, y, translateX: '-50%', translateY: '-50%', willChange: 'transform' }}
        animate={{
          width: big ? 84 : mode === 'link' ? 46 : 32,
          height: big ? 84 : mode === 'link' ? 46 : 32,
          backgroundColor:
            mode === 'link' && !big
              ? onDark
                ? 'rgba(236, 230, 218, 0.09)'
                : 'rgba(23, 20, 28, 0.06)'
              : 'rgba(255, 255, 255, 0)',
          borderColor: big
            ? onDark
              ? 'rgba(236, 230, 218, 0.9)'
              : 'rgba(23, 20, 28, 0.9)'
            : onDark
              ? 'rgba(236, 230, 218, 0.42)'
              : 'rgba(23, 20, 28, 0.35)',
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border"
      >
        <motion.span
          animate={{ opacity: big ? 1 : 0 }}
          transition={{ duration: 0.18 }}
          className={`micro-sm whitespace-nowrap ${onDark ? 'text-[#ece6da]' : 'text-[#17141c]'}`}
        >
          {LABELS[mode]}
        </motion.span>
      </motion.span>
    </div>
  );

  return portalTarget ? createPortal(cursor, portalTarget) : null;
}
