'use client';

import { useEffect, useState } from 'react';
import { Check, ChevronRight, Copy, MousePointer2, RotateCcw, Shuffle } from 'lucide-react';
import Link from 'next/link';
import { ForestTree } from './index';
import { RuleFlowers } from '../cute/Flower';

const USAGE_CODE = `import ForestTree from '@/components/ui/forest-tree';

export default function Page() {
  return (
    <div style={{ position: 'relative', height: 320 }}>
      <ForestTree seed={28} />
    </div>
  );
}`;

type RegistryItem = { files?: { path?: string; content?: string }[] };

const PROPS = [
  { name: 'seed', type: 'number', initial: '17', description: 'Sets the tree shape. Reuse a seed to keep the same tree.' },
  { name: 'speed', type: 'number', initial: '1', description: 'Controls the speed of the sway and leaf shimmer.' },
  { name: 'sway', type: 'number', initial: '1', description: 'Sets the sway strength. Use 0 to keep the tree still.' },
  { name: 'interactive', type: 'boolean', initial: 'true', description: 'Lets the tree lean gently toward pointer movement.' },
  { name: 'className', type: 'string', initial: "''", description: 'Adds a class to the canvas for custom styling.' },
];

export default function ForestTreeDocsPage() {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [speed, setSpeed] = useState(1);
  const [sway, setSway] = useState(1);
  const [interactive, setInteractive] = useState(true);
  const [seed, setSeed] = useState(28);
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [componentSource, setComponentSource] = useState('');
  const registryUrl = 'https://janvi-chaturvedi.me/registry/forest-tree.json';

  useEffect(() => {
    if (tab !== 'code' || componentSource) return;
    let cancelled = false;
    fetch('/registry/forest-tree.json')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load component source.');
        return response.json() as Promise<RegistryItem>;
      })
      .then((item) => {
        const source = item.files?.find((file) => file.path?.endsWith('forest-tree.tsx'))?.content;
        if (!cancelled && source) setComponentSource(source);
      })
      .catch(() => {
        if (!cancelled) setComponentSource('// Source is temporarily unavailable. Try refreshing the page.');
      });
    return () => { cancelled = true; };
  }, [tab, componentSource]);

  const copyCode = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="v2-component-doc-page">
      <header className="v2-component-doc-header">
        <RuleFlowers position="bottom" />
        <div className="v2-component-breadcrumb">
          <Link href="/components">Components</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span>Forest Tree</span>
        </div>
        <h1>Forest Tree</h1>
        <p>A soft, procedural tree made from branching strokes and tiny leaves. Tune the motion, then use it in your own React page.</p>
      </header>

      <div className="v2-component-doc-layout">
        <div className="v2-component-doc-content">
          <section className="v2-component-doc-section" id="preview-code">
            <div className="v2-component-preview-toolbar">
              <div className="v2-component-doc-tabs" role="tablist" aria-label="Component view">
                <button type="button" role="tab" data-puff-control="code-preview" aria-selected={tab === 'preview'} onClick={() => setTab('preview')}>Preview</button>
                <button type="button" role="tab" data-puff-control="code-tab" aria-selected={tab === 'code'} onClick={() => setTab('code')}>Code</button>
              </div>
              <button className="v2-component-icon-button" type="button" onClick={() => setReplayKey((key) => key + 1)}>
                <RotateCcw size={13} /> Replay
              </button>
            </div>

            {tab === 'preview' ? (
              <div className="v2-component-live-preview">
                <div className="v2-component-tree-stage" key={replayKey}>
                  <ForestTree seed={seed} speed={speed} sway={sway} interactive={interactive} />
                  {interactive && <span className="v2-component-preview-hint"><MousePointer2 size={13} /> Move your pointer</span>}
                </div>
                <div className="v2-component-controls">
                  <div className="v2-component-controls-heading">
                    <div><span className="v2-component-index">LIVE PREVIEW</span><h2>Customize preview</h2></div>
                    <button className="v2-component-icon-button" type="button" onClick={() => setSeed(Math.floor(Math.random() * 999) + 1)} data-puff-control="tree-variant" aria-label="Generate a different tree" title="Generate a different tree">
                      <Shuffle size={14} /> New tree
                    </button>
                  </div>
                  <label className="v2-component-range-control">
                    <span><span>Speed</span><b>{speed.toFixed(1)}×</b></span>
                    <input type="range" min="0.4" max="2" step="0.1" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
                  </label>
                  <label className="v2-component-range-control">
                    <span><span>Sway</span><b>{sway.toFixed(1)}×</b></span>
                    <input type="range" min="0" max="2" step="0.1" value={sway} onChange={(event) => setSway(Number(event.target.value))} />
                  </label>
                  <label className="v2-component-toggle">
                    <span><span>Pointer response</span><small>Let the tree follow your cursor</small></span>
                    <input type="checkbox" checked={interactive} onChange={(event) => setInteractive(event.target.checked)} />
                  </label>
                </div>
              </div>
            ) : (
              <div className="v2-component-code-panel">
                <div className="v2-component-code-topline"><span>ForestTree.tsx · Full source</span><button type="button" data-puff-control="copy-code" onClick={() => void copyCode(componentSource)} disabled={!componentSource}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy file'}</button></div>
                <pre className="v2-component-full-source"><code>{componentSource || 'Loading component source…'}</code></pre>
              </div>
            )}
          </section>

          <section className="v2-component-doc-section" id="installation">
            <RuleFlowers position="top" />
            <p className="v2-component-index">GETTING STARTED</p>
            <h2>Installation</h2>
            <p className="v2-component-section-copy">Run this in a project configured for shadcn/ui. The registry file is served by this portfolio.</p>
            <div className="v2-component-code-panel v2-component-install-code">
              <div className="v2-component-code-topline"><span>Terminal</span><button type="button" data-puff-control="copy-code" onClick={() => void copyCode(`npx shadcn@latest add ${registryUrl}`)} disabled={!registryUrl}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy'}</button></div>
              <pre><code>{registryUrl ? `npx shadcn@latest add ${registryUrl}` : 'Preparing registry URL…'}</code></pre>
            </div>
            <div className="v2-component-manual-note"><strong>Manual installation</strong><span>Open the Code tab and copy the full <code>ForestTree.tsx</code> source into your React project. It uses React and the browser canvas API, with no extra packages.</span></div>
          </section>

          <section className="v2-component-doc-section" id="usage">
            <RuleFlowers position="top" />
            <p className="v2-component-index">ADD IT TO A PAGE</p>
            <h2>Usage</h2>
            <p className="v2-component-section-copy">After installation, import it from your configured UI alias. Place it in a relatively positioned container with a height; the canvas fills that space.</p>
            <div className="v2-component-code-panel">
              <div className="v2-component-code-topline"><span>React</span><button type="button" data-puff-control="copy-code" onClick={() => void copyCode(USAGE_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy'}</button></div>
              <pre><code>{USAGE_CODE}</code></pre>
            </div>
            <p className="v2-component-reduced-motion-note">The animation automatically respects <code>prefers-reduced-motion</code>.</p>
          </section>

          <section className="v2-component-doc-section" id="props">
            <RuleFlowers position="top" />
            <p className="v2-component-index">API</p>
            <h2>Props</h2>
            <div className="v2-component-props-list">
              {PROPS.map((prop) => (
                <article className="v2-component-prop" key={prop.name}>
                  <div><code>{prop.name}</code><span>{prop.type} · default {prop.initial}</span></div>
                  <p>{prop.description}</p>
                </article>
              ))}
            </div>
          </section>
        </div>

        <aside className="v2-component-toc" aria-label="On this page">
          <p>On this page</p>
          <a href="#preview-code">Preview &amp; code</a>
          <a href="#installation">Installation</a>
          <a href="#usage">Usage</a>
          <a href="#props">Props</a>
          <div className="v2-component-source-link">src/components/library/ForestTree.tsx</div>
        </aside>
      </div>
    </main>
  );
}
