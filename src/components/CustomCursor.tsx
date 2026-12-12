'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Flower } from './cute/Flower';

type Mode = 'default' | 'link' | 'view';

/** A soft dot + flower ring. Desktop only, and skipped for reduced motion. */
export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>('default');
  const [pressed, setPressed] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.4 });

  useEffect(() => {
    // The quick-note dialog opens in the browser's top layer (native modal),
    // where no z-index can reach. The dialog broadcasts open/close so the
    // cursor can move inside it and stay visible.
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

    const move = (event: PointerEvent) => {
      if (Number.isFinite(event.clientX)) x.set(event.clientX);
      if (Number.isFinite(event.clientY)) y.set(event.clientY);
      const target = event.target as HTMLElement | null;
      const marker = target?.closest?.('[data-cursor]') as HTMLElement | null;
      const next: Mode = marker
        ? marker.dataset.cursor === 'view'
          ? 'view'
          : 'link'
        : target?.closest?.('a, button, [role="button"], input, textarea, select, label')
          ? 'link'
          : 'default';
      setMode((current) => (current === next ? current : next));
    };

    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.documentElement.classList.remove('custom-cursor');
    };
  }, [reduced, x, y]);

  if (!enabled || !portalTarget) return null;

  const big = mode === 'view';

  return createPortal(
    <div className="ct-cursor-root" aria-hidden="true">
      <motion.span
        className="ct-cursor-dot"
        style={{ x, y, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: pressed ? 0.6 : 1, opacity: big ? 0 : 1 }}
        transition={{ duration: 0.18 }}
      />
      <motion.span
        className="ct-cursor-ring"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: big ? 58 : mode === 'link' ? 42 : 28,
          height: big ? 58 : mode === 'link' ? 42 : 28,
          scale: pressed ? 0.88 : 1,
          rotate: mode === 'link' ? -4 : 0,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 26, mass: 0.5 }}
      >
        <motion.span
          className="ct-cursor-flower"
          animate={{ opacity: mode === 'default' ? 0 : 1, scale: mode === 'default' ? 0.5 : 1 }}
          transition={{ duration: 0.18 }}
        >
          <Flower
            variant="sakura"
            size={big ? 19 : 15}
            rotate={-8}
          />
        </motion.span>
        {big ? <span className="ct-cursor-label">peek</span> : null}
      </motion.span>
    </div>,
    portalTarget
  );
}
