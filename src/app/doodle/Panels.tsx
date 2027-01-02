import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Crop, Mail, Maximize, TrainFront } from 'lucide-react';
import portrait from '@/assets/previews/about-portrait.webp';
import lobby from '@/assets/previews/lobby.webp';
import hackathon from '@/assets/previews/hackathon.webp';
import badges from '@/assets/previews/badges.webp';
import certificates from '@/assets/previews/certificates.webp';
import { certifications, education, experience } from '../../data/content';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, X_URL, LEETCODE_URL } from '../../lib/socials';
import { playSound } from '../../lib/sound';

type Turn = { turn: () => void };
const number = (index: number) => String(index+1).padStart(2, '0');

const contribution = certifications.find(item => item.kind === 'code');

export function About({turn}: Turn) {
  const [spin,setSpin] = useState(0);
  return (
    <div className="diary">
      <div className="diary-left grain">
        <figure>
          <Image src={portrait} alt="Janvi working on her laptop" unoptimized/>
          <figcaption>Kanpur, India ♡</figcaption>
        </figure>
        <button className="diary-medal" aria-label="Spin the Kho-Kho bronze medal" onClick={() => {
          setSpin(value => value+1);
          void playSound('chime');
        }}>
          <Image key={spin} src="/medals/bronze-medal.webp" alt="" width={138} height={147}/>
        </button>
        <span className="masking-tape"/>
        <span className="photo-label">that’s me!
          <svg viewBox="0 0 100 60" aria-hidden="true"><path pathLength="1" d="M91 5Q97 41 67 35C33 25 71 5 58 30Q46 52 7 48M22 35L6 48 23 56"/></svg>
        </span>
      </div>
      <article className="diary-right grain">
        <div className="dear">Hi, I’m</div>
        <h2>Janvi Chaturvedi</h2>
        <p>I build backend systems and the interfaces around them, mostly with Django and React. Lately I’ve been exploring AI engineering and system design.</p>
        <p>Off screen, I’m into films, music and Kho-Kho. I won bronze in our inter-branch Kho-Kho tournament.</p>
        <div className="school"><b>BCA · {education[0].period}</b><br/>{education[0].institution}</div>
        <button onClick={turn}>My toolkit <ArrowRight/></button>
      </article>
      <span className="book-ribbon"/>
    </div>
  );
}

export function YearPage() {
  return (
    <article className="year-page grain">
      <span className="masking-tape" aria-hidden="true"/>
      <header>
        <h2>Dear 2026,</h2>
        <time dateTime="2026-12">December ’26</time>
      </header>
      <p>My first internship. My first paycheck. Hackathons, prizes and somehow, <em>me on stage!</em></p>
      <p>I got my first new phone, a laptop and a printer. Yes, the printer gets a mention too.</p>
      <p>And those trips with friends I thought would never happen? We took <em>two.</em></p>
      <p>Last year’s me would hardly believe it. ♡</p>
      <Image src="/images/signature.png" width={112} height={77} alt="Janvi"/>
    </article>
  );
}

const prints = [
  {
    image: lobby, title: 'Arriving at Paytm', sideways: true,
    alt: 'The Paytm office lobby at the AI Hackathon',
    original: '/images/Modern Paytm Hackathon Lobby.png',
  },
  {
    image: badges, title: 'Our team badges',
    alt: 'Participant badges and blue Paytm AI Hackathon lanyards',
    original: '/images/photo_2_event_badges_enhanced.jpg',
  },
  {
    image: hackathon, title: 'Paytm AI Hackathon',
    alt: 'Our workspace facing the Paytm AI Hackathon banner',
    original: '/images/photo_3_hackathon_room_enhanced.jpg',
  },
  {
    image: certificates, title: 'Spectrum 2026',
    alt: 'Spectrum certificates and event passes',
    original: '/images/photo_4_certificates_enhanced.jpg',
  },
];

export function Gallery() {
  const [index,setIndex] = useState(0);
  const [full,setFull] = useState(false);
  const start = useRef<{x: number; y: number} | null>(null);
  const item = prints[index];
  function flip(next: number) {
    if (next === index) return;
    setIndex((next + prints.length) % prints.length);
    void playSound('switch');
  }

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const step = event.key === 'ArrowLeft' ? -1 : 1;
      setIndex(i => (i + step + prints.length) % prints.length);
      void playSound('switch');
    }
    window.addEventListener('keydown',handleKey);
    return () => window.removeEventListener('keydown',handleKey);
  },[]);

  return (
    <div className="film-desk">
      <div className="print-stage" aria-live="polite" onTouchStart={event => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }} onTouchEnd={event => {
        if (!start.current) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.current.x;
        const dy = touch.clientY - start.current.y;
        start.current = null;
        if (Math.abs(dx) > Math.max(36, Math.abs(dy))) flip(index - Math.sign(dx));
      }}>
        <figure className="instant grain">
          <div className="photo-window" data-sideways={item.sideways} data-full={full}>
            <Image key={index} src={item.original} alt={item.alt} width={item.image.width} height={item.image.height}
              sizes="min(88vw, 58dvh, 550px)"
              placeholder="blur" blurDataURL={item.image.blurDataURL} loading="eager" draggable={false}/>
            <button aria-label={full ? 'Fill square' : 'Show full photo'} title={full ? 'Fill square' : 'Show full photo'}
              onClick={() => setFull(!full)}>
              {full ? <Crop/> : <Maximize/>}
            </button>
          </div>
          <figcaption>{item.title} <span>{number(index)} / {number(prints.length-1)}</span></figcaption>
        </figure>
      </div>
      <div className="contact-sheet">
        <button aria-label="Previous photo" onClick={() => flip(index-1)}><ArrowLeft/></button>
        <div className="negatives">
          {prints.map((frame,i) => (
            <button key={frame.title} data-sideways={frame.sideways} aria-pressed={i === index}
              aria-label={'Show '+frame.title} onClick={() => flip(i)}>
              <Image src={frame.image} alt="" unoptimized/>
              <span>{number(i)}</span>
            </button>
          ))}
        </div>
        <button aria-label="Next photo" onClick={() => flip(index+1)}><ArrowRight/></button>
      </div>
    </div>
  );
}

export function Journey() {
  const [index,setIndex] = useState(0);
  const role = experience[index];
  return (
    <div className="rail-wallet" data-route={index}>
      <div className="route-tabs">
        {experience.map((entry,i) => (
          <button key={entry.title} aria-pressed={i === index} aria-label={entry.title}
            onClick={() => {setIndex(i); void playSound('paper');}}>
            {['Ayursh','Open source','LearnAxis'][i]}
          </button>
        ))}
      </div>
      <div className="rail-pass grain" key={index} aria-live="polite">
        <article>
          <header><TrainFront/> Kanpur <span className="rail-line"/> Experience</header>
          <h2>{role.title}</h2>
          <h3>{role.company}</h3>
          <p>{[
            'I built 15+ production REST APIs serving 60,000+ users and integrated Razorpay payments and Delhivery logistics across Django and Flutter apps.',
            'My 6+ merged pull requests include fixes to Zulip’s subscriber list, CircuitVerse’s tag filters and wger’s registration flow and sidebar.',
            role.points[0],
          ][index]}</p>
          <div className="ink-links">
            {index === 1 && contribution && (
              <a href={contribution.href} target="_blank" rel="noreferrer">py-libs #47 <ArrowUpRight/></a>
            )}
            <a href={role.certificate?.href ?? GITHUB_URL} target="_blank" rel="noreferrer">
              {role.certificate ? 'Certificate' : 'GitHub'} <ArrowUpRight/>
            </a>
            <a href={RESUME_URL} target="_blank" rel="noreferrer">Résumé <ArrowUpRight/></a>
          </div>
        </article>
        <div className="stub">
          <b>№ {number(index)}</b>
          <span>{role.period}</span>
          <div className="ticket-stamp" aria-hidden="true">★ J C ★<br/>KANPUR</div>
          <i className="bar-code" aria-hidden="true"/>
        </div>
      </div>
    </div>
  );
}

export function Contact() {
  const [message,setMessage] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setMessage('Copied!');
      void playSound('chime');
    } catch {
      setMessage('Select the email address to copy it.');
    }
  }
  return (
    <div className="stationery">
      <div className="pink-pocket grain" aria-hidden="true"/>
      <article className="airmail grain">
        <div className="postage" aria-hidden="true">
          <div className="flower-stamp">INDIA<span className="bloom sunflower"/></div>
          <svg viewBox="0 0 120 64"><circle cx="31" cy="32" r="29"/><circle cx="31" cy="32" r="25"/>
            <text x="31" y="35">KANPUR</text>
            {[18,28,38,48].map(y => <path key={y} d={'M60 '+y+'q15-7 29 0t30 0'}/>)}
          </svg>
        </div>
        <h2>Say hello!</h2>
        <p>Thanks for stopping by! I’m open to new roles, collaborations and a good conversation.</p>
        <div className="mail-line">
          <a href={'mailto:'+CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
          <button aria-label="Copy email address" onClick={copy}>{message === 'Copied!' ? <Check/> : <Copy/>}</button>
          <small role="status">{message}</small>
        </div>
        <div className="ink-links">
          <a href={'mailto:'+CONTACT_EMAIL}><Mail/> Write an email</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight/></a>
          <a href={X_URL} target="_blank" rel="noreferrer">X ↗</a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={LEETCODE_URL} target="_blank" rel="noreferrer">LeetCode ↗</a>
          <a href={RESUME_URL} target="_blank" rel="noreferrer">Résumé ↗</a>
          <a href="/classic">Classic ↗</a>
        </div>
        <Image src="/images/signature.png" width={112} height={77} alt="Janvi"/>
      </article>
      <div className="envelope-fold" aria-hidden="true"><span>♥</span></div>
    </div>
  );
}
