'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { experience } from '../data/content';
import { EASE } from '../lib/motion';
export default function ExperienceSlider() {
    const [open, setOpen] = useState<number | null>(0);
    return (<section id="experience" data-chapter className="relative flex min-h-[100svh] flex-col border-t border-ink/10 py-20 sm:py-24">
      <div className="shell">
        <div className="flex items-center justify-between border-b border-ink/10 pb-3">
          <span className="micro text-ink/50">05 — Record</span>
          <span className="micro hidden text-ink/50 sm:block">
            Internships, open source, design
          </span>
        </div>

        <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="display-lg max-w-[9ch]">
              A short <span className="serif-italic">record.</span>
            </h2>
            <p className="mt-5 max-w-[34ch] text-[14px] leading-[1.65] text-ink/60">
              Production work, merged pull requests, and one design team that taught me
              how interfaces get argued into shape.
            </p>
            <a href="https://drive.google.com/file/d/15Ib6Xr4-UN7ON3BZvNLy9jFr9yXYiLLq/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-7">
              <span>Full résumé</span>
              <ArrowUpRight size={14} className="btn-arrow"/>
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-ink/10">
              {experience.map((item, i) => {
            const isOpen = open === i;
            return (<div key={item.title} className="border-b border-ink/10">
                    <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`record-${i}`} className="group grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 py-6 text-left sm:gap-6">
                      <span className="micro-sm pt-1.5 text-ink/35">
                        {String(i + 1).padStart(2, '0')}
                      </span>

                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <span className="text-[clamp(1.2rem,2.2vw,1.7rem)] leading-tight tracking-[-0.025em] transition-transform duration-500 group-hover:translate-x-1">
                            {item.title}
                          </span>
                          {item.current && (<span className="micro-sm flex items-center gap-1.5 text-ink/45">
                              <span className="status-dot"/> Now
                            </span>)}
                        </span>
                        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="text-[13px] text-ink/55">{item.company}</span>
                          <span className="h-3 w-px bg-ink/15"/>
                          <span className="micro-sm text-ink/40">{item.period}</span>
                        </span>
                      </span>

                      <span className={`mt-1 flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-500 ${isOpen
                    ? 'rotate-45 border-ink bg-ink text-[var(--paper)]'
                    : 'border-ink/15 group-hover:border-ink/40'}`}>
                        <Plus size={14} aria-hidden/>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (<motion.div id={`record-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease: EASE }} className="overflow-hidden">
                          <div className="grid gap-6 pb-7 sm:grid-cols-12 sm:pl-10">
                            <ul className="space-y-2.5 sm:col-span-8">
                              {item.points.map((point) => (<li key={point} className="flex gap-3 text-[13.5px] leading-[1.6] text-ink/60">
                                  <span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-ink/30"/>
                                  <span>{point}</span>
                                </li>))}
                            </ul>

                            {item.tech && (<div className="sm:col-span-4">
                                <p className="micro-sm text-ink/35">Stack</p>
                                <div className="mt-2.5 flex flex-wrap gap-1.5">
                                  {item.tech.map((tech) => (<span key={tech} className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-ink/50">
                                      {tech}
                                    </span>))}
                                </div>
                              </div>)}
                          </div>
                        </motion.div>)}
                    </AnimatePresence>
                  </div>);
        })}
            </div>
          </div>
        </div>
      </div>
    </section>);
}
