'use client';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ScrollWords from './ScrollWords';
import CountUp from './CountUp';
import { PortraitStackCarousel } from './ui/portrait-stack-carousel';
import { EASE } from '../lib/motion';
const stats = [
    { value: 6, suffix: '+', label: 'MERGED PRs' },
    { value: 5, suffix: '+', label: 'WEB APPS BUILT & WORKED ON' },
    { value: 4, suffix: '+', label: 'ACTIVITY CERTIFICATES' },
];
export default function AboutHome() {
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    return (<section id="about" data-chapter className="relative flex flex-col overflow-hidden pb-10 pt-14 sm:pb-12 sm:pt-16">
      <div className="shell">
        <div className="v2-rise-in flex items-center justify-between border-b border-ink/10 pb-3">
          <span className="micro text-ink/50">01 — Profile</span>
          <span className="micro hidden text-ink/50 sm:block">
            Curious mind, builder at heart
          </span>
        </div>

        <div
          className="v2-rise-in mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10"
          style={{ '--rise-delay': '140ms' } as CSSProperties}
        >
          <div className="lg:col-span-7">
            <ScrollWords text="Most of my work is invisible. The rest is the part you can feel." className="statement max-w-[17ch] text-balance"/>

            <div className="mt-9 grid max-w-2xl gap-6 sm:grid-cols-2">
              <p className="text-[14px] leading-[1.65] text-ink/65">
                I&apos;m Janvi, a full-stack developer working mostly in Python, Django,
                React and PostgreSQL. I care about the unglamorous parts — schemas that
                hold up, access rules that make sense, interfaces that never ask twice.
              </p>
              <p className="text-[14px] leading-[1.65] text-ink/65">
                Right now that means CivicConnect, an AI-assisted civic reporting
                platform, and going deeper into Java, data structures and system design.
                I also contribute to open source, and I&apos;m still learning from every review.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-ink/10 pt-6">
              <div className="grid grid-cols-3 gap-6 sm:gap-10">
                {stats.map((stat) => (<div key={stat.label}>
                    <div className="numeral text-[2.4rem] sm:text-[3rem]">
                      <CountUp to={stat.value} suffix={stat.suffix}/>
                    </div>
                    <p className="micro-sm mt-2 text-ink/45" style={{ textTransform: 'none' }}>
                      {stat.label}
                    </p>
                  </div>))}
              </div>

              <a href="https://drive.google.com/file/d/15Ib6Xr4-UN7ON3BZvNLy9jFr9yXYiLLq/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="link-line text-[13px]">
                Read the résumé
                <ArrowUpRight size={14}/>
              </a>
            </div>
          </div>

          <motion.div initial={isReduced ? false : { opacity: 0, y: 30 }} whileInView={isReduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 1, ease: EASE }} data-hv="about" className="relative lg:col-span-5 lg:pl-6">
          <div className="mx-auto mt-8 max-w-[420px] sm:mt-12 lg:ml-auto lg:mr-0 lg:max-w-[420px]">
              <PortraitStackCarousel />
            </div>
          </motion.div>
        </div>
      </div>
    </section>);
}
