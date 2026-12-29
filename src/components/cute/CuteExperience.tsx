'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Plus, Award, ArrowUpRight } from 'lucide-react';
import { experience } from '../../data/content';
import { Flower, RuleFlowers } from './Flower';
import Reveal from './Reveal';

export default function CuteExperience() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="experience" className="ct-section ct-experience">
      <RuleFlowers position="top" />

      <Reveal>
        <div className="ct-section-head">
          <h2 className="ct-section-title">
            experience<span>.</span>
            <Flower
              className="ct-title-flower"
              variant="sakura"
              size={15}
              rotate={10}
            />
          </h2>
          <span className="ct-open-pill">
            <span className="ct-open-dot" aria-hidden="true" />
            open to work
          </span>
        </div>
      </Reveal>

      <ol className="ct-timeline">
        <span className="ct-timeline-spine" aria-hidden="true" />
        {experience.map((item, index) => {
          const isOpen = open === index;
          return (
            <li key={item.title} className="ct-timeline-item">
              <span className="ct-timeline-marker" aria-hidden="true">
                <Flower
                  variant={index % 2 === 0 ? 'mint' : 'lavender'}
                  size={17}
                  rotate={index * 9}
                />
              </span>

              <div className="ct-timeline-card">
                <button
                  type="button"
                  className="ct-timeline-button"
                  data-puff-control="experience"
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`ct-record-${index}`}
                >
                  <span className="ct-timeline-copy">
                    <span className="ct-timeline-top">
                      <span className="ct-timeline-role">{item.title}</span>
                      {item.current ? <span className="ct-now-pill">now</span> : null}
                    </span>
                    <span className="ct-timeline-meta">
                      <span>{item.company}</span>
                      <span className="ct-timeline-sep" aria-hidden="true" />
                      <span className="ct-period-pill">{item.period}</span>
                    </span>
                  </span>

                  <span className={`ct-timeline-chevron${isOpen ? ' is-open' : ''}`}>
                    <ChevronDown size={15} aria-hidden="true" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`ct-record-${index}`}
                      className="ct-timeline-detail"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="ct-timeline-detail-inner">
                        <ul className="ct-points">
                          {item.points.map((point) => (
                            <li key={point}>
                              <Plus size={12} aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        {item.tech?.length ? (
                          <ul className="ct-tech-pills" aria-label="Stack">
                            {item.tech.map((tech) => (
                              <li key={tech}>{tech}</li>
                            ))}
                          </ul>
                        ) : null}
                        {item.certificate ? (
                          <a
                            className="ct-timeline-cert"
                            href={item.certificate.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Award size={14} aria-hidden="true" />
                            <span>{item.certificate.label}</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
