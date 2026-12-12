'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion, type Transition } from 'framer-motion';
import type { ProjectCardData } from '../../data/portfolio';
import { CornerFlowers } from './Flower';

const spring: Transition = {
  type: 'spring',
  stiffness: 135,
  damping: 15,
  mass: 0.95,
};

const leave: Transition = {
  duration: 0.3,
  ease: [0.4, 0, 1, 1],
};

/**
 * One glassy preview card suspended from the top of the viewport. The outer
 * motion element drops in with a spring; the inner element adds a tiny sway so
 * it reads as "hanging" rather than simply sliding.
 */
export default function HangingProjectPreview({
  project,
}: {
  project: ProjectCardData | null;
}) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    <div className="ct-hang-anchor" aria-hidden="true">
      <AnimatePresence initial={false}>
        {project ? (
          <motion.div
            key={project.id}
            className="ct-hanging"
            initial={reduced ? { opacity: 0 } : { y: '-122%', opacity: 0, rotate: -2.5 }}
            animate={reduced ? { opacity: 1 } : { y: 0, opacity: 1, rotate: 0 }}
            exit={
              reduced
                ? { opacity: 0, transition: { duration: 0.12 } }
                : { y: '-122%', opacity: 0, rotate: 2.4, transition: leave }
            }
            transition={
              reduced
                ? { duration: 0.12 }
                : {
                    y: spring,
                    rotate: spring,
                    opacity: { duration: 0.2, ease: 'easeOut' },
                  }
            }
          >
            <div className="ct-hang-sway">
              <span className="ct-hang-pin" />
              <span className="ct-hang-string" />
              <div className="ct-hang-card">
                <CornerFlowers />
                <div className="ct-hang-media">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 80vw, 380px"
                    className="ct-hang-img"
                  />
                  <span className="ct-hang-gloss" />
                </div>
                <div className="ct-hang-meta">
                  <span className="ct-hang-kicker">
                    <span className="ct-hang-kicker-dot" />
                    preview
                  </span>
                  <h3>{project.title}</h3>
                  <p>{project.tagline}</p>
                </div>
              </div>
            </div>
            <span className="ct-hang-shadow" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>,
    document.body
  );
}
