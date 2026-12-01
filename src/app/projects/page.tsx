'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { projects } from '../../data/content';
import ProjectsArchivePage from '../../components/portfolio/ProjectsPage';

const isNewDesign = process.env.NEXT_PUBLIC_NEW_DESIGN === 'true';

type Filter = 'all' | 'live' | 'building';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live' },
  { id: 'building', label: 'Building' },
];

function statusOf(p: (typeof projects)[number]) {
  return p.status === 'completed' ? 'live' : 'building';
}

export default function ProjectsPage() {
  if (isNewDesign) {
    return <ProjectsArchivePage />;
  }
  return <ProjectsLegacy />;
}

function ProjectsLegacy() {
  const [filter, setFilter] = useState<Filter>('all');
  const [openId, setOpenId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<Record<number, number>>({});
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const listRef = useRef<HTMLDivElement>(null);
  const chipsRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const visible = projects.filter((p) => {
    if (filter === 'all') return true;
    return filter === 'live' ? p.status === 'completed' : p.status === 'in-progress';
  });

  // reveal on scroll
  useEffect(() => {
    setRevealed(new Set());
    const list = listRef.current;
    if (!list) return;
    const cards = Array.from(list.querySelectorAll<HTMLElement>('.card'));
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) {
            const t = e.target as HTMLElement;
            const id = Number(t.dataset.id);
            const d = t.dataset.d || '0';
            t.style.transitionDelay = d + 'ms';
            t.classList.add('in');
            if (id) setRevealed((prev) => {
              const n = new Set(prev);
              n.add(id);
              return n;
            });
            io.unobserve(t);
          }
        });
      },
      { threshold: 0.15 },
    );
    function reveal() {
      cards
        .filter((c) => !c.classList.contains('hide') && !c.classList.contains('in'))
        .forEach((c, i) => {
          c.dataset.d = String(Math.min(i, 4) * 80);
          io.observe(c);
        });
    }
    reveal();
    return () => io.disconnect();
  }, [filter]);

  // progress bar
  useEffect(() => {
    const onScroll = () => {
      const m = document.documentElement.scrollHeight - innerHeight;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`;
      }
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  // chips pill position
  const movePill = useCallback((btn: HTMLButtonElement | null) => {
    const bar = chipsRef.current;
    const pill = pillRef.current;
    if (!bar || !pill || !btn) return;
    pill.style.width = btn.offsetWidth + 'px';
    pill.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
  }, []);

  useEffect(() => {
    const bar = chipsRef.current;
    if (!bar) return;
    const active = bar.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (active) movePill(active);
    const onResize = () => {
      const a = bar.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
      if (a) movePill(a);
    };
    addEventListener('resize', onResize);
    return () => removeEventListener('resize', onResize);
  }, [filter, movePill]);

  const handleFilter = (f: Filter) => {
    setFilter(f);
    setOpenId(null);
    setRevealed(new Set());
    const list = listRef.current;
    if (list) {
      list.querySelectorAll<HTMLElement>('.card').forEach((c) => {
        c.classList.remove('in');
        c.style.transitionDelay = '0ms';
      });
    }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const l = listRef.current;
      if (!l) return;
      const cards = Array.from(l.querySelectorAll<HTMLElement>('.card'));
      const io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              const t = e.target as HTMLElement;
              const d = t.dataset.d || '0';
              t.style.transitionDelay = d + 'ms';
              t.classList.add('in');
              io.unobserve(t);
            }
          });
        },
        { threshold: 0.15 },
      );
      cards
        .filter((c) => !c.classList.contains('hide') && !c.classList.contains('in'))
        .forEach((c, i) => {
          c.dataset.d = String(Math.min(i, 4) * 80);
          io.observe(c);
        });
    }));
  };

  // tilt + spotlight handlers attached per card via refs? We'll use inline handlers.
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>, card: HTMLElement) => {
    if (e.pointerType === 'touch') return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - r.left + 'px');
    card.style.setProperty('--my', e.clientY - r.top + 'px');
  };

  const handleThumbMove = (e: React.PointerEvent<HTMLElement>, el: HTMLElement) => {
    if (e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--ry', (x - 0.5) * 22 + 'deg');
    el.style.setProperty('--rx', (0.5 - y) * 22 * 0.8 + 'deg');
  };
  const handleThumbLeave = (el: HTMLElement) => {
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const toggleCard = (id: number) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next !== null) {
        setTimeout(() => {
          const el = document.getElementById(`m-${next}`)?.closest('.card') as HTMLElement | null;
          if (!el) return;
          const r = el.getBoundingClientRect();
          if (r.top < 16 || r.bottom > innerHeight) {
            scrollTo({ top: scrollY + r.top - 24, behavior: 'smooth' });
          }
        }, 420);
      }
      return next;
    });
  };

  const empty = visible.length === 0;

  return (
    <div className="projects-archive">
      <div className="bar" ref={barRef} />
      <header className="intro">
        <h1 aria-label="Things I’ve shipped.">
          <span className="ln"><span>Things I’ve</span></span>
          <span className="ln"><span>shipped.</span></span>
        </h1>
        <div className="row">
          <p>Built end to end: schemas, APIs and the interface on top. Open a project for the full story.</p>
          <div className="chips" role="group" aria-label="Filter projects" ref={chipsRef}>
            <span className="pill" ref={pillRef} />
            {FILTERS.map((f) => (
              <button
                key={f.id}
                className="mono"
                data-f={f.id}
                aria-pressed={filter === f.id}
                onClick={(e) => {
                  handleFilter(f.id);
                  movePill(e.currentTarget);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="list" id="list" ref={listRef}>
        {visible.map((p) => {
          const isOpen = openId === p.id;
          const s = statusOf(p);
          const tabs = [
            { n: 'Overview', body: p.longDescription ?? p.description },
            ...(p.features?.length ? [{ n: 'Features', body: null, features: p.features }] : []),
          ];
          const ti = activeTab[p.id] ?? 0;
          return (
            <article
              className={`card ${s}${isOpen ? ' open' : ''}${revealed.has(p.id) ? ' in' : ''}`}
              data-s={s}
              data-id={p.id}
              key={p.id}
              style={{ '--c1': colorFor(p.id, 0), '--c2': colorFor(p.id, 1) } as React.CSSProperties}
              onPointerMove={(e) => handlePointerMove(e, e.currentTarget)}
            >
              <button
                className="head"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`m-${p.id}`}
                onClick={() => toggleCard(p.id)}
              >
                <span
                  className="thumb"
                  onPointerMove={(e) => handleThumbMove(e, e.currentTarget)}
                  onPointerLeave={(e) => handleThumbLeave(e.currentTarget)}
                >
                  {p.image ? (
                    <img src={p.image} alt="" loading="lazy" />
                  ) : (
                    <span className="mini"><s /><s /></span>
                  )}
                </span>
                <span className="ttl">
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                  <span className="st mono"><i />{s}</span>
                </span>
                <span className="mt mono">
                  {p.tags.slice(0, 3).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </span>
                <span className="go" aria-hidden="true" />
              </button>
              <div className="more" id={`m-${p.id}`}>
                <div className="more-in">
                  <div className="xin">
                    <div className="stage">
                      {p.image ? (
                        <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '16px' }} />
                      ) : (
                        <div className="mk"><b>{p.name}</b><s /><s style={{ width: '34%' }} /></div>
                      )}
                    </div>
                    <div className="xr">
                      <div className="tabs" role="tablist">
                        {tabs.map((t, idx) => (
                          <button
                            key={t.n}
                            role="tab"
                            aria-selected={ti === idx}
                            onClick={() => setActiveTab((prev) => ({ ...prev, [p.id]: idx }))}
                          >
                            {t.n}
                          </button>
                        ))}
                      </div>
                      <div>
                        {tabs.map((t, idx) => (
                          <div className="tp" role="tabpanel" hidden={ti !== idx} key={t.n}>
                            {t.features ? (
                              <ul className="ul">
                                {t.features.map((f) => (
                                  <li key={f}>{f}</li>
                                ))}
                              </ul>
                            ) : (
                              <p>{t.body}</p>
                            )}
                          </div>
                        ))}
                      </div>
                      <div className="tags mono">
                        {p.tags.map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="btns">
                        {p.link && (
                          <a className="btn s" href={p.link} target="_blank" rel="noopener noreferrer">
                            Visit live site
                          </a>
                        )}
                        {p.github && (
                          <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">
                            View code
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </main>
      <p className="empty" id="empty" style={{ display: empty ? 'block' : 'none' }}>
        Nothing here yet. Try another filter.
      </p>

      <Link href="/" className="archive-back" style={{ display: 'block', marginTop: '2rem', textAlign: 'center' }}>
        ← Back to home
      </Link>
    </div>
  );
}

// color palette per project (c1, c2) - derived from project id for visual variety
function colorFor(id: number, idx: number): string {
  const palettes: Record<number, [string, string]> = {
    6: ['#1f7a55', '#07120d'],
    7: ['#5b57e0', '#08081a'],
    1: ['#6b6b6b', '#050505'],
    2: ['#a87445', '#1a0f08'],
    3: ['#c23b3b', '#110303'],
    4: ['#a87445', '#1a0f08'],
    5: ['#2a8aa8', '#04161c'],
  };
  const p = palettes[id] ?? ['#333', '#000'];
  return p[idx];
}
