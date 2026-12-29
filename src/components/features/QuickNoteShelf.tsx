'use client';

import { useEffect, useRef, useState } from 'react';
import { Heart, X } from 'lucide-react';
import dynamic from 'next/dynamic';

const QuickNoteComposer = dynamic(() => import('./QuickNoteComposer'), {
  ssr: false,
  loading: () => <p role="status">Opening your note…</p>,
});

const papers = [
  { id: 'light', name: 'Everyday', message: 'Hello, sunshine!', color: '#fbf8f1', ink: '#211d29', line: 'rgba(33,29,41,.12)' },
  { id: 'lavender', name: 'Daydream', message: 'Keep making things.', color: '#eee4ff', ink: '#282039', line: 'rgba(40,32,57,.13)' },
  { id: 'rose', name: 'A little love', message: 'You made me smile.', color: '#fce4ec', ink: '#38202b', line: 'rgba(56,32,43,.13)' },
  { id: 'mint', name: 'Fresh thought', message: 'Take a tiny break.', color: '#ddf5e8', ink: '#183428', line: 'rgba(24,52,40,.13)' },
  { id: 'sky', name: 'Blue skies', message: 'You have got this!', color: '#dff1ff', ink: '#192c40', line: 'rgba(25,44,64,.13)' },
  { id: 'butter', name: 'Sunny side', message: 'Sending good vibes.', color: '#fff0c2', ink: '#3a2c0e', line: 'rgba(58,44,14,.13)' },
] as const;

export default function QuickNoteShelf({ sectionId = 'quick-note' }: { sectionId?: string | null }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<(typeof papers)[number] | null>(null);

  useEffect(() => {
    if (selected) {
      const dialog = dialogRef.current;
      dialog?.showModal();
      if (dialog) window.dispatchEvent(new CustomEvent('quick-note-dialog-open', { detail: dialog }));
    } else {
      window.dispatchEvent(new Event('quick-note-dialog-close'));
      if (dialogRef.current?.open) dialogRef.current.close();
    }
  }, [selected]);

  return (
    <section id={sectionId ?? undefined} aria-labelledby="quick-note-heading" className="v2-note-shelf v2-fade-up">
      <div className="v2-note-shelf-heading">
        <div>
          <p className="v2-note-eyebrow">Leave a little something</p>
          <h2 id="quick-note-heading">Pick a paper, say hello.</h2>
          <p>Your note opens on its own page. Write a few words or doodle something just for me.</p>
        </div>
        <Heart size={21} strokeWidth={1.5} aria-hidden="true" />
      </div>

      <div className="v2-note-paper-grid" aria-label="Choose a note paper">
        {papers.map((paper, index) => (
          <button
            key={paper.id}
            type="button"
            className={`v2-note-paper v2-note-paper-${index + 1}`}
            style={{ '--note-paper': paper.color, '--note-ink': paper.ink, '--note-line': paper.line } as React.CSSProperties}
            onClick={() => setSelected(paper)}
            aria-label={`Write on ${paper.name} paper`}
            data-puff-control="paper"
          >
            <span className="v2-note-paper-top"><span>TO: JANVI</span><Heart size={14} aria-hidden="true" /></span>
            <span className="v2-note-paper-message">{paper.message}</span>
            <span className="v2-note-paper-name">{paper.name}</span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="v2-note-dialog"
        aria-label="Write a quick note"
        onCancel={() => setSelected(null)}
        onClick={(event) => { if (event.target === dialogRef.current) setSelected(null); }}
      >
        <button type="button" className="v2-note-dialog-close" onClick={() => setSelected(null)} aria-label="Close note composer"><X size={18} /></button>
        {selected && <QuickNoteComposer key={selected.id} initialPaper={selected.id} />}
      </dialog>
    </section>
  );
}
