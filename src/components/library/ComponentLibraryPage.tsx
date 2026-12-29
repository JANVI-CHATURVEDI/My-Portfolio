'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight, BookOpen, Leaf, Search, X } from 'lucide-react';
import { ForestTree } from './index';
import QuickNotePreviewStack from './QuickNotePreviewStack';
import { RuleFlowers } from '../cute/Flower';

export default function ComponentLibraryPage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const normalizedQuery = query.trim().toLowerCase();
  const matches = (keywords: string) =>
    !normalizedQuery || normalizedQuery.split(/\s+/).some((term) => keywords.includes(term));
  const showForestTree = matches('forest tree motion branching dotted sway shimmering leaves cursor interaction canvas animation');
  const showQuickNote = matches('send a note quick note postcard composer doodle write email');

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  return (
    <main className="v2-component-library">
      <header className="v2-component-intro v2-rise-in">
        <RuleFlowers position="bottom" />
        <div className="v2-component-intro-row">
          <div>
            <p className="ct-lib-kicker">a growing collection</p>
            <h1 className="ct-page-title">
              components<span>.</span>
            </h1>
            <p className="ct-lede">
              Small interactive pieces, with previews and everything you need to use them.
            </p>
          </div>
          <button className="ct-lib-search-button" data-puff-control="component-search" type="button" aria-expanded={searchOpen} aria-controls="component-search" onClick={() => {
            setSearchOpen((open) => !open);
            if (searchOpen) setQuery('');
          }}>
            {searchOpen ? <X size={15} /> : <Search size={15} />}
            {searchOpen ? 'close' : 'search'}
          </button>
        </div>
        {searchOpen && (
          <div className="ct-lib-search" id="component-search" role="search">
            <Search size={16} aria-hidden="true" />
            <input ref={searchRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search components…" aria-label="Search components" />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={14} /></button>}
          </div>
        )}
      </header>

      {showForestTree && <Link
        href="/components/forest-tree"
        className="v2-component-library-card v2-rise-in"
        style={{ '--rise-delay': '140ms' } as CSSProperties}
      >
        <div className="v2-component-library-preview">
          <ForestTree seed={28} interactive={false} />
          <span><Leaf size={13} /> canvas animation</span>
        </div>
        <div className="v2-component-library-card-info">
          <p className="ct-lib-index">01 / motion</p>
          <div className="v2-component-library-card-title">
            <h2 className="ct-section-title">Forest Tree</h2>
            <ArrowUpRight size={18} aria-hidden="true" />
          </div>
          <p className="ct-lib-desc">A branching dotted tree with gentle sway, shimmering leaves, and cursor interaction.</p>
        </div>
      </Link>}

      {showQuickNote && <Link
        href="/components/quick-note"
        className="v2-component-library-card v2-rise-in"
        style={{ '--rise-delay': '220ms' } as CSSProperties}
      >
        <div className="v2-component-library-preview v2-quick-note-library-preview">
          <QuickNotePreviewStack />
        </div>
        <div className="v2-component-library-card-info">
          <p className="ct-lib-index">quick note</p>
          <div className="v2-component-library-card-title">
            <h2 className="ct-section-title">Send a note</h2>
            <ArrowUpRight size={18} aria-hidden="true" />
          </div>
          <p className="ct-lib-desc">Choose a paper, then write or doodle in the overlay.</p>
          <span className="ct-lib-cta"><BookOpen size={14} /> view component guide</span>
        </div>
      </Link>}

      {normalizedQuery && !showForestTree && !showQuickNote && (
        <p className="ct-lib-desc" role="status">No components match “{query}”.</p>
      )}
    </main>
  );
}
