'use client';

import dynamic from 'next/dynamic';
import { RuleFlowers } from './Flower';

const QuickNoteShelf = dynamic(() => import('../features/QuickNoteShelf'), {
  ssr: false,
  loading: () => <div className="ct-notes-skeleton" aria-hidden="true" />,
});

const NotesKeptCollection = dynamic(
  () => import('../features/NotesKeptCollection'),
  { ssr: false },
);

export default function CuteNotesSection() {
  return (
    <section id="quick-note" className="ct-section ct-notes-section" aria-label="Quick note">
      <RuleFlowers position="top" />
      <QuickNoteShelf sectionId={null} />
      <NotesKeptCollection />
    </section>
  );
}
