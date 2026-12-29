'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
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
  const sectionRef = useRef<HTMLElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (!('IntersectionObserver' in window)) {
      setNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearViewport(true);
      observer.disconnect();
    }, { rootMargin: '500px 0px' });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="quick-note" className="ct-section ct-notes-section" aria-label="Quick note">
      <RuleFlowers position="top" />
      {nearViewport ? (
        <>
          <QuickNoteShelf sectionId={null} />
          <NotesKeptCollection />
        </>
      ) : <div className="ct-notes-skeleton" aria-hidden="true" />}
    </section>
  );
}
