import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { playSound } from '../../lib/sound';
import { files } from './catalog';

const CaseReader = dynamic(() => import('./CaseReader'));
const number = (i: number) => String(i + 1).padStart(2, '0');

export default function Work() {
  const demo = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [reading, setReading] = useState(false);
  const project = files[index];
  const count = files.length;

  function flip(to: number) {
    const next = (to + count) % count;
    if (next === index) return;
    setIndex(next);
    void playSound(to < index ? 'previousPage' : 'nextPage');
  }

  return (
    <>
      <div className="file-desk" onKeyDown={event => {
        if (event.target instanceof HTMLSelectElement) return;
        if (event.key === 'ArrowLeft') flip(index - 1);
        if (event.key === 'ArrowRight') flip(index + 1);
      }}>
        <div className="file-label">Projects <sup>{count}</sup></div>
        <div className="file-cover grain">
          <div className="file-pages">
            <div className="file-index">
              <h2>Selected work</h2>
              <span>INDEX / {count} FILES</span>
              {files.map((item,i) => (
                <button key={item.id} aria-pressed={index === i} onClick={() => flip(i)}>
                  <small>{number(i)}</small> {item.short}
                </button>
              ))}
              <span className="bloom violet" aria-hidden="true"/>
            </div>
            <select aria-label="Choose a project" value={index} onChange={e => flip(Number(e.target.value))}>
              {files.map((item,i) => <option key={item.id} value={i}>{number(i)} / {item.title}</option>)}
            </select>
            <article className="project-slip grain" key={index} aria-live="polite">
              <span className="clip" aria-hidden="true"/>
              <video muted autoPlay loop playsInline poster={project.image} ref={demo} src={project.video}
                aria-label={project.title+' demo'}/>
              <h2>{project.title}</h2>
              <div className="project-tools">{project.tools}</div>
              <p>{project.summary}</p>
              <div className="file-links">
                <button onClick={() => {demo.current?.pause(); setReading(true); void playSound('openPanel');}} aria-haspopup="dialog"><BookOpen/> Details</button>
                <a href={project.live} target="_blank" rel="noreferrer">Live ↗</a>
                <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
                {project.extra && <a href={project.extra.href} target="_blank" rel="noreferrer">{project.extra.label} ↗</a>}
              </div>
            </article>
          </div>
          <div className="file-pager">
            <button aria-label="Previous project" onClick={() => flip(index-1)}><ArrowLeft/></button>
            <span>{number(index)} / {number(count-1)}</span>
            <button aria-label="Next project" onClick={() => flip(index+1)}><ArrowRight/></button>
          </div>
        </div>
      </div>
      {reading && <CaseReader project={project} close={() => {setReading(false); void demo.current?.play().catch(() => {});}}/>}
    </>
  );
}
