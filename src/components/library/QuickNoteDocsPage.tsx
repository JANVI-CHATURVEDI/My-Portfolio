'use client';

import { useState } from 'react';
import { Check, ChevronRight, Copy, ExternalLink, Heart, PenLine } from 'lucide-react';
import Link from 'next/link';

const USAGE_CODE = `import QuickNoteComposer from '@/components/portfolio/QuickNoteComposer';

export default function ContactPage() {
  return (
    <section aria-labelledby="quick-note-title">
      <h2 id="quick-note-title">Send a note</h2>
      <QuickNoteComposer />
    </section>
  );
}`;

type SourceKey = 'composer' | 'styles' | 'api';
type Sources = Record<SourceKey, string>;
const SOURCE_FILES: { key: SourceKey; label: string }[] = [
  { key: 'composer', label: 'QuickNoteComposer.tsx' },
  { key: 'styles', label: 'quick-note.css' },
  { key: 'api', label: 'route.ts · API' },
];

const SETUP_CODE = `src/components/portfolio/QuickNoteComposer.tsx
src/components/portfolio/quick-note.css
src/app/api/quick-note/route.ts`;

const LAYOUT_CODE = `// src/app/layout.tsx
import '../components/portfolio/quick-note.css';`;

const ENV_CODE = `RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=verified_sender@your-domain.com
KV_REST_API_URL=your_upstash_or_vercel_kv_url
KV_REST_API_TOKEN=your_upstash_or_vercel_kv_token`;

export default function QuickNoteDocsPage({ sources }: { sources: Sources }) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');
  const [sourceFile, setSourceFile] = useState<SourceKey>('composer');
  const [copied, setCopied] = useState(false);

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
        <div className="v2-component-breadcrumb">
          <Link href="/components">Components</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span>Quick note</span>
        </div>
        <h1>Quick note</h1>
        <p>A postcard-style message composer for a personal site. Visitors can write or doodle a note, then send it as an image to your inbox.</p>
      </header>

      <div className="v2-component-doc-layout">
        <div className="v2-component-doc-content">
          <section className="v2-component-doc-section" id="preview-code">
            <div className="v2-component-preview-toolbar">
              <div className="v2-component-doc-tabs" role="tablist" aria-label="Component view">
                <button type="button" role="tab" aria-selected={tab === 'preview'} onClick={() => setTab('preview')}>Preview</button>
                <button type="button" role="tab" aria-selected={tab === 'code'} onClick={() => setTab('code')}>Full source</button>
              </div>
              <Link className="v2-component-icon-button" href="/about#quick-note"><ExternalLink size={13} /> Try it live</Link>
            </div>

            {tab === 'preview' ? (
              <div className="v2-component-live-preview">
                <div className="v2-quick-note-doc-stage">
                  <div className="v2-quick-note-doc-card">
                    <div className="v2-quick-note-doc-topline"><span>TO: JANVI</span><Heart size={14} /></div>
                    <p>Just a little hello…</p>
                    <span className="v2-quick-note-doc-signature">from someone who stopped by</span>
                    <div className="v2-quick-note-doc-tools"><PenLine size={14} /> Write · doodle · send</div>
                  </div>
                </div>
                <p className="v2-quick-note-doc-caption">A small hello, sent my way. The live composer adapts its paper and ink to the selected colors.</p>
              </div>
            ) : (
              <div className="v2-component-code-panel">
                <div className="v2-quick-note-source-tabs" role="tablist" aria-label="Quick Note source files">
                  {SOURCE_FILES.map((file) => (
                    <button key={file.key} type="button" role="tab" aria-selected={sourceFile === file.key} onClick={() => setSourceFile(file.key)}>
                      {file.label}
                    </button>
                  ))}
                </div>
                <div className="v2-component-code-topline"><span>{SOURCE_FILES.find((file) => file.key === sourceFile)?.label} · Full source</span><button type="button" onClick={() => void copyCode(sources[sourceFile])}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy file'}</button></div>
                <pre className="v2-component-full-source"><code>{sources[sourceFile]}</code></pre>
              </div>
            )}
          </section>

          <section className="v2-component-doc-section" id="installation">
            <p className="v2-component-index">GETTING STARTED</p>
            <h2>What to add</h2>
            <p className="v2-component-section-copy">This is a small app component rather than a published package. The Full source tab above contains the complete composer, stylesheet, and API route. Add the stylesheet import to your root layout, then place the composer on a page.</p>
            <div className="v2-component-code-panel v2-component-install-code">
              <div className="v2-component-code-topline"><span>Files</span><button type="button" onClick={() => void copyCode(SETUP_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy paths'}</button></div>
              <pre><code>{SETUP_CODE}</code></pre>
            </div>
            <div className="v2-component-manual-note"><strong>Project requirements</strong><span>React, Next.js App Router, browser canvas, the portfolio <code>ThemeProvider</code>, and the theme tokens used by <code>quick-note.css</code>. No additional npm packages are needed.</span></div>
            <div className="v2-component-code-panel v2-component-install-code">
              <div className="v2-component-code-topline"><span>src/app/layout.tsx · Styles</span><button type="button" onClick={() => void copyCode(LAYOUT_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy import'}</button></div>
              <pre><code>{LAYOUT_CODE}</code></pre>
            </div>
          </section>

          <section className="v2-component-doc-section" id="usage">
            <p className="v2-component-index">ADD IT TO A PAGE</p>
            <h2>Usage</h2>
            <p className="v2-component-section-copy">Import the stylesheet once in your root layout and render the composer wherever you want the postcard form to appear. The component manages drawing, paper and ink colors, validation, and the send state.</p>
            <div className="v2-component-code-panel">
              <div className="v2-component-code-topline"><span>ContactPage.tsx · Embed</span><button type="button" onClick={() => void copyCode(USAGE_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy'}</button></div>
              <pre><code>{USAGE_CODE}</code></pre>
            </div>
          </section>

          <section className="v2-component-doc-section" id="delivery">
            <p className="v2-component-index">SERVER &amp; DELIVERY</p>
            <h2>Configure note delivery</h2>
            <p className="v2-component-section-copy">The form sends a PNG and message to <code>/api/quick-note</code>. The route validates the image, applies a per-IP rate limit, and emails the postcard through Resend. Add these variables to your local <code>.env.local</code> and deployment settings:</p>
            <div className="v2-component-code-panel v2-component-install-code">
              <div className="v2-component-code-topline"><span>.env.local · names only</span><button type="button" onClick={() => void copyCode(ENV_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy names'}</button></div>
              <pre><code>{ENV_CODE}</code></pre>
            </div>
            <p className="v2-component-reduced-motion-note">Use a verified Resend sender and a REST-compatible Upstash or Vercel KV database. Keep the real credentials private; the route also expects a valid client IP header from your host. The route imports <code>CONTACT_EMAIL</code> from this portfolio&apos;s socials config; change that import or set your own recipient when adapting the file.</p>
          </section>
        </div>

        <aside className="v2-component-toc" aria-label="On this page">
          <p>On this page</p>
          <a href="#preview-code">Preview &amp; code</a>
          <a href="#preview-code">Full source</a>
          <a href="#installation">What to add</a>
          <a href="#usage">Usage</a>
          <a href="#delivery">Delivery setup</a>
          <div className="v2-component-source-link">Composer · styles · API route</div>
        </aside>
      </div>
    </main>
  );
}
