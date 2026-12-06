'use client';

import { useEffect, useState } from 'react';

interface KeptNote {
  id: string;
  sender: string;
  message: string;
  imageUrl: string;
  featured: boolean;
}

export default function NotesKeptCollection() {
  const [notes, setNotes] = useState<KeptNote[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/notes', { cache: 'no-store' })
      .then((response) => response.ok ? response.json() : null)
      .then((result: { notes?: KeptNote[] } | null) => { if (active) setNotes(result?.notes ?? []); })
      .catch(() => { if (active) setNotes([]); })
      .finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, []);

  if (!loaded || notes.length === 0) return null;

  return (
    <section className="v2-kept-notes" aria-labelledby="v2-kept-notes-heading">
      <div className="v2-kept-notes-heading">
        <div>
          <p className="v2-note-eyebrow">Little things people left behind</p>
          <h2 id="v2-kept-notes-heading">Notes I&apos;ve Kept</h2>
        </div>
        <span>{notes.length} {notes.length === 1 ? 'note' : 'notes'}</span>
      </div>
      <div className="v2-kept-notes-grid">
        {notes.map((note) => (
          <article key={note.id} className={`v2-kept-note${note.featured ? ' is-featured' : ''}`}>
            <img src={note.imageUrl} alt={`Postcard from ${note.sender}`} loading="lazy" />
            <div className="v2-kept-note-copy">
              {note.message && <p>{note.message}</p>}
              <span>— {note.sender}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
