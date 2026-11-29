'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FileText, Github, Linkedin, Twitter } from 'lucide-react';
import { scrollToId } from '../utils/scroll';
import { socials } from '../data/content';
import { EASE } from '../lib/motion';
const heroLinks = [
    { label: 'GitHub', match: 'GitHub', Icon: Github },
    { label: 'LinkedIn', match: 'LinkedIn', Icon: Linkedin },
    { label: 'Résumé', match: 'Resume', Icon: FileText },
    { label: 'X', match: 'X / Twitter', Icon: Twitter },
].map((link) => ({
    ...link,
    href: socials.find((social) => social.label === link.match)?.url ?? '#',
}));
export default function Hero() {
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    const d = (v: number) => (isReduced ? 0 : v);
    const heroRef = useRef<HTMLElement>(null);
    const gifRef = useRef<HTMLImageElement>(null);
    useEffect(() => {
        const el = heroRef.current;
        const gif = gifRef.current;
        if (!el || !gif)
            return;
        if (isReduced)
            return;
        const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        if (!finePointer)
            return;
        const apply = (x: number, y: number, active: boolean) => {
            if (!gif)
                return;
            if (active) {
                gif.style.opacity = '1';
                const mask = `radial-gradient(circle 360px at ${x}% ${y}%, black 0%, black 62%, transparent 100%)`;
                gif.style.maskImage = mask;
                gif.style.webkitMaskImage = mask;
            }
            else {
                gif.style.opacity = '0';
            }
        };
        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse')
                return;
            const r = el.getBoundingClientRect();
            const x = ((e.clientX - r.left) / r.width) * 100;
            const y = ((e.clientY - r.top) / r.height) * 100;
            apply(x, y, true);
        };
        const onLeave = () => {
            apply(50, 50, false);
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        return () => {
            el.removeEventListener('pointermove', onMove);
            el.removeEventListener('pointerleave', onLeave);
        };
    }, [isReduced]);
    return (<section ref={heroRef} id="home" className="relative flex min-h-[100svh] flex-col overflow-hidden pb-[calc(env(safe-area-inset-bottom)+24px)] pt-4 md:pb-6 md:pt-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img src="/images/foggy-trees.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-center" style={{ filter: 'grayscale(1) brightness(0.78) contrast(1.1)' }}/>
        <img ref={gifRef} src="/images/hero.gif" alt="" className="absolute inset-0 h-full w-full object-cover object-center" style={{
            opacity: 0,
            filter: 'saturate(1.35) contrast(1.15)',
            maskImage: 'none',
            WebkitMaskImage: 'none',
            willChange: 'mask-image, opacity',
        }}/>
        <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 72% 58% at 50% 48%, rgba(241, 239, 233, 0.5) 0%, rgba(241, 239, 233, 0.3) 55%, rgba(241, 239, 233, 0.15) 100%)',
        }}/>
        <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom, rgba(241, 239, 233, 0.15) 0%, rgba(241, 239, 233, 0) 30%, rgba(241, 239, 233, 0.45) 80%, var(--paper) 100%)',
        }}/>
      </div>

      <div className="shell relative z-10 flex flex-1 flex-col">

        <div className="relative mt-8 flex flex-1 flex-col items-center justify-center text-center">
          <div className="flex w-full max-w-5xl flex-col items-center">

            <h1 className="display-hero handwritten relative z-10 select-none overflow-hidden pb-[0.18em] pt-[0.12em]" style={{
            fontSize: 'clamp(2.75rem, 8vw, 6.25rem)',
            letterSpacing: '-0.015em',
            fontWeight: 700,
        }}>
              <motion.span initial={{ y: '112%' }} animate={{ y: '0%' }} transition={{ duration: d(1.15), ease: EASE, delay: d(0.15) }} className="block whitespace-nowrap">
                Janvi Chaturvedi
              </motion.span>
            </h1>

            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: d(0.9), ease: EASE, delay: d(0.46) }} className="mt-6 flex flex-col items-center gap-2.5">
              <span aria-hidden className="mb-1 h-px w-10 bg-ink/25"/>
              <p className="font-mono font-medium uppercase leading-relaxed tracking-[0.22em] text-ink/60" style={{ fontSize: '15px' }}>
                SCHEMAS TO PIXELS · DEPENDABLE SYSTEMS · QUIET INTERFACES
              </p>
              <p className="max-w-[64ch] text-[15.5px] leading-[1.68] tracking-[-0.01em] text-ink/70">
                I design and build software that people rely on, starting with the
                database schema and API and finishing with the last pixel on screen.
                I like work that&apos;s simple to use and dependable underneath.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: d(0.9), ease: EASE, delay: d(0.78) }} className="mt-7 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <Link href="/projects" data-hv="work" className="btn btn-ink w-full sm:w-auto">
                <span>See the work</span>
                <ArrowUpRight size={14} className="btn-arrow"/>
              </Link>
              <a href="mailto:janvichaturvedi82@gmail.com" data-hv="email" className="btn btn-ghost w-full sm:w-auto">
                <span>Email Janvi</span>
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: d(0.8), ease: EASE, delay: d(1) }} className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              {heroLinks.map(({ label, href, Icon }, i) => (<span key={label} className="flex items-center gap-4">
                  {i > 0 && <span aria-hidden className="h-3 w-px bg-ink/15"/>}
                  <a href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/55 transition-[color,transform] duration-200 hover:text-ink ${isReduced ? '' : 'hover:-translate-y-1 hover:scale-110'}`}>
                    <Icon size={13}/>
                    {label}
                  </a>
                </span>))}
            </motion.div>
          </div>
        </div>
      </div>

      <button type="button" onClick={() => scrollToId('about', -16)} aria-label="Go to the profile" className="absolute inset-x-0 bottom-0 h-10 cursor-default" tabIndex={-1}/>
    </section>);
}
