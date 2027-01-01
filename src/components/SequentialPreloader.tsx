'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { INTRO_SEEN_KEY } from '../lib/intro';
import { getLenis } from '../lib/scroll';
import { createPuffDrive } from './puff-drive';

export default function SequentialPreloader() {
  const [finished, setFinished] = useState(false);
  const startedRef = useRef(false);
  const completedRef = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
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
    const hint = hintRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const embedded = window.self !== window.top && new URLSearchParams(location.search).has('puff-drive');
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

    if (motion.matches || embedded || !dialog || !canvas || !hint || !window.Path2D) {
      dismiss();
      return;
    }

    if (!startedRef.current) {
      try {
        if (localStorage.getItem(INTRO_SEEN_KEY) === '1') {
          dismiss();
          return;
        }
        localStorage.setItem(INTRO_SEEN_KEY, '1');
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
    getLenis()?.stop();
    const blocked = Array.from(document.querySelectorAll<HTMLElement>('.ct-shell, .floating-puff'))
      .filter((element) => !element.inert);
    blocked.forEach((element) => { element.inert = true; });
    dialog.focus({ preventScroll: true });

    const palette = getComputedStyle(document.body);
    const font = getComputedStyle(dialog).fontFamily;
    const sound = new Audio('/puff-drive.mp3');
    const drive = createPuffDrive(context, sound, palette.backgroundColor, palette.color, font);
    document.fonts?.load('700 44px ' + font, 'oops!').catch(() => {});
    let frame = 0;
    let elapsed = 0;
    let disposed = false;
    const start = performance.now();

    const enableSound = async () => {
      if (disposed || !sound.paused || elapsed >= drive.duration) return;
      try {
        await drive.startSound(elapsed);
        if (!disposed) hint.hidden = true;
      } catch (error) {
        if (!disposed && elapsed < drive.reverseTime && error instanceof DOMException && error.name === 'NotAllowedError') {
          hint.hidden = false;
        }
      }
    };

    const render = () => {
      try {
        const arrival = drive.draw(elapsed);
        if (arrival.progress > 0) {
          window.dispatchEvent(new CustomEvent('puff:arriving', { detail: arrival }));
        }
      } catch {
        skip();
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      render();
    };

    const tick = (now: number) => {
      elapsed = Math.min(drive.duration, Math.max(0, now - start) / 1000);
      if (elapsed >= drive.reverseTime && !hint.hidden) hint.hidden = true;
      render();
      if (elapsed >= drive.duration) skip();
      else frame = requestAnimationFrame(tick);
    };

    resize();
    dialog.setAttribute('data-ready', '');
    enableSound();
    frame = requestAnimationFrame(tick);
    const watchdog = window.setTimeout(skip, drive.duration * 1000 + 1000);
    window.addEventListener('resize', resize);
    dialog.addEventListener('pointerdown', enableSound);
    dialog.addEventListener('click', enableSound);
    motion.addEventListener('change', skip);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(watchdog);
      window.removeEventListener('resize', resize);
      dialog.removeEventListener('pointerdown', enableSound);
      dialog.removeEventListener('click', enableSound);
      motion.removeEventListener('change', skip);
      drive.stopSound();
      dialog.removeAttribute('data-ready');
      blocked.forEach((element) => { element.inert = false; });
      root.classList.remove('ct-intro-active');
      getLenis()?.start();
      if (completedRef.current) {
        document.querySelector<HTMLElement>('[data-intro-focus-target]')?.focus({ preventScroll: true });
        window.dispatchEvent(new Event('puff:arrived'));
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
      aria-label="Puff drives into Janvi’s portfolio"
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
      <div ref={hintRef} className="ct-intro-sound" role="status" hidden>Tap anywhere for sound</div>
      <button ref={skipRef} type="button" className="ct-intro-skip" onClick={skip}>Skip intro</button>
    </div>
  );
}
