'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';

type Props = {
  children: ReactNode;
};

/**
 * The bronze medal card is the trigger for a viewport-sized reveal: the real
 * medal photograph hangs from a ribbon that starts at the very top of the
 * portfolio and drops down when the card is hovered (desktop) or tapped
 * (touch). The overlay lives in a portal so fixed positioning is never trapped
 * by a transformed ancestor, and it never captures pointer events.
 */
export default function BronzeMedalReveal({ children }: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerType = useRef('');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!cardRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const card = cardRef.current;
    const observer = card
      ? new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) setOpen(false);
          },
          { threshold: 0 }
        )
      : null;
    if (card && observer) observer.observe(card);

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown, true);

    return () => {
      observer?.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [open]);

  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);

  return (
    <>
      <div
        ref={cardRef}
        className="ct-cert-card ct-cert-card--static ct-cert-card--bronze"
        data-kind="bronze"
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label="Bronze Medal, Inter-Branch Kho-Kho. Show the medal."
        onPointerOver={(event) => {
          const related = event.relatedTarget;
          const leavingToChild =
            related instanceof Node && event.currentTarget.contains(related);
          if (event.pointerType === 'mouse' && !leavingToChild) show();
        }}
        onPointerOut={(event) => {
          const related = event.relatedTarget;
          const enteringChild =
            related instanceof Node && event.currentTarget.contains(related);
          if (event.pointerType === 'mouse' && !enteringChild) hide();
        }}
        onPointerDown={(event) => {
          pointerType.current = event.pointerType;
        }}
        onClick={() => {
          if (pointerType.current !== 'mouse') {
            setOpen((value) => !value);
          }
        }}
        onBlur={hide}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            setOpen((value) => !value);
          }
        }}
      >
        {children}
      </div>

      {mounted
        ? createPortal(
            <div
              className="ct-medal-layer"
              data-open={open ? 'true' : 'false'}
              aria-hidden="true"
            >
              <motion.div
                className="ct-medal-lift"
                initial={false}
                animate={
                  open
                    ? { y: '0%', rotate: 0 }
                    : { y: '-110%', rotate: -1.4 }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : open
                      ? {
                          type: 'tween',
                          duration: 0.95,
                          ease: [0.16, 1, 0.3, 1],
                        }
                      : { duration: 0.72, ease: [0.55, 0, 0.85, 0.45] }
                }
              >
                <div className="ct-medal-swing">
                  <div className="ct-medal-assembly">
                    <span className="ct-medal-ribbon" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="ct-medal-img"
                      src="/medals/bronze-medal.webp"
                      alt=""
                      width={840}
                      height={895}
                      draggable={false}
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
              </motion.div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
