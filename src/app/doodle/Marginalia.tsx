const slip = { book: 'note', delay: 0 } as const;

export const notes = {
  book: {
    ...slip, target: 'memo', label: 'The Alchemist',
    text: 'Santiago went all the way to the pyramids. I keep thinking about the tree he started under.',
    art: <><circle cx="87" cy="18" r="11" fill="#f6ac49"/><path d="M3 54q22-12 39-6t53 1l20-2M28 46 54 12l28 37M54 12l-6 37M75 41l14-15 19 21M89 26l-2 20M15 21v12m-5-6h10M35 9v6m-3-3h6"/></>,
  },
  anime: {
    ...slip, target: 'album', label: 'Demon Slayer',
    text: 'Finished Demon Slayer. I’m absolutely fine. Please don’t ask me about the train.',
    art: <><path d="M3 54h114M10 59l9-5m7 5 8-5m7 5 8-5m7 5 8-5m7 5 8-5m7 5 8-5m7 5 8-5M14 41V21h25v20h7V17h19v24h7V28h33l7 14H71M51 33v-9h8v9zM19 27h14v8H19zM10 42h54M42 17h26M91 28l-2-10h12l-2 10"/><circle cx="22" cy="48" r="5"/><circle cx="53" cy="48" r="5"/><circle cx="80" cy="45" r="8" fill="#fa9d9c"/><circle cx="100" cy="48" r="5"/><path d="M96 12C92 1 80 12 71 6S53 5 52 8"/></>,
  },
} as const;

type Note = (typeof notes)[keyof typeof notes];

function Sketch({ note }: { note: Note }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 64" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5">{note.art}</svg>
  );
}

export function TuckedNote({ id, open }: {
  id: keyof typeof notes;
  open: (id: keyof typeof notes, source: HTMLElement) => void;
}) {
  const note = notes[id];
  return (
    <button className={'tucked '+note.target} aria-label={'Read note: '+note.label} aria-haspopup="dialog"
      onClick={e => open(id, e.currentTarget)}>
      <Sketch note={note}/>
      <span>{note.label}</span>
    </button>
  );
}

export function OpenNote({ note }: { note: Note }) {
  return (
    <article className={'margin-note grain '+note.target}>
      <Sketch note={note}/>
      <h2>{note.label}</h2>
      <p>{note.text}</p>
    </article>
  );
}
