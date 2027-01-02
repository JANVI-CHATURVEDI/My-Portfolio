import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { X } from 'lucide-react';
import { playSound } from '../../lib/sound';
import { About, Contact, Journey, Gallery, YearPage } from './Panels';
import Work from './Work';
import Toolkit from './Toolkit';
import Phone from './Phone';
import { notes, OpenNote } from './Marginalia';

export const panels = {
  ...notes,
  phone: {label:'Classic portfolio', book:'phone', delay:0},
  year: {label:'2026 wrap-up', book:'year', delay:0},
  about: {label:'About me', target:'memo', book:'scrapbook', delay:200},
  projects: {label:'Projects', target:'folder', book:'folder', delay:190},
  experience: {label:'Experience', target:'ticket', book:'rail', delay:190},
  toolkit: {label:'Toolkit', target:'palette', book:'toolkit', delay:190},
  gallery: {label:'Gallery', target:'camera', book:'film', delay:150},
  contact: {label:'Contact', target:'mail', book:'letter', delay:295},
} as const;

export type Opening = {
  page: keyof typeof panels;
  source: HTMLElement;
  trigger?: HTMLElement;
};

export default function Notebook({ page, source, trigger, close }: Opening & { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [leaving,setLeaving] = useState(false);
  const [current,setCurrent] = useState(page);
  const [origin] = useState(() => {
    const box = source.getBoundingClientRect();
    return {
      '--from-x': (box.left+box.width/2-innerWidth/2)+'px',
      '--from-y': (box.top+box.height/2-innerHeight/2)+'px',
      '--from-size': Math.min(.65,box.width / Math.min(860,innerWidth*.9)),
    } as CSSProperties;
  });
  const active = panels[current];
  const {book, label} = active;

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  function turn() {
    void playSound('paperSlide');
    setCurrent(current === 'toolkit' ? 'about' : 'toolkit');
    dialog.current?.focus({preventScroll:true});
  }

  function dismiss() {
    if (leaving) return;
    setLeaving(true);
    void playSound('paper');
    const node = dialog.current!;
    const done = () => {
      node.close();
      close();
      (trigger ?? source).focus({preventScroll:true});
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    const exit = node.animate([
      { transform:'none',opacity:1 },
      { transform:'translate(var(--from-x),var(--from-y)) rotate(-6deg) scale(var(--from-size))', opacity:0 }
    ],{duration:270, easing:'cubic-bezier(.45,0,.6,1)', fill:'forwards'});
    exit.onfinish = done;
  }

  return (
    <dialog ref={dialog} data-book={book} style={origin} aria-label={label}
      data-leaving={leaving || undefined}
      onCancel={event => {event.preventDefault(); dismiss();}}
      onClick={event => {if (event.target === event.currentTarget) dismiss();}}>
      <button className="put-away" aria-label="Back to archive" onClick={dismiss}><X/></button>
      {active.book === 'note' && <OpenNote note={active}/>}
      {current === 'year' && <YearPage/>}
      {current === 'phone' && <Phone/>}
      {current === 'about' && <About turn={turn}/>}
      {current === 'projects' && <Work/>}
      {current === 'gallery' && <Gallery/>}
      {current === 'experience' && <Journey/>}
      {current === 'contact' && <Contact/>}
      {current === 'toolkit' && <Toolkit turn={turn}/>}
    </dialog>
  );
}
