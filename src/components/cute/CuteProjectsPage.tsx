'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';
import { allProjectCards, selectedProjects } from '../../data/portfolio';
import { Flower, RuleFlowers } from './Flower';
import ProjectsList from './ProjectsList';
import Reveal from './Reveal';

const caseStudyIds = new Set(selectedProjects.map(({ id }) => id));
const isUnfeaturedWork = (project: (typeof allProjectCards)[number]) =>
  project.status === 'in-progress' && !caseStudyIds.has(project.id);

export default function CuteProjectsPage() {
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  const visible = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return allProjectCards;
    return allProjectCards.filter((project) =>
      [project.title, project.tagline, ...project.tech]
        .join(' ')
        .toLowerCase()
        .includes(normalized)
    );
  }, [query]);
  const featured = visible.filter((project) => !isUnfeaturedWork(project));
  const inDevelopment = visible.filter(isUnfeaturedWork);

  return (
    <main className="ct-main ct-archive">
      <section className="ct-section ct-archive-intro">
        <Reveal>
          <div className="ct-archive-head">
            <div className="ct-archive-copy">
              <p className="ct-eyebrow">the archive</p>
              <h1 className="ct-page-title">
                all projects<span>.</span>
                <Flower
                  className="ct-title-flower"
                  variant="lavender"
                  size={17}
                  rotate={-12}
                />
              </h1>
              <p className="ct-lede">
                Little ideas, thoughtful builds, and things I&apos;ve brought to life through
                code. Take a look around.
              </p>
            </div>

            <label className="ct-search">
              <Search className="ct-search-icon" size={15} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only">Search projects</span>
              <input
                ref={searchRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="search projects…"
              />
              <kbd className="ct-search-kbd" aria-hidden="true">/</kbd>
            </label>
          </div>
        </Reveal>
      </section>

      <section className="ct-section ct-archive-list" aria-label="All projects">
        <RuleFlowers position="top" />

        {featured.length > 0 && <ProjectsList projects={featured} aboveFold />}
        {inDevelopment.length > 0 && (
          <div className={featured.length > 0 ? 'ct-archive-development ct-archive-development--after-grid' : 'ct-archive-development'}>
            <h2 className="ct-section-title">In development</h2>
            <ul>
              {inDevelopment.map((project) => (
                <li key={project.id}>
                  <Link href={project.detailHref} className="ct-project-title">
                    {project.title} <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                  <p className="ct-project-desc">{project.tagline}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        {!visible.length && (
          <div className="ct-empty">
            <Flower
              variant="sunflower"
              size={40}
              rotate={12}
            />
            <p>No projects match “{query}”. Try another word?</p>
          </div>
        )}
      </section>
    </main>
  );
}
