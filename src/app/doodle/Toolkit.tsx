import { useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Boxes, CloudSun, Database, Globe2, Plug, Theater, Truck } from 'lucide-react';
import { SiNeon, SiOpenstreetmap, SiSupabase, SiVitest, SiWikipedia } from 'react-icons/si';
import PreviewImage from '../../components/PreviewImage';
import { getTechIcon } from '../../data/techIcons';
import { playSound } from '../../lib/sound';
import { files, stackLayers } from './catalog';
import Sticker from './Stickers';

const extraIcons = new Map([
  ['Neon', SiNeon], ['OpenStreetMap', SiOpenstreetmap], ['Supabase', SiSupabase],
  ['Vitest', SiVitest], ['Wikipedia API', SiWikipedia],
]);
const symbols: Record<string, typeof Boxes> = {
  'REST APIs': Globe2, 'Delhivery': Truck, 'IndexedDB': Database,
  Playwright: Theater, 'Open-Meteo': CloudSun, 'Sarvam AI': Plug,
};
const aliases: Record<string,string> = { 'Gemini API':'Gemini AI', Razorpay:'Razorpay API' };

function Skill({name}: { name: string }) {
  const tech = getTechIcon(aliases[name] ?? name);
  const Icon = tech?.icon ?? extraIcons.get(name) ?? symbols[name] ?? Boxes;
  return <li><Icon color={tech?.colorLight ?? '#41585d'} aria-hidden="true"/><span>{name}</span></li>;
}

const angles = [-8,5,9,7,-7,-9,-5,8];

export default function Toolkit({turn}: { turn: () => void }) {
  const [index,setIndex] = useState(0);
  const layer = stackLayers[index];
  const project = files.find(file => file.id === layer.projectId);

  function pick(next: number) {
    if (next === index) return;
    setIndex((next + stackLayers.length) % stackLayers.length);
    void playSound('ink');
  }

  return (
    <div className="tool-book">
      <section className="sticker-page grain" aria-label="Toolkit categories">
        <header>
          <span className="bloom oils" aria-hidden="true"/>
          <h2>My toolkit</h2>
          <span className="pick-hint">pick a sticker!
            <svg viewBox="0 0 53 42" aria-hidden="true"><path pathLength="1" d="M3 4C24 4 29 33 13 23S49 7 42 37L35 29M42 37L50 29"/></svg>
          </span>
        </header>
        <div className="sticker-sheet">
          {stackLayers.map((entry,i) => (
            <button key={entry.title} aria-pressed={i === index} onClick={() => pick(i)}
              style={{ '--slant':angles[i]+'deg', '--order':i } as CSSProperties}>
              <Sticker index={i}/>
              <span>{entry.title}</span>
              {index === i && <svg className="sticker-ring" viewBox="0 0 144 130" aria-hidden="true">
                <path pathLength="1" d="M105 12C44-6-4 40 8 87C22 142 141 120 136 59C130 4 52-6 25 29"/>
              </svg>}
            </button>
          ))}
          <button className="about-print" onClick={turn}>
            <PreviewImage src="/images/about-portrait.jpg" alt="" width={90} height={110}/>
            <span>About me <ArrowUpRight/></span>
          </button>
        </div>
      </section>
      <div className="spiral" aria-hidden="true">
        {Array.from({length:12},(_,i) => <i key={i}/>)}
      </div>
      <section className="skills-page grain" aria-label="Tools and examples">
        <div className="page-controls">
          <button aria-label="Previous category" onClick={() => pick(index-1)}><ArrowLeft/></button>
          <span>{String(index+1).padStart(2,'0')} / {String(stackLayers.length).padStart(2,'0')}</span>
          <button aria-label="Next category" onClick={() => pick(index+1)}><ArrowRight/></button>
        </div>
        <div className="tool-copy" aria-live="polite" aria-atomic="true">
          <div key={index} className="tool-entry">
            <h3>{layer.note}</h3>
            <ul data-paired={layer.skills.length > 5} data-short={layer.skills.length < 4}>
              {layer.skills.map(name => <Skill key={name} name={name}/>)}
            </ul>
            <a className="work-example" href={project ? project.detailHref ?? project.live : '/classic#experience'}
              target="_blank" rel="noreferrer">
              <span className="example-text">
                <strong>{project?.short ?? 'Ayursh'} <ArrowUpRight/></strong>
                {layer.example}
              </span>
              <span className="example-print">
                <PreviewImage src={project?.image ?? '/images/about-portrait.jpg'} alt="" width={250} height={150} unoptimized/>
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
