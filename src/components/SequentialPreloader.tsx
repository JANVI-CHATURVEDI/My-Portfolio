'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getLenis } from '../lib/scroll';
import { Flower } from './cute/Flower';

const TOTAL_INTRO_DURATION = 3000;
const EXIT_DURATION = 680;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

let introPlayed = false;

export default function SequentialPreloader() {
  const [finished, setFinished] = useState(() => introPlayed);
  const [exiting, setExiting] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);
  const puffRef = useRef<HTMLButtonElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);
  const revealedRef = useRef(false);

  useLayoutEffect(() => {
    if (finished) return;

    const root = document.documentElement;
    if (window.matchMedia(REDUCED_MOTION).matches) {
      introPlayed = true;
      root.classList.remove('ct-intro-active');
      setFinished(true);
      window.dispatchEvent(new Event('intro:done'));
      return;
    }

    root.classList.add('ct-intro-active');
    getLenis()?.stop();

    const blockedElements = Array.from(document.querySelectorAll<HTMLElement>('.ct-shell, .floating-puff'))
      .filter((element) => !element.inert);
    blockedElements.forEach((element) => { element.inert = true; });
    dialogRef.current?.focus({ preventScroll: true });

    return () => {
      blockedElements.forEach((element) => { element.inert = false; });
      root.classList.remove('ct-intro-active');
      getLenis()?.start();

      if (revealedRef.current) {
        document.querySelector<HTMLElement>('[data-intro-focus-target]')?.focus({ preventScroll: true });
        window.dispatchEvent(new Event('intro:done'));
      }
    };
  }, [finished]);

  useEffect(() => {
    if (finished) return;

    const timer = window.setTimeout(() => {
      if (!exiting) {
        setExiting(true);
        return;
      }

      revealedRef.current = true;
      introPlayed = true;
      setFinished(true);
    }, exiting ? EXIT_DURATION : TOTAL_INTRO_DURATION - EXIT_DURATION);

    return () => window.clearTimeout(timer);
  }, [exiting, finished]);

  useEffect(() => {
    if (!exiting || finished) return;
    const mark = markRef.current;
    const logo = document.querySelector<HTMLElement>('.ct-header .ct-logo');
    if (!mark || !logo) return;

    const from = mark.getBoundingClientRect();
    const to = logo.getBoundingClientRect();
    const x = to.left + to.width / 2 - from.left - from.width / 2;
    const y = to.top + to.height / 2 - from.top - from.height / 2;
    const flight = mark.animate([
      { transform: 'none' },
      { transform: `translate(${x}px, ${y}px) scale(${to.width / from.width})` },
    ], { duration: EXIT_DURATION, easing: 'cubic-bezier(.65,0,.18,1)', fill: 'forwards' });
    return () => flight.cancel();
  }, [exiting, finished]);

  if (finished) return null;

  const skip = () => setExiting(true);

  return (
    <div
      ref={dialogRef}
      id="ct-intro"
      data-stage={exiting ? "exit" : "enter"}
      role="dialog"
      aria-modal="true"
      aria-label="Janvi Chaturvedi’s portfolio"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape' || (event.key === 'Enter' && event.target === event.currentTarget)) skip();
        if (event.key === 'Tab') {
          event.preventDefault();
          const next = document.activeElement === puffRef.current ? skipButtonRef.current : puffRef.current;
          next?.focus({ preventScroll: true });
        }
      }}
    >
      <button
        ref={skipButtonRef}
        type="button"
        className="ct-intro-skip"
        aria-label="Skip intro"
        onClick={skip}
      >
        <span className="intro-scene" aria-hidden="true">
          <svg className="intro-trail" viewBox="0 0 600 360" fill="none">
            <path d="M18 252C97 275 119 156 66 192S122 306 191 291S403 259 464 206C496 179 510 191 523 174C568 110 481 96 505 145Q528 183 589 89" />
          </svg>
          <span className="intro-float intro-pink"><Flower variant="sakura" rotate={18} /></span>
          <span className="intro-float intro-violet"><Flower variant="lavender" /></span>
          <span className="intro-float intro-gold"><Flower variant="sunflower" /></span>
          <span ref={markRef} className="intro-mark">
            {Array.from('janvi.').map((letter, index) => (
              <span key={letter} className="intro-letter" style={{ animationDelay: `${index * 160}ms` }}>
                <span>{letter}</span>
              </span>
            ))}
            <span className="intro-bloom"><Flower variant="daisy" rotate={12} /></span>
          </span>
        </span>
      </button>
      <button
        ref={puffRef}
        type="button"
        className="intro-puff"
        aria-label="Play with Puff"
        disabled={exiting}
      />
    </div>
  );
}
