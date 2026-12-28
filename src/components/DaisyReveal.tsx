'use client';

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react';
import { usePathname } from 'next/navigation';
import { getLenis } from '../lib/scroll';

declare global {
  interface Window {
    /** Set once the welcome cover has been used in this document. */
    __ctIntroShown?: boolean;
  }
}

const RINGS = [
  { n: 21, len: 44, w: 11.5, off: 0, z: 0 },
  { n: 21, len: 38, w: 10.5, off: 0.5, z: 28 },
  { n: 13, len: 27, w: 9.5, off: 0.2, z: 56 },
];

const SWIPE_THRESHOLD = 32;

// the daisy's centre: florets placed on the golden angle
const FLORETS = Array.from({ length: 240 }, (_, i) => {
  const q = Math.sqrt((i + 0.5) / 240);
  const a = i * 2.39996;
  return {
    x: (Math.cos(a) * q * 46).toFixed(2),
    y: (Math.sin(a) * q * 46).toFixed(2),
    r: (1.7 + q * 2).toFixed(2),
    g: q < 0.45 ? 'drA' : q < 0.82 ? 'drB' : 'drC',
  };
});

const BEADS: readonly (readonly [string, string, string])[] = [
  ['drA', '#fff6ad', '#b59f18'],
  ['drB', '#ffe483', '#ee9f0a'],
  ['drC', '#ffc861', '#d47605'],
];

/**
 * First-visit welcome cover for the home page.
 *
 * Mounted by CuteShell only on `/`, outside `.ct-shell`, so it is server
 * rendered into the initial HTML of the home page and only runs once per
 * document: navigating back home never replays it.
 */
export default function DaisyReveal({ onDone }: { onDone?: () => void } = {}) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [active] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.__ctIntroShown;
  });
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const completedRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ pointerId: number; x: number; y: number } | null>(null);

  // Lock the page while the cover is up; release as soon as it is gone.
  useEffect(() => {
    if (!active || !isHome || gone) return;
    window.__ctIntroShown = true;

    const html = document.documentElement;
    const lenis = getLenis();
    const previousOverflow = html.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const inerted: HTMLElement[] = [];

    html.classList.add('ct-daisy-active');
    html.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    lenis?.stop();

    for (const selector of ['.ct-shell', '.floating-puff']) {
      const el = document.querySelector<HTMLElement>(selector);
      if (!el || el.hasAttribute('inert')) continue;
      el.setAttribute('inert', '');
      inerted.push(el);
    }
    dialogRef.current?.focus({ preventScroll: true });

    return () => {
      for (const el of inerted) el.removeAttribute('inert');
      html.classList.remove('ct-daisy-active');
      if (previousOverflow) html.style.overflow = previousOverflow;
      else html.style.removeProperty('overflow');
      if (previousBodyOverflow) document.body.style.overflow = previousBodyOverflow;
      else document.body.style.removeProperty('overflow');
      getLenis()?.start();
      if (completedRef.current) {
        document.querySelector<HTMLElement>('[data-daisy-focus-target]')?.focus({ preventScroll: true });
        window.dispatchEvent(new Event('intro:done'));
      }
    };
  }, [active, isHome, gone]);

  // Keyboard can open the cover too.
  useEffect(() => {
    if (!active || !isHome || gone) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Tab') {
        event.preventDefault();
        openButtonRef.current?.focus({ preventScroll: true });
        return;
      }

      if (open) return;
      if (
        event.key === 'Escape' ||
        event.key === 'Enter' ||
        event.key === ' ' ||
        event.key === 'ArrowDown' ||
        event.key === 'PageDown'
      ) {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, isHome, gone, open]);

  // Even without any interaction, the daisy blooms on its own after a few seconds.
  useEffect(() => {
    if (!active || !isHome || gone || open) return;
    const t = window.setTimeout(() => setOpen(true), 4500);
    return () => window.clearTimeout(t);
  }, [active, isHome, gone, open]);

  useEffect(() => {
    if (!open || gone) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(
      () => {
        completedRef.current = true;
        setGone(true);
        onDone?.();
      },
      still ? 60 : 2600
    );
    return () => window.clearTimeout(t);
  }, [open, gone, onDone]);

  if (!active || !isHome || gone) return null;

  const go = () => {
    if (!open) setOpen(true);
  };

  // Petals lift toward the cursor or finger.
  const liftPetals = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const x = e.clientX - w / 2;
    const y = e.clientY - h / 2;
    const at = (Math.atan2(x, -y) * 180) / Math.PI;
    const near = Math.hypot(x, y) < Math.min(w, h) * 0.48;
    el.style.setProperty('--x', `${x / w}`);
    el.style.setProperty('--y', `${y / h}`);
    el.querySelectorAll<HTMLElement>('.dr-petal').forEach((petal) => {
      const a = parseFloat(petal.style.getPropertyValue('--a'));
      const diff = Math.abs(((a - at + 540) % 360) - 180);
      const l = near ? Math.max(0, 1 - diff / 42) ** 2 : 0;
      const svg = petal.firstElementChild as SVGElement | null;
      if (svg) svg.style.transform = `perspective(700px) rotateX(${-34 * l}deg) scale(${1 + 0.12 * l})`;
    });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (open) return;
    if (event.pointerType === 'touch' && event.isPrimary) {
      swipeStart.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    }
    liftPetals(event);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (open) return;
    const start = swipeStart.current;
    if (start?.pointerId === event.pointerId) {
      const horizontal = Math.abs(event.clientX - start.x);
      const vertical = Math.abs(event.clientY - start.y);
      if (vertical >= SWIPE_THRESHOLD && vertical > horizontal) {
        swipeStart.current = null;
        go();
        return;
      }
    }
    liftPetals(event);
  };

  const handlePointerEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (swipeStart.current?.pointerId === event.pointerId) swipeStart.current = null;
  };

  return (
    <div
      ref={dialogRef}
      id="ct-daisy"
      className={open ? 'ct-daisy dr open' : 'ct-daisy dr'}
      onClick={go}
      onWheel={go}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Janvi Chaturvedi’s portfolio"
      tabIndex={-1}
    >
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="drP" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#f2cfd8" />
            <stop offset=".42" stopColor="#fff" />
            <stop offset="1" stopColor="#f6f5f9" />
          </linearGradient>
          {BEADS.map(([id, light, dark]) => (
            <radialGradient key={id} id={id} cx=".35" cy=".3" r=".8">
              <stop offset="0" stopColor={light} />
              <stop offset="1" stopColor={dark} />
            </radialGradient>
          ))}
        </defs>
      </svg>

      <svg className="dr-veil" aria-hidden="true">
        <mask id="drHole">
          <rect width="100%" height="100%" fill="#fff" />
          <svg x="50%" y="50%" overflow="visible">
            <g className="dr-hole">
              <circle r="46" />
              {Array.from({ length: 12 }, (_, i) => (
                <ellipse key={i} cy="-60" rx="17" ry="40" transform={`rotate(${i * 30})`} />
              ))}
            </g>
          </svg>
        </mask>
        <g mask="url(#drHole)">
          <rect width="100%" height="100%" fill="#fcfcfc" />
          <svg x="50%" overflow="visible">
            <path d="M-384 0V4000M384 0V4000" stroke="#d8d8dc" strokeDasharray="4 4" />
          </svg>
        </g>
      </svg>
      <div className="dr-ring" aria-hidden="true" />

      <div className="dr-flower">
        {RINGS.map((r, k) =>
          Array.from({ length: r.n }, (_, i) => (
            <div
              key={`${k}-${i}`}
              className="dr-petal"
              style={
                {
                  width: `${r.w}vmin`,
                  height: `${r.len}vmin`,
                  marginLeft: `${-r.w / 2}vmin`,
                  marginTop: `${-r.len}vmin`,
                  '--a': `${(((i + r.off) * 360) / r.n).toFixed(2)}deg`,
                  '--z': `${r.z}px`,
                  '--d': `${(k * 0.22 + ((i * 0.618) % 1) * 0.45).toFixed(2)}s`,
                } as CSSProperties
              }
            >
              <svg viewBox="0 0 100 400" preserveAspectRatio="none">
                <path
                  d="M50 400C32 340 3 220 6 100C9 32 28 3 42 6Q50 20 58 6C72 3 91 32 94 100C97 220 68 340 50 400Z"
                  fill="url(#drP)"
                  stroke="#e5e1ea"
                />
                <path
                  d="M50 390Q34 230 39 55M50 390Q66 230 61 55"
                  fill="none"
                  stroke="#eae4ee"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          ))
        )}
        <button ref={openButtonRef} type="button" className="dr-heart" aria-label="Open portfolio">
          <svg viewBox="-50 -50 100 100">
            <circle r="48" fill="url(#drB)" />
            {FLORETS.map((f, i) => (
              <circle key={i} cx={f.x} cy={f.y} r={f.r} fill={`url(#${f.g})`} />
            ))}
          </svg>
        </button>
      </div>

      {Array.from({ length: 16 }, (_, i) => (
        <i
          key={i}
          className="dr-drift"
          aria-hidden="true"
          style={{
            left: `${(i * 61.8) % 100}%`,
            width: `${1.6 + (i % 4) * 0.7}vmin`,
            animationDuration: `${13 + (i % 5) * 3}s`,
            animationDelay: `${-i * 2.3}s`,
            filter: i % 4 === 3 ? 'blur(3px)' : 'none',
          }}
        />
      ))}
    </div>
  );
}
