'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ArrowUpRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { ClassicPreview, PhoneZipper } from './Phone';
import phone from './phone.png';
import { GITHUB_URL, RESUME_URL } from '../../lib/socials';
import { playSound, setSoundEnabled, soundEnabled, subscribeToSound } from '../../lib/sound';
import Notebook, { panels, type Opening } from './Notebook';
import LocalTime from '../../components/cute/LocalTime';
import { useKeepsakes } from './useKeepsakes';
import { TuckedNote } from './Marginalia';

function StringBows() {
  return (
    <svg className="thread" viewBox="0 0 1000 640" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path className="long-thread" pathLength={1} d="M386 148q28-31 49-50C375 36 395 97 435 98C464 51 491 117 435 98Q459 102 474 99M435 98C527 181 589 122 612 88C642 42 700 85 748 66C725 104 786 156 748 66C812 26 800 110 748 66Q733 73 718 99M748 66C799 38 811 -6 832 6Q866 66 894 -2T942-96"/>
      <path className="short-thread" pathLength={1} d="M356 142l58-19C345 95 381 85 414 123C433 80 471 97 414 123l42-1M414 123Q438 80 404 65C371 47 433 44 404 65Q489 44 450-80"/>
    </svg>
  );
}

function PortfolioPhone({ open }: { open: (source: HTMLElement) => void }) {
  return (
    <button className="scrap portfolio-phone" aria-label="Classic portfolio" aria-haspopup="dialog" onClick={e => open(e.currentTarget)}>
      <Image className="phone-case" src={phone} sizes="(max-width: 700px) 22vw, 12vw" alt="" priority draggable={false}/>
      <span className="phone-glass" aria-hidden="true">
        <ClassicPreview/>
        <PhoneZipper/>
      </span>
      <span className="phone-caption" aria-hidden="true">Classic<br/>portfolio
        <svg viewBox="0 0 80 34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength="1" d="M74 4Q62 31 35 25C12 20 28 3 36 14S20 41 5 13M4 27 5 12 20 15"/>
        </svg>
      </span>
    </button>
  );
}

function Puff({ awake }: { awake: boolean }) {
  return (
    <svg viewBox="0 0 140 94" className="tiny-puff" aria-hidden="true">
      <path fill="#fffdf8" stroke="#2e2623" strokeWidth="2" d="M22 74C-3 73-3 35 20 33Q23 17 39 18C51-3 86-5 98 17Q117 14 121 35C147 42 140 77 117 73Q107 91 91 81Q73 97 54 82Q35 94 22 74Z"/>
      <g fill="#ffacaa"><ellipse cx="42" cy="61" rx="7" ry="4"/><ellipse cx="99" cy="61" rx="7" ry="4"/></g>
      <g stroke="#292328" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M49 39q5-4 10-1M81 38q6-3 10 1M66 60q5 4 9 0"/>
        {awake ? <path d="M49 53q4-10 10 0M81 53q5-10 10 0"/> : <path d="M49 51q5 6 10 0M81 51q5 6 10 0"/>}
      </g>
    </svg>
  );
}

function ArchiveClock() {
  const [awake,setAwake] = useState(false);
  return (
    <div className="archive-clock">
      <button aria-label="Puff" aria-pressed={awake} onClick={() => {
        setAwake(!awake);
        void playSound('puff');
      }}>
        <Puff awake={awake}/>
      </button>
      <span>Kanpur <LocalTime/></span>
    </div>
  );
}

const navigation = ['about','projects','experience','toolkit','photos','contact'] as const;

export default function Profile({ fonts }: { fonts: string }) {
  const [panel, setPanel] = useState<Opening | null>(null);
  const [burst,setBurst] = useState(0);
  const [bloom,setBloom] = useState('');
  const audio = useSyncExternalStore(subscribeToSound, soundEnabled, () => true);
  const opening = useRef<number | undefined>(undefined);
  const { board, changed, reset, events } = useKeepsakes();

  useEffect(() => () => window.clearTimeout(opening.current), []);

  function open(page: Opening['page'], source: HTMLElement, trigger = source) {
    if (opening.current !== undefined || panel) return;
    void playSound(page === 'projects' || page === 'phone' ? 'switch' : 'paperSlide');
    const animated = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animated || !panels[page].delay) {
      setPanel({page,source,trigger});
      return;
    }
    source.dataset.opening = '';
    opening.current = window.setTimeout(() => {
      source.removeAttribute('data-opening');
      opening.current = undefined;
      setPanel({page,source,trigger});
    }, panels[page].delay);
  }

  return (
    <main className={'dm archive ' + fonts}>
      <nav aria-label="Portfolio">
        {navigation.map(page => (
          <button key={page} aria-haspopup="dialog" onClick={e => open(page,
            board.current?.querySelector<HTMLElement>('.scrap.'+panels[page].target) ?? e.currentTarget,
            e.currentTarget
          )}>{panels[page].label}</button>
        ))}
      </nav>
      <div className="spread" ref={board} {...events}
        role="group" aria-label="Keepsakes" aria-describedby="archive-help">
        <StringBows/>
        <PortfolioPhone open={source => open('phone',source)}/>
        <h1>Janvi’s<br/>Archive<span className="sr-only"> — Janvi Chaturvedi, full-stack developer</span></h1>
        <TuckedNote id="book" open={open}/>
        <button className="scrap memo" onClick={e => open('about',e.currentTarget)} aria-label="About Janvi">
          <span className="paper" aria-hidden="true">about me
            <svg viewBox="0 0 115 31"><path d="M4 17Q38 4 80 9L33 19Q63 11 82 14M95 23C65 7 89 0 94 13Q117-5 95 23Z"/></svg>
          </span>
        </button>
        <button className="scrap folder" onClick={e => open('projects',e.currentTarget)} aria-label="Project files" aria-haspopup="dialog">
          <span className="folder-back grain" aria-hidden="true"/>
          <span className="folder-print" aria-hidden="true"/>
          <span className="folder-print" aria-hidden="true"/>
          <span className="folder-front grain" aria-hidden="true"><b>Projects</b><i>★</i><span className="clip"/></span>
        </button>
        <button className="scrap camera" onClick={e => open('photos',e.currentTarget)} aria-label="Event photos" data-tip="Event photos">
          <span className="piece"/>
        </button>
        <button className="scrap mail" onClick={e => open('contact',e.currentTarget)} aria-label="Write to Janvi" data-tip="Get in touch">
          <span className="piece"/>
          <span className="letter" aria-hidden="true">Dear Janvi…</span>
        </button>
        <button className="scrap ticket" onClick={e => open('experience',e.currentTarget)} aria-label="Work experience" data-tip="Experience · 2025–26">
          <span className="piece"/>
        </button>
        <button className="scrap palette" onClick={e => open('toolkit',e.currentTarget)} aria-label="My toolkit" data-tip="My toolkit">
          <span className="piece"/>
        </button>
        <a className="scrap crossword" href={GITHUB_URL} aria-label="GitHub" data-tip="GitHub ↗" target="_blank" rel="noreferrer">
          <span className="piece"/>
        </a>
        <TuckedNote id="anime" open={open}/>
        <a className="scrap album" href={RESUME_URL} aria-label="Résumé" data-tip="Résumé ↗" target="_blank" rel="noreferrer">
          <span className="record"/><span className="piece"/>
        </a>
        <button className="scrap cherries" onClick={() => {setBurst(burst+1); void playSound('chime');}} aria-label="Send up hearts">
          <span className="piece"/>
          {burst > 0 && <span className="hearts" aria-hidden="true" key={burst}>
            <i>♥</i><i>♥</i><i>♥</i><i>♥</i><i>♥</i>
          </span>}
        </button>
        {['buttercup','violets','bud'].map((flower,i) => (
          <button key={flower} className={'scrap '+flower} aria-label={'Scatter '+['yellow petals','violets','blossoms'][i]}
            onClick={() => {setBloom(flower+performance.now()); void playSound('flutter');}}>
            <span className="piece"/>
            {bloom.startsWith(flower) && <span key={bloom} className="petals" aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>}
          </button>
        ))}
        <span className="type-strip">Full-stack developer</span>

      </div>
      <footer className="archive-tools">
        <span id="archive-help" className="sr-only">Select an object to open it. Drag or use the arrow keys to rearrange it.</span>
        <ArchiveClock/>
        <button className="year-link" aria-haspopup="dialog" onClick={e => open('year',e.currentTarget)}>
          2026 wrap-up <ArrowUpRight aria-hidden="true"/>
        </button>
        <div className="small-actions">
          {changed && <button onClick={() => {reset();void playSound('paperSlide');}} aria-label="Tidy up"><RotateCcw/><span>Tidy up</span></button>}
          <button aria-label="Sound" aria-pressed={audio} onClick={() => setSoundEnabled(!audio)}>
            {audio ? <Volume2/> : <VolumeX/>}
          </button>
        </div>
      </footer>
      {panel && <Notebook {...panel} close={() => setPanel(null)}/>}
    </main>
  );
}
