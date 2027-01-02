'use client';

import { useEffect, useRef, useState } from 'react';
import { InkMark } from './InkMark';

const puffLine = 'Puff’s Emergency Contact';
const lines = [
  'Full-Stack Developer',
  'Fluent in Python & Sarcasm',
  'Making the Internet a Little Nicer',
  'Bugs Find Me Interesting',
  puffLine,
  'Easily Distracted by Good Design',
];

export default function HeroRole() {
  const role = useRef<HTMLButtonElement>(null);
  const [turn, setTurn] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const current = turn % lines.length;
  const previous = (turn - 1) % lines.length;

  useEffect(() => {
    const element = role.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const sync = () => {
      setReduced(motion.matches);
      if (motion.matches) setTurn(0);
      setVisible(inView && !document.hidden && !document.documentElement.classList.contains('ct-intro-active'));
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .6;
      sync();
    }, { threshold: .6 });

    sync();
    observer.observe(element);
    motion.addEventListener('change', sync);
    window.addEventListener('intro:done', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      window.removeEventListener('intro:done', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    if (!visible || reduced || paused || hovered) return;
    const timer = window.setInterval(() => setTurn((value) => value + 1), 3400);
    return () => window.clearInterval(timer);
  }, [visible, reduced, paused, hovered]);

  useEffect(() => {
    if (lines[current] === puffLine) window.dispatchEvent(new Event('puff:emergency-contact'));
  }, [current]);

  return (
    <button
      type="button"
      ref={role}
      className="ct-role"
      disabled={reduced}
      aria-label={reduced ? lines[0] : lines[current] + (paused ? '. Resume rotation' : '. Pause rotation')}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onClick={() => setPaused((value) => !value)}
    >
      {lines.map((line, index) => (
        <span
          key={line}
          aria-hidden="true"
          className="ct-role-line"
          data-state={index === current ? (turn ? 'enter' : 'initial') : index === previous ? 'exit' : undefined}
        >
          {line}
          {index === current && turn > 0 && <InkMark className="ct-role-spark" variant="twin" size={13} />}
        </span>
      ))}
    </button>
  );
}
