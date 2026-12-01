'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { skillMeta, stackLayers } from '../data/content';
import { EASE } from '../lib/motion';

const ADVANCE_MS = 2600;
const LAYER_ACCENTS = ['var(--c1)', 'var(--c2)', 'var(--c1)', 'var(--c2)'];

export default function SkillsBox({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const reduced = useReducedMotion();
  const isReduced = mounted && !!reduced;

  const listRef = useRef<HTMLOListElement>(null);
  const dotRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const nowRef = useRef(0);

  useEffect(() => setMounted(true), []);

  const place = useCallback((i: number) => {
    const list = listRef.current;
    const row = rowRefs.current[i];
    const dot = dotRef.current;
    if (!list || !row || !dot) return;
    dot.style.translate = `0 ${row.offsetTop + row.offsetHeight / 2 - 5}px`;
    list.style.setProperty('--now', LAYER_ACCENTS[i % LAYER_ACCENTS.length]);
  }, []);

  const show = useCallback(
    (i: number) => {
      nowRef.current = i;
      setActive(i);
      place(i);
    },
    [place]
  );

  const pick = useCallback(
    (i: number) => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      show(i);
    },
    [show]
  );

  useLayoutEffect(() => {
    place(active);
  }, [active, place]);

  useEffect(() => {
    const reflow = () => place(nowRef.current);
    window.addEventListener('resize', reflow);
    if (document.fonts?.ready) document.fonts.ready.then(reflow);
    return () => {
      window.removeEventListener('resize', reflow);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [place]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([en], watch) => {
        if (!en.isIntersecting) return;
        watch.disconnect();
        timerRef.current = setInterval(
          () => show((nowRef.current + 1) % stackLayers.length),
          ADVANCE_MS
        );
      },
      { threshold: 0.2 }
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, [show]);

  return (
    <section
      id="skills"
      data-chapter
      className={`relative flex flex-col overflow-x-clip border-t border-ink/10 ${compact ? 'py-4 sm:py-5' : 'py-6 sm:py-8'}${compact ? ' about-skills-compact' : ''}`}
    >
      <div className="shell">
        <div className="ly" id="stack">
          <h2>
            Schema to <span>pixels</span>
          </h2>
          <p>One request, and the tools I rely on at every layer.</p>

          <ol ref={listRef}>
            {stackLayers.map((layer, i) => {
              const accent = LAYER_ACCENTS[i % LAYER_ACCENTS.length];
              return (
                <motion.li
                  key={layer.title}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  initial={isReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={isReduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: isReduced ? 0 : 0.55,
                    delay: isReduced ? 0 : i * 0.06,
                    ease: EASE,
                  }}
                  className={i === active ? 'on' : ''}
                  style={{ '--a': accent } as CSSProperties}
                >
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => pick(i)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') pick(i);
                    }}
                  >
                    {layer.title}
                    <small>{layer.note}</small>
                  </button>
                  <p>
                    {layer.skills.map((name, k) => (
                      <span key={name} style={{ '--i': k } as CSSProperties}>
                        {name}
                      </span>
                    ))}
                  </p>
                </motion.li>
              );
            })}
            <i className="ly-dot" aria-hidden="true" ref={dotRef} />
          </ol>
        </div>

        <div className="marquee mt-6 border-y border-ink/10 py-3">
          <div className="marquee-track">
            {[0, 1].map((copyIndex) => (
              <span
                key={copyIndex}
                aria-hidden={copyIndex === 1}
                className="flex items-center"
              >
                {Object.keys(skillMeta).map((name) => (
                  <span key={name} className="flex items-center">
                    <span className="micro px-4 text-ink/45">{name}</span>
                    <span className="h-1 w-1 rounded-full bg-ink/20" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
