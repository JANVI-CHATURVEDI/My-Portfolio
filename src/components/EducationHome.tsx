'use client';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { quote } from '../data/content';
import { EASE } from '../lib/motion';
const interests = ['Kho-Kho medalist', 'Music', 'Open source', 'Film'];
export default function EducationHome() {
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    return (<section id="offclock" data-chapter className="relative flex min-h-[100svh] flex-col border-t border-ink/10 py-20 sm:py-24">
      <div className="shell">
        <div className="flex items-center justify-between border-b border-ink/10 pb-3">
          <span className="micro text-ink/50">06 — Off the clock</span>
          <span className="micro hidden text-ink/50 sm:block">
            Education & everything else
          </span>
        </div>

        <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div initial={isReduced ? false : { opacity: 0, y: 28 }} whileInView={isReduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 1, ease: EASE }} className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-[3px] bg-[var(--paper-deep)]">
              <img src="/images/hero-bg.jpg" alt="Guitar, headphones and printed matter on the wall" loading="lazy" decoding="async" className="aspect-[9/10] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"/>
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"/>
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-2">
                {interests.map((interest) => (<span key={interest} className="glass-strong rounded-full px-3 py-1.5 text-[11px] font-medium">
                    {interest}
                  </span>))}
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-6 lg:pl-4">
            <h2 className="display-lg">
              Away from the <span className="serif-italic">keyboard.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-[14px] leading-[1.65] text-ink/60">
              Most evenings end with an anime episode or a K-drama I told myself
              I&apos;d only start tonight. I just finished Demon Slayer (I&apos;m
              fine, really). The Alchemist is still stuck in my head, and somewhere in
              between I play kho-kho, well enough to have a medal for it.
            </p>

            <figure className="mt-8 border-t border-ink/10 pt-6">
              <blockquote className="serif-italic max-w-[44ch] text-lg leading-[1.45] text-ink/70">
                &ldquo;{quote.text}&rdquo;
              </blockquote>
              {quote.lang && (<p lang="sa" className="mt-3 max-w-[44ch] text-[12px] leading-relaxed text-ink/40">
                  {quote.lang}
                </p>)}
              <figcaption className="micro-sm mt-3 text-ink/35">
                — {quote.source}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>);
}
