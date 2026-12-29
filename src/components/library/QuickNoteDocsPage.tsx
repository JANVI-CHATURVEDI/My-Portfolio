'use client';

import { useState } from 'react';
import { Check, ChevronRight, Copy, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import QuickNotePreviewStack from './QuickNotePreviewStack';
import { RuleFlowers } from '../cute/Flower';

const USAGE_CODE = `import QuickNoteShelf from '@/components/features/QuickNoteShelf';

export default function HomePage() {
  return (
    <QuickNoteShelf />
  );
}`;

type SourceKey = 'shelf' | 'composer' | 'collection' | 'styles' | 'api' | 'publicApi' | 'database' | 'requestBody' | 'schema' | 'admin' | 'adminApi' | 'adminSession';
type Sources = Record<SourceKey, string>;
const SOURCE_FILES: { key: SourceKey; label: string }[] = [
  { key: 'shelf', label: 'QuickNoteShelf.tsx' },
  { key: 'composer', label: 'QuickNoteComposer.tsx' },
  { key: 'collection', label: 'NotesKeptCollection.tsx' },
  { key: 'styles', label: 'quick-note.css' },
  { key: 'api', label: 'route.ts · submit' },
  { key: 'publicApi', label: 'route.ts · public list' },
  { key: 'database', label: 'notes-database.ts' },
  { key: 'requestBody', label: 'request-body.ts' },
  { key: 'schema', label: 'notes-schema.sql' },
  { key: 'admin', label: 'NotesAdmin.tsx' },
  { key: 'adminApi', label: 'route.ts · admin' },
  { key: 'adminSession', label: 'route.ts · session' },
];

const SETUP_CODE = `src/components/features/QuickNoteShelf.tsx
src/components/features/QuickNoteComposer.tsx
src/components/features/NotesKeptCollection.tsx
src/components/features/quick-note.css
src/app/api/quick-note/route.ts
src/app/api/notes/route.ts
src/lib/notes-database.ts
src/lib/request-body.ts
supabase/notes-schema.sql
src/components/features/NotesAdmin.tsx
src/app/api/admin/notes/route.ts
src/app/api/admin/notes/session/route.ts`;

const LAYOUT_CODE = `import '../components/features/quick-note.css';`;

const ENV_CODE = `SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SECRET_KEY=sb_secret_server_only_key
NOTES_ADMIN_PASSWORD=long_unique_password
NOTES_ADMIN_SECRET=random_session_signing_secret

RESEND_API_KEY=re_your_api_key
RESEND_FROM_EMAIL=verified_sender@your-domain.com`;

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
        <RuleFlowers position="bottom" />
        <div className="v2-component-breadcrumb">
          <Link href="/components">Components</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span>Quick note</span>
        </div>
        <h1>Quick note</h1>
        <p>A paper picker that opens a postcard composer overlay. Notes are stored privately, with optional consent and admin approval before public display.</p>
      </header>

      <div className="v2-component-doc-layout">
        <div className="v2-component-doc-content">
          <section className="v2-component-doc-section" id="preview-code">
            <div className="v2-component-preview-toolbar">
              <div className="v2-component-doc-tabs" role="tablist" aria-label="Component view">
                <button type="button" role="tab" data-puff-control="code-preview" aria-selected={tab === 'preview'} onClick={() => setTab('preview')}>Preview</button>
                <button type="button" role="tab" data-puff-control="code-tab" aria-selected={tab === 'code'} onClick={() => setTab('code')}>Full source</button>
              </div>
              <Link className="v2-component-icon-button" href="/#quick-note"><ExternalLink size={13} /> Try it live</Link>
            </div>

            {tab === 'preview' ? (
              <div className="v2-component-live-preview">
                <div className="v2-quick-note-doc-stage"><QuickNotePreviewStack /></div>
                <p className="v2-quick-note-doc-caption">Choose a paper, then write or doodle in the overlay. Notes stay private unless the sender opts in and you approve them.</p>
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
                <div className="v2-component-code-topline"><span>{SOURCE_FILES.find((file) => file.key === sourceFile)?.label} · Full source</span><button type="button" data-puff-control="copy-code" onClick={() => void copyCode(sources[sourceFile])}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy file'}</button></div>
                <pre className="v2-component-full-source"><code>{sources[sourceFile]}</code></pre>
              </div>
            )}
          </section>

          <section className="v2-component-doc-section" id="installation">
            <RuleFlowers position="top" />
            <p className="v2-component-index">GETTING STARTED</p>
            <h2>What to add</h2>
            <p className="v2-component-section-copy">The source tabs include the paper picker, composer, public collection, admin review, API routes, database helper, and schema. Add the stylesheet import to your root layout, then place the picker where it belongs on the home page.</p>
            <div className="v2-component-code-panel v2-component-install-code">
              <div className="v2-component-code-topline"><span>Files</span><button type="button" data-puff-control="copy-code" onClick={() => void copyCode(SETUP_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy paths'}</button></div>
              <pre><code>{SETUP_CODE}</code></pre>
            </div>
            <div className="v2-component-manual-note"><strong>Project requirements</strong><span>React, Next.js App Router, browser canvas, the portfolio <code>ThemeProvider</code>, and the theme tokens used by <code>quick-note.css</code>. No additional npm packages are needed.</span></div>
            <div className="v2-component-code-panel v2-component-install-code">
              <div className="v2-component-code-topline"><span>src/app/layout.tsx · Styles</span><button type="button" data-puff-control="copy-code" onClick={() => void copyCode(LAYOUT_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy import'}</button></div>
              <pre><code>{LAYOUT_CODE}</code></pre>
            </div>
          </section>

          <section className="v2-component-doc-section" id="usage">
            <RuleFlowers position="top" />
            <p className="v2-component-index">ADD IT TO A PAGE</p>
            <h2>Usage</h2>
            <p className="v2-component-section-copy">Render the paper picker below your projects. Visitors choose a design, and the writing and doodling tools open in an overlay.</p>
            <div className="v2-component-code-panel">
              <div className="v2-component-code-topline"><span>HomePage.tsx · Embed</span><button type="button" data-puff-control="copy-code" onClick={() => void copyCode(USAGE_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy'}</button></div>
              <pre><code>{USAGE_CODE}</code></pre>
            </div>
          </section>

          <section className="v2-component-doc-section" id="delivery">
            <RuleFlowers position="top" />
            <p className="v2-component-index">SERVER &amp; DELIVERY</p>
            <h2>Configure note storage</h2>
            <p className="v2-component-section-copy">The form stores postcards privately in Supabase. Run <code>supabase/notes-schema.sql</code> in its SQL Editor. Add the Supabase and admin values to your server environment; optional Resend values send an email notification after a note is saved.</p>
            <div className="v2-component-code-panel v2-component-install-code">
              <div className="v2-component-code-topline"><span>.env.local · names only</span><button type="button" data-puff-control="copy-code" onClick={() => void copyCode(ENV_CODE)}>{copied ? <Check size={13} /> : <Copy size={13} />}{copied ? 'Copied' : 'Copy names'}</button></div>
              <pre><code>{ENV_CODE}</code></pre>
            </div>
            <p className="v2-component-reduced-motion-note">Keep the Supabase secret key server-only. Notes appear in “Notes I&apos;ve Kept” only when the sender opted in, you approved them, and the collection is switched on at <code>/admin/notes</code>. Submissions are limited to four per IP hash per hour.</p>
          </section>
        </div>

        <aside className="v2-component-toc" aria-label="On this page">
          <p>On this page</p>
          <a href="#preview-code">Preview &amp; code</a>
          <a href="#preview-code">Full source</a>
          <a href="#installation">What to add</a>
          <a href="#usage">Usage</a>
          <a href="#delivery">Storage &amp; email</a>
          <div className="v2-component-source-link">Picker · composer · moderation · storage</div>
        </aside>
      </div>
    </main>
  );
}
