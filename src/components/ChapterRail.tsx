'use client';
import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { scrollToId } from '../utils/scroll';

export interface ChapterItem {
  id: string;
  label: string;
  num: string;
}

const DEFAULT_CHAPTERS: ChapterItem[] = [
  { id: 'home', label: 'Index', num: '01' },
  { id: 'projects', label: 'Work', num: '02' },
  { id: 'skills', label: 'Stack', num: '03' },
];

export default function ChapterRail({ items = DEFAULT_CHAPTERS }: { items?: ChapterItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? 'home');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    setActive(items[0]?.id ?? 'home');
  }, [items]);

  useEffect(() => {
    const sections = items
      .map((c) => ({ id: c.id, el: document.getElementById(c.id) }))
      .filter((item): item is { id: string; el: HTMLElement } => Boolean(item.el));

    if (sections.length === 0) return;

    let ticking = false;
    const run = () => {
      ticking = false;
      if (window.scrollY < 80) {
        setActive((prev) => (prev === sections[0].id ? prev : sections[0].id));
        return;
      }
      const trigger = window.innerHeight * 0.45;
      let current = sections[0].id;
      for (const { id, el } of sections) {
        if (el.getBoundingClientRect().top <= trigger) {
          current = id;
        }
      }
      setActive((prev) => (prev === current ? prev : current));
    };

    const update = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(run);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [items]);

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-1 lg:flex"
    >
      <div className="mb-3 flex h-16 w-px justify-end bg-ink/10">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="h-full w-px origin-top bg-ink"
        />
      </div>

      {items.map((chapter) => {
        const isActive = active === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollToId(chapter.id, 0)}
            aria-current={isActive ? 'true' : undefined}
            className="group flex h-8 items-center justify-end gap-2.5"
          >
            <span
              className={`micro-sm transition-all duration-500 ${
                isActive
                  ? 'translate-x-0 text-ink opacity-100'
                  : 'translate-x-2 text-ink/35 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {chapter.label}
            </span>
            <span
              className={`h-px transition-all duration-500 ${
                isActive
                  ? 'w-8 bg-ink'
                  : 'w-3.5 bg-ink/25 group-hover:w-6 group-hover:bg-ink/60'
              }`}
            />
            <span
              className={`micro-sm w-4 text-right transition-colors duration-500 ${
                isActive ? 'text-ink' : 'text-ink/35'
              }`}
            >
              {chapter.num}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
