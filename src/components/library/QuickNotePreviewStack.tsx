import { Heart, PenLine } from 'lucide-react';
import type { CSSProperties } from 'react';

const papers = [
  { color: '#eee4ff', ink: '#282039', message: 'Keep making things.' },
  { color: '#fce4ec', ink: '#38202b', message: 'You made me smile.' },
  { color: '#fff0c2', ink: '#3a2c0e', message: 'Sending good vibes.' },
];

export default function QuickNotePreviewStack() {
  return (
    <div className="v2-quick-note-preview-stack" aria-hidden="true">
      {papers.map((paper, index) => (
        <div
          key={paper.message}
          className={`v2-quick-note-preview-sheet is-sheet-${index + 1}`}
          style={{ '--preview-paper': paper.color, '--preview-ink': paper.ink } as CSSProperties}
        >
          <span>TO: JANVI <Heart size={12} /></span>
          <p>{paper.message}</p>
        </div>
      ))}
      <span className="v2-quick-note-preview-cue"><PenLine size={13} /> Pick paper · write in an overlay</span>
    </div>
  );
}
