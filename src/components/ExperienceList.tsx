'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { experience } from '../data/content';
import TechStackIcons from './portfolio/TechStackIcons';
import { EASE } from '../lib/motion';
export default function ExperienceList() {
    const [open, setOpen] = useState<number | null>(0);
    const orderedExperience = [...experience].sort((a, b) => Number(b.title === 'Open Source Contributor') - Number(a.title === 'Open Source Contributor'));
    return (<section id="experience" data-chapter className="relative flex flex-col py-10 sm:py-12">
      <div className="shell">
        <div className="grid gap-7">
          <div className="grid gap-6 md:grid-cols-[max-content_minmax(0,1fr)] md:gap-12">
            <h2 className="display-lg whitespace-nowrap">
              A short <span className="serif-italic">record.</span>
            </h2>
            <div>
              <p className="text-[14px] leading-[1.65] text-ink/60">
                Production work, merged pull requests, and one design team that taught me
                how interfaces get argued into shape.
              </p>
            </div>
          </div>

          <div>
            <div className="v2-experience-list">
              <span className="v2-experience-spine" aria-hidden="true" />
              {orderedExperience.map((item, i) => {
            const isOpen = open === i;
            return (<div key={item.title} className="v2-experience-item">
                    <button type="button" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={`record-${i}`} className="group grid w-full grid-cols-[16px_1fr_auto] items-start gap-4 py-6 text-left sm:gap-6">
                      <span className="v2-experience-marker" aria-hidden="true"><i /></span>

                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <span className="v2-record-title text-[clamp(1.2rem,2.2vw,1.7rem)] leading-tight tracking-[-0.025em] transition-transform duration-500 group-hover:translate-x-1">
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
                                <TechStackIcons tech={item.tech} layout="icons" iconOnlyFallback />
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



