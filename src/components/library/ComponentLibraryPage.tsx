import Link from 'next/link';
import { ArrowUpRight, Leaf } from 'lucide-react';
import { ForestTree } from './index';

export default function ComponentLibraryPage() {
  return (
    <main className="v2-component-library">
      <header className="v2-component-intro">
        <p className="v2-component-kicker">A growing collection</p>
        <h1>Components</h1>
        <p className="v2-component-lede">
          Small interactive pieces, with previews and everything you need to use them.
        </p>
      </header>

      <Link href="/components/forest-tree" className="v2-component-library-card">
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
      </Link>
    </main>
  );
}
