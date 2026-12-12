'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { allProjectCards } from '../../data/portfolio';
import { Flower, RuleFlowers } from './Flower';
import ProjectsList from './ProjectsList';
import Reveal from './Reveal';

export default function CuteProjectsPage() {
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);

  // Pressing "/" anywhere (outside a form field) jumps to the search box.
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

  return (
    <main className="ct-main ct-archive">
      <section className="ct-section ct-archive-intro">
        <RuleFlowers position="top" />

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

        {visible.length ? (
          <ProjectsList projects={visible} showHint={false} defaultView="cards" />
        ) : (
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
