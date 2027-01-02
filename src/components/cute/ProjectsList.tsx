'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Eye,
  Github,
  Globe2,
  LayoutGrid,
  LayoutList,
} from 'lucide-react';
import type { ProjectCardData } from '../../data/portfolio';
import { playEntrance } from '../../lib/sound';
import HangingProjectPreview from './HangingProjectPreview';
import ProjectMedia from './ProjectMedia';
import TechStackIcons from '../features/TechStackIcons';

type ViewMode = 'list' | 'cards';

export default function ProjectsList({
  projects,
  aboveFold = false,
}: {
  projects: ProjectCardData[];
  aboveFold?: boolean;
}) {
  const [active, setActive] = useState<ProjectCardData | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [canHover, setCanHover] = useState(false);
  const [view, setView] = useState<ViewMode>('cards');
  const hideTimer = useRef<number | null>(null);

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 768px)');
    const update = () => setCanHover(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(
    () => () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    },
    []
  );

  const clearHide = () => {
    if (hideTimer.current) {
      window.clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  };

  const show = (project: ProjectCardData) => {
    if (!canHover) return;
    clearHide();
    setActive((current) => (current?.id === project.id ? current : project));
  };

  const scheduleHide = () => {
    if (!canHover) return;
    clearHide();
    hideTimer.current = window.setTimeout(() => setActive(null), 90);
  };

  const handleTilt = (event: MouseEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const strength = view === 'cards' ? 2 : 1;
    el.style.setProperty('--ct-rx', `${(-py * 1.6 * strength).toFixed(2)}deg`);
    el.style.setProperty('--ct-ry', `${(px * 2.2 * strength).toFixed(2)}deg`);
  };

  const resetTilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty('--ct-rx', '0deg');
    event.currentTarget.style.setProperty('--ct-ry', '0deg');
  };

  const projectActions = (project: ProjectCardData) => (
    <div className="ct-project-actions">
      {project.live ? (
        <a
          className="ct-project-icon"
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live site`}
          title="Live project"
          data-puff-control="project-live"
        >
          <Globe2 size={16} aria-hidden="true" />
        </a>
      ) : null}
      {project.github ? (
        <a
          className="ct-project-icon"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} source code`}
          title="Source code"
          data-puff-control="project-source"
        >
          <Github size={16} aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );

  return (
    <>
      <div className="ct-project-toolbar">
        <span aria-hidden="true" />

        <div className="ct-view-toggle" role="group" aria-label="Project layout">
          <button
            type="button"
            className={view === 'cards' ? 'is-active' : undefined}
            onClick={() => setView('cards')}
            data-puff-control="project-cards"
            aria-pressed={view === 'cards'}
            title="Card view"
          >
            <LayoutGrid size={13} aria-hidden="true" />
            cards
          </button>
          <button
            type="button"
            className={view === 'list' ? 'is-active' : undefined}
            onClick={() => setView('list')}
            data-puff-control="project-list"
            aria-pressed={view === 'list'}
            title="List view"
          >
            <LayoutList size={13} aria-hidden="true" />
            list
          </button>
        </div>
      </div>

      {view === 'list' ? (
        <div className="ct-project-list" onMouseLeave={scheduleHide}>
          {projects.map((project, index) => {
            const isExpanded = expanded === project.id;
            return (
              <article
                key={project.id}
                className="ct-project-row ct-host"
                data-puff-project={project.detailHref}
                style={{ '--row-i': index } as CSSProperties}
                onMouseEnter={() => show(project)}
                onMouseMove={handleTilt}
                onMouseLeave={(event) => {
                  resetTilt(event);
                  scheduleHide();
                }}
                onFocusCapture={() => show(project)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    scheduleHide();
                  }
                }}
              >
                <span className="ct-project-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="ct-project-body">
                  <div className="ct-project-title-row">
                    <h3>
                      <Link
                        href={project.detailHref}
                        className="ct-project-title"
                        data-cursor="view"
                      >
                        {project.title}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </h3>
                    {project.year ? <span className="ct-project-year">{project.year}</span> : null}
                  </div>
                  <p className="ct-project-desc">{project.tagline}</p>
                  <ul className="ct-project-tags" aria-label={`${project.title} technologies`}>
                    {project.tech.slice(0, 3).map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <div className="ct-project-row-actions">
                  {projectActions(project)}
                  {!canHover ? (
                    <button
                      type="button"
                      className="ct-project-icon ct-project-peek"
                      onClick={() => setExpanded(isExpanded ? null : project.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`project-peek-${project.id}`}
                      aria-label={`${isExpanded ? 'Hide' : 'Show'} ${project.title} preview`}
                      title={isExpanded ? 'Hide preview' : 'Show preview'}
                      data-puff-control="project-preview"
                    >
                      <Eye size={16} aria-hidden="true" />
                    </button>
                  ) : null}
                </div>

                <AnimatePresence initial={false}>
                  {isExpanded && !canHover ? (
                    <motion.div
                      id={`project-peek-${project.id}`}
                      className="ct-project-inline"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="ct-project-inline-media">
                        <ProjectMedia
                          image={project.image}
                          demoSrc={project.demo?.src}
                          alt={`${project.title} preview`}
                          sizes="(max-width: 768px) 90vw, 420px"
                        />
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="ct-project-cards" onMouseLeave={scheduleHide}>
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="ct-window-card"
              data-puff-project={project.detailHref}
              viewport={{ once: true, amount: 0.08 }}
              onViewportEnter={(entry) => {
                entry?.target.setAttribute('data-open', '');
                playEntrance('window');
              }}
              onMouseMove={canHover ? handleTilt : undefined}
              onMouseLeave={resetTilt}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  scheduleHide();
                }
              }}
            >
              <div className="ct-window-media">
                <div className="ct-window-frame">
                  <div className="ct-window-bar" aria-hidden="true">
                    <span className="ct-window-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ct-window-address">{project.title}</span>
                    <span className="ct-window-mark">
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </span>
                  </div>
                  <Link
                    href={project.detailHref}
                    className="ct-window-image"
                    data-cursor="view"
                    aria-label={`Open ${project.title}`}
                  >
                    <ProjectMedia
                      image={project.image}
                      demoSrc={project.demo?.src}
                      alt={`${project.title} preview`}
                      sizes="(max-width: 767px) 90vw, 340px"
                      imageClassName="ct-window-img"
                      priority={aboveFold && index < 2}
                    />
                  </Link>
                </div>
              </div>

              <div className="ct-window-footer">
                <h3 className="ct-window-title">
                  <Link href={project.detailHref} data-cursor="view">
                    {project.title}
                  </Link>
                </h3>
                <p className="ct-window-tagline" title={project.tagline}>
                  {project.tagline}
                </p>
                <TechStackIcons tech={project.tech} />
                <div className="ct-window-actions">
                  <Link className="ct-window-details" href={project.detailHref}>
                    Project details
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  {project.live ? (
                    <a
                      href={project.live}
                      data-puff-control="project-live"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.github ? (
                    <a
                      href={project.github}
                      data-puff-control="project-source"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={13} aria-hidden="true" />
                      GitHub
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}

      {canHover && view === 'list' ? <HangingProjectPreview project={active} /> : null}
    </>
  );
}
