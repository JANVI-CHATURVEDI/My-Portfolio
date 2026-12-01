'use client';

import { useEffect, useRef } from 'react';
import { AVATAR_B64 } from '../../lib/forest-avatar';
import { useTheme } from '../ThemeProvider';

const SRC_WIDTH = 72;
const DISPLAY_SIZE = 220;
const GRID_DOTS = 34;

/** Real portrait image used in the light/white theme (no pixel/halftone). */
const REAL_IMAGE_SRC = '/images/hero-portrait.jpg';

/**
 * 220px hero avatar, framed by a 1px muted rose outer ring (10px gap) and a
 * 12px solid accent dot at the 4-5 o'clock position.
 *
 * - Dark theme: original grayscale halftone avatar reusing AVATAR_B64.
 * - White/light theme: REAL image (not pixelated / not converted to dots).
 */
export default function HalftoneAvatar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme, mounted } = useTheme();

  // SSR + first hydration render as dark; light switches after mount.
  const isDark = !mounted || theme === 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const raw = Uint8Array.from(atob(AVATAR_B64), (c) => c.charCodeAt(0));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = DISPLAY_SIZE * dpr;
    canvas.height = DISPLAY_SIZE * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, DISPLAY_SIZE, DISPLAY_SIZE);

    const dark =
      document.documentElement.dataset.theme === 'dark' || theme === 'dark';
    ctx.fillStyle = dark ? '#f2f2f2' : '#0a0a0a';

    const cell = DISPLAY_SIZE / GRID_DOTS;
    for (let y = 0; y < GRID_DOTS; y++) {
      for (let x = 0; x < GRID_DOTS; x++) {
        const sx = Math.floor((x + 0.5) * (SRC_WIDTH / GRID_DOTS));
        const sy = Math.floor((y + 0.5) * (SRC_WIDTH / GRID_DOTS));
        const v = raw[sy * SRC_WIDTH + sx] / 255;
        const norm = dark ? v : 1 - v;
        const a = Math.pow(norm, 1.8);
        const r = cell * 0.62 * (0.08 + 0.92 * a);
        if (r < 0.35) continue;
        ctx.beginPath();
        ctx.arc((x + 0.5) * cell, (y + 0.5) * cell, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }, [theme, mounted, isDark]);

  return (
    <div
      className="v2-avatar-frame"
      role="img"
      aria-label={isDark ? 'Halftone portrait of Janvi' : 'Portrait of Janvi'}
    >
      <div className="v2-avatar-ring" aria-hidden="true">
        <span className="v2-avatar-dot" />
      </div>
      <div className="v2-avatar-circle">
        {isDark ? (
          <canvas
            ref={canvasRef}
            width={DISPLAY_SIZE}
            height={DISPLAY_SIZE}
            className="v2-avatar-canvas"
          />
        ) : (
          /* Real image in white/light theme — not converted to pixels. */
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={REAL_IMAGE_SRC}
            alt="Janvi"
            width={DISPLAY_SIZE}
            height={DISPLAY_SIZE}
            className="v2-avatar-img"
            draggable={false}
            style={{
              width: DISPLAY_SIZE,
              height: DISPLAY_SIZE,
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              borderRadius: 'inherit',
            }}
          />
        )}
      </div>
    </div>
  );
}
