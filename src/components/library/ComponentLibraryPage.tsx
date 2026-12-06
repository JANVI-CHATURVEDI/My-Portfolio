'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight, BookOpen, Heart, Leaf, PenLine, Search, X } from 'lucide-react';
import { ForestTree } from './index';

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
        <div className="v2-component-intro-row">
          <div>
            <p className="v2-component-kicker">A growing collection</p>
            <h1>Components</h1>
            <p className="v2-component-lede">
              Small interactive pieces, with previews and everything you need to use them.
            </p>
          </div>
          <button className="v2-component-search-button" type="button" aria-expanded={searchOpen} aria-controls="component-search" onClick={() => {
            setSearchOpen((open) => !open);
            if (searchOpen) setQuery('');
          }}>
            {searchOpen ? <X size={15} /> : <Search size={15} />}
            {searchOpen ? 'Close' : 'Search'}
          </button>
        </div>
        {searchOpen && (
          <div className="v2-component-search" id="component-search" role="search">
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
          <span><Leaf size={13} /> Canvas animation</span>
        </div>
        <div className="v2-component-library-card-info">
          <p className="v2-component-index">01 / MOTION</p>
          <div className="v2-component-library-card-title">
            <h2>Forest Tree</h2>
            <ArrowUpRight size={18} aria-hidden="true" />
          </div>
          <p>A branching dotted tree with gentle sway, shimmering leaves, and cursor interaction.</p>
        </div>
      </Link>}

      {showQuickNote && <Link
        href="/components/quick-note"
        className="v2-component-library-card v2-rise-in"
        style={{ '--rise-delay': '220ms' } as CSSProperties}
      >
        <div className="v2-component-library-preview v2-quick-note-library-preview" aria-hidden="true">
          <div className="v2-quick-note-preview-paper">
            <span>TO: JANVI <Heart size={14} /></span>
            <p>Just a little hello…</p>
            <i />
          </div>
          <span><PenLine size={13} /> Postcard composer</span>
        </div>
        <div className="v2-component-library-card-info">
          <p className="v2-component-index">QUICK NOTE</p>
          <div className="v2-component-library-card-title">
            <h2>Send a note</h2>
            <ArrowUpRight size={18} aria-hidden="true" />
          </div>
          <p className="v2-component-library-description">A small hello, sent my way.</p>
          <span className="v2-component-library-card-cta"><BookOpen size={14} /> View component guide</span>
        </div>
      </Link>}

      {normalizedQuery && !showForestTree && !showQuickNote && (
        <p className="v2-component-search-empty" role="status">No components match “{query}”.</p>
      )}
    </main>
  );
}
