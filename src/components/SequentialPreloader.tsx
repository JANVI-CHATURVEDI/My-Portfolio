'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { INTRO_SEEN_KEY } from '../lib/intro';
import { getLenis } from '../lib/scroll';
import { createZipper, duration } from './zipper';
import { zipperSound } from './zipper-sound';

export default function SequentialPreloader() {
  const [finished, setFinished] = useState(false);
  const startedRef = useRef(false);
  const completedRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  const skip = () => {
    completedRef.current = true;
    setFinished(true);
  };

  useLayoutEffect(() => {
    if (finished) return;

    const root = document.documentElement;
    const dialog = dialogRef.current;
    const canvas = canvasRef.current;
    const replay = new URLSearchParams(location.search).get('intro') === 'zip';
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dismiss = () => {
      const wasActive = root.classList.contains('ct-intro-active');
      root.classList.remove('ct-intro-active');
      setFinished(true);
      if (wasActive) {
        getLenis()?.start();
        window.dispatchEvent(new Event('intro:done'));
        window.dispatchEvent(new Event('puff:arrived'));
      }
    };

    if (window.self !== window.top || motion.matches || !dialog || !canvas || !window.Path2D) {
      dismiss();
      return;
    }

    if (!startedRef.current) {
      try {
        if (!replay && localStorage.getItem(INTRO_SEEN_KEY) === '1') {
          dismiss();
          return;
        }
        if (!replay) localStorage.setItem(INTRO_SEEN_KEY, '1');
        startedRef.current = true;
      } catch {
        dismiss();
        return;
      }
    }

    const context = canvas.getContext('2d');
    if (!context) {
      dismiss();
      return;
    }

    root.classList.add('ct-intro-active');
    if (replay) window.scrollTo({ top: 0, behavior: 'instant' });
    getLenis()?.stop();
    const blocked = Array.from(document.querySelectorAll<HTMLElement>('.ct-shell, .floating-puff'))
      .filter((element) => !element.inert);
    blocked.forEach((element) => { element.inert = true; });
    dialog.focus({ preventScroll: true });

    const hand = getComputedStyle(dialog).fontFamily;
    const display = getComputedStyle(root).getPropertyValue('--font-friendly').trim() || 'sans-serif';
    const draw = createZipper(context, root.dataset.theme === 'dark', hand, display);
    document.fonts?.load('700 36px ' + hand, 'stuck!').catch(() => {});
    let frame = 0;
    let elapsed = 0;
    let sound: ReturnType<typeof zipperSound>;
    const start = performance.now();

    const enableSound = () => {
      try {
        sound ??= zipperSound();
        sound?.play(start).catch(() => {});
      } catch {
        sound = undefined;
      }
    };

    const render = () => {
      try {
        const detail = draw(elapsed, canvas.clientWidth, canvas.clientHeight);
        window.dispatchEvent(new CustomEvent('puff:arriving', { detail }));
      } catch {
        skip();
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      render();
    };

    const tick = (now: number) => {
      elapsed = Math.min(duration, Math.max(0, now - start) / 1000);
      render();
      if (elapsed >= duration) skip();
      else frame = requestAnimationFrame(tick);
    };

    resize();
    dialog.setAttribute('data-ready', '');
    enableSound();
    frame = requestAnimationFrame(tick);
    const watchdog = window.setTimeout(skip, duration * 1000 + 1000);
    window.addEventListener('resize', resize);
    dialog.addEventListener('pointerdown', enableSound);
    dialog.addEventListener('click', enableSound);
    motion.addEventListener('change', skip);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(watchdog);
      window.removeEventListener('resize', resize);
      dialog.removeEventListener('pointerdown', enableSound);
      dialog.removeEventListener('click', enableSound);
      motion.removeEventListener('change', skip);
      sound?.stop();
      dialog.removeAttribute('data-ready');
      blocked.forEach((element) => { element.inert = false; });
      root.classList.remove('ct-intro-active');
      getLenis()?.start();
      if (completedRef.current) {
        document.querySelector<HTMLElement>('[data-intro-focus-target]')?.focus({ preventScroll: true });
        window.dispatchEvent(new CustomEvent('puff:arrived', { detail: { replayGreeting: replay } }));
        window.dispatchEvent(new Event('intro:done'));
      }
    };
  }, [finished]);

  if (finished) return null;

  return (
    <div
      id="ct-intro"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Puff unzips Janvi’s portfolio"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape' || (event.key === 'Enter' && event.target === event.currentTarget)) skip();
        if (event.key === 'Tab') {
          event.preventDefault();
          skipRef.current?.focus({ preventScroll: true });
        }
      }}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
      <button ref={skipRef} type="button" className="ct-intro-skip" onClick={skip}>Skip intro</button>
    </div>
  );
}
