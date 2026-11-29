'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { scrollToId } from '../utils/scroll';
export const chapters = [
    { id: 'home', label: 'Index', num: '01' },
    { id: 'about', label: 'Profile', num: '02' },
    { id: 'work', label: 'Work', num: '03' },
    { id: 'skills', label: 'Stack', num: '04' },
    { id: 'experience', label: 'Record', num: '05' },
    { id: 'offclock', label: 'Off clock', num: '06' },
    { id: 'contact', label: 'Contact', num: '07' },
];
export default function ChapterRail() {
    const [active, setActive] = useState('home');
    const [menuOpen, setMenuOpen] = useState(false);
    const mobileRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll();
    useEffect(() => {
        if (!menuOpen)
            return;
        const closeOnOutside = (event: PointerEvent) => {
            if (!mobileRef.current?.contains(event.target as Node))
                setMenuOpen(false);
        };
        document.addEventListener('pointerdown', closeOnOutside);
        return () => document.removeEventListener('pointerdown', closeOnOutside);
    }, [menuOpen]);
    useEffect(() => {
        const sections = chapters
            .map((c) => ({ id: c.id, el: document.getElementById(c.id) }))
            .filter((item): item is {
            id: string;
            el: HTMLElement;
        } => Boolean(item.el));
        const update = () => {
            if (window.scrollY < 80) {
                setActive('home');
                return;
            }
            const trigger = window.innerHeight * 0.45;
            let current = sections[0]?.id ?? 'home';
            for (const { id, el } of sections) {
                if (el.getBoundingClientRect().top <= trigger) {
                    current = id;
                }
            }
            setActive(current);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);
    const activeIndex = Math.max(chapters.findIndex((c) => c.id === active), 0);
    const onDark = active === 'contact';
    return (<>

      <nav aria-label="Page sections" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-1 lg:flex">
        <div className={`mb-3 flex h-16 w-px justify-end ${onDark ? 'bg-paper/20' : 'bg-ink/10'}`}>
          <motion.div style={{ scaleY: scrollYProgress }} className={`h-full w-px origin-top ${onDark ? 'bg-paper' : 'bg-ink'}`}/>
        </div>

        {chapters.map((chapter) => {
            const isActive = active === chapter.id;
            return (<button key={chapter.id} type="button" onClick={() => scrollToId(chapter.id, 0)} aria-current={isActive ? 'true' : undefined} className="group flex h-8 items-center justify-end gap-2.5">
              <span className={`micro-sm transition-all duration-500 ${isActive
                    ? `translate-x-0 ${onDark ? 'text-paper' : 'text-ink'} opacity-100`
                    : `translate-x-2 ${onDark ? 'text-paper/40' : 'text-ink/35'} opacity-0 group-hover:translate-x-0 group-hover:opacity-100`}`}>
                {chapter.label}
              </span>
              <span className={`h-px transition-all duration-500 ${isActive ? `w-8 ${onDark ? 'bg-paper' : 'bg-ink'}` : `w-3.5 ${onDark ? 'bg-paper/25' : 'bg-ink/25'} group-hover:w-6 group-hover:${onDark ? 'bg-paper/60' : 'bg-ink/60'}`}`}/>
              <span className={`micro-sm w-4 text-right transition-colors duration-500 ${isActive ? (onDark ? 'text-paper' : 'text-ink') : (onDark ? 'text-paper/35' : 'text-ink/35')}`}>
                {chapter.num}
              </span>
            </button>);
        })}
      </nav>

      {active !== 'contact' && (<div ref={mobileRef} className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 lg:hidden">
          {menuOpen && (<nav aria-label="Page sections" className="chapter-menu glass-strong w-40 rounded-2xl p-2">
              {chapters.map((chapter) => (<button key={chapter.id} type="button" onClick={() => {
                        setMenuOpen(false);
                        scrollToId(chapter.id, 0);
                    }} className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left transition-colors ${active === chapter.id
                        ? 'bg-ink/10 text-ink'
                        : 'text-ink/50 hover:bg-ink/5'}`}>
                  <span className="micro-sm">{chapter.label}</span>
                  <span className="micro-sm">{chapter.num}</span>
                </button>))}
            </nav>)}

          <button type="button" aria-label="Open chapter menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="chapter-pill glass-strong flex items-center gap-3 rounded-full px-3.5 py-2">
            <span className="micro-sm text-ink/45">{chapters[activeIndex].label}</span>
            <span className="h-3 w-px bg-ink/15"/>
            <span className="micro-sm">
              {chapters[activeIndex].num}
              <span className="text-ink/35"> / 07</span>
            </span>
            <span className="relative block h-px w-10 bg-ink/15">
              <motion.span style={{ scaleX: scrollYProgress }} className="absolute inset-0 block origin-left bg-ink"/>
            </span>
          </button>
        </div>)}
    </>);
}
