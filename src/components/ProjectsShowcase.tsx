'use client';

import { useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { featuredProjectIds, projects, type Project } from '../data/content';
import { useTheme } from './ThemeProvider';

const featured = featuredProjectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is Project => Boolean(project));

function drawCanvas(canvas: HTMLCanvasElement | null) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const cs = getComputedStyle(document.documentElement);
  const inkRgb = cs.getPropertyValue('--ink-rgb').trim() || '236 230 218';
  const [r, g, b] = inkRgb.split(/\s+/).map((n) => parseInt(n, 10) || 0);

  ctx.fillStyle = `rgb(${r},${g},${b})`;
  for (let x = 0; x < rect.width; x += 6) {
    const edge = 70 + 28 * Math.sin(x / 47) + 14 * Math.sin(x / 17);
    for (let y = 0; y < edge; y += 6) {
      if (y > edge * 0.55 && ((x + y) / 6) % 2) continue;
      ctx.globalAlpha = 0.65 * (1 - y / edge) + 0.1;
      ctx.fillRect(x, y, 4, 4);
    }
  }
}

export default function ProjectsShowcase() {
  const { theme } = useTheme();
  const cardsRefs = useRef<Map<number, HTMLElement>>(new Map());
  const canvasRefs = useRef<Map<number, HTMLCanvasElement>>(new Map());
  const headRef = useRef<HTMLHeadingElement>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>, card: HTMLElement) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
      card.style.setProperty('--ry', `${(x / r.width - 0.5) * 4}deg`);
      card.style.setProperty('--rx', `${(0.5 - y / r.height) * 3}deg`);
    },
    []
  );

  const handlePointerLeave = useCallback((card: HTMLElement) => {
    card.style.removeProperty('--rx');
    card.style.removeProperty('--ry');
  }, []);

  useEffect(() => {
    const redraw = () => {
      canvasRefs.current.forEach((canvas) => {
        drawCanvas(canvas);
      });
    };
    const rafId = requestAnimationFrame(redraw);
    const ro = new ResizeObserver(redraw);
    canvasRefs.current.forEach((canvas) => ro.observe(canvas));
    window.addEventListener('resize', redraw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', redraw);
    };
  }, [theme]);

  useEffect(() => {
    const cards = featured
      .map((p) => cardsRefs.current.get(p.id))
      .filter(Boolean) as HTMLElement[];

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.forEach((card) => {
        card.style.visibility = '';
        card.style.opacity = '1';
      });
      return;
    }

    const ease = 'cubic-bezier(.16,1,.3,1)';
    const from = [
      ['-40vw', '-90px', -18],
      ['40vw', '-90px', 18],
      ['-40vw', '110px', 14],
      ['40vw', '110px', -14],
    ];

    const burst = (card: HTMLElement) => {
      const r = card.getBoundingClientRect();
      const color =
        getComputedStyle(document.documentElement).getPropertyValue('--c1').trim() || '#c9b8ff';
      for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        const t = (i / 20) * Math.PI * 2;
        const d = 55 + Math.random() * 75;
        const x = r.left + r.width / 2 + Math.cos(t) * r.width * 0.4;
        const y = r.top + r.height / 2 + Math.sin(t) * r.height * 0.4;
        p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:6px;height:6px;background:${color};pointer-events:none;z-index:9;border-radius:50%`;
        document.body.appendChild(p);
        p.animate(
          [
            { translate: '0 0', opacity: 1, scale: 1 },
            {
              translate: `${Math.cos(t) * d}px ${Math.sin(t) * d}px`,
              opacity: 0,
              scale: 0.2,
            },
          ],
          { duration: 680 + Math.random() * 320, easing: ease, fill: 'forwards' }
        ).onfinish = () => p.remove();
      }
    };

    const revealed = new Set<HTMLElement>();
    const revealCard = (card: HTMLElement, delay: number) => {
      if (revealed.has(card)) return;
      revealed.add(card);
      card.style.visibility = '';
      const [x, y, turn] = from[cards.indexOf(card) % 4];
      card.animate(
        [
          { opacity: 0, translate: `${x} ${y}`, rotate: `${turn}deg`, scale: 0.35 },
          { opacity: 1, offset: 0.45 },
          { opacity: 1, translate: '0 0', rotate: '0deg', scale: 1.03, offset: 0.78 },
          { opacity: 1, translate: '0 0', rotate: '0deg', scale: 1 },
        ],
        { duration: 950, delay, easing: ease, fill: 'backwards' }
      );
      window.setTimeout(() => burst(card), delay + 420);
    };

    headRef.current?.animate(
      [
        { opacity: 0, translate: '0 10px' },
        { opacity: 1, translate: '0 0' },
      ],
      { duration: 750, easing: ease }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          observer.unobserve(en.target);
          const card = en.target as HTMLElement;
          revealCard(card, cards.indexOf(card) * 120);
        });
      },
      { threshold: 0.05 }
    );

    cards.forEach((c) => {
      const rect = c.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        revealCard(c, cards.indexOf(c) * 120);
      } else {
        c.style.visibility = 'hidden';
        observer.observe(c);
      }
    });

    const failsafe = window.setTimeout(() => {
      cards.forEach((c) => {
        if (c.style.visibility === 'hidden') {
          c.style.visibility = '';
        }
      });
    }, 1800);

    return () => {
      window.clearTimeout(failsafe);
      observer.disconnect();
    };
  }, []);

  return (
    <section className="pj" id="projects" data-chapter>
      <h2 ref={headRef}>
        Things I’ve <span>built</span>
      </h2>
      <p>Built, shipped, still running.</p>
      <div className="pj-grid">
        {featured.map((project, index) => {
          const isLive = project.status === 'completed';
          const accent = index % 2 === 0 ? 'var(--c1)' : 'var(--c2)';
          const secondary = index % 2 === 0 ? 'var(--c2)' : 'var(--c1)';
          return (
            <article
              key={project.id}
              ref={(el) => {
                if (el) cardsRefs.current.set(project.id, el);
              }}
              className="pj-card"
              data-id={project.id}
              style={{ '--a': accent, '--b': secondary } as React.CSSProperties}
              onPointerMove={(e) => handlePointerMove(e, e.currentTarget)}
              onPointerLeave={(e) => handlePointerLeave(e.currentTarget)}
            >
              <div className="pj-art" aria-hidden="true">
                <canvas
                  ref={(el) => {
                    if (el) canvasRefs.current.set(project.id, el);
                  }}
                />
                <div className="pj-window">
                  <span />
                  <span />
                  <span />
                  <strong>{project.description}</strong>
                </div>
              </div>
              <div className="pj-body">
                <p className="pj-meta">
                  <b className={isLive ? 'live' : 'wip'}>
                    {isLive ? 'Live' : 'Building'}
                  </b>
                  {project.year} · {project.role}
                </p>
                <h3>{project.name}</h3>
                <p>{project.longDescription}</p>
                <ul>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <p className="pj-links">
                  {project.link && (
                    <a
                      className="main"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live <ArrowUpRight size={12} className="pj-arrow" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source <ArrowUpRight size={12} className="pj-arrow" />
                    </a>
                  )}
                </p>
              </div>
            </article>
          );
        })}
      </div>
      <p className="pj-more-wrap">
        <Link href="/projects" className="pj-more">
          Want to see everything? Browse all {projects.length} projects
          <ArrowUpRight size={14} className="pj-arrow" aria-hidden />
        </Link>
      </p>
    </section>
  );
}
