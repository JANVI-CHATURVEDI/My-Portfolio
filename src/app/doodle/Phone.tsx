import Image from 'next/image';
import { ArrowUpRight, Folder, Images, Mail } from 'lucide-react';
import CoastScene from '../../components/cute/CoastScene';
import { useEffect, useRef, useState } from 'react';
import { createZipper } from '../../components/zipper';
import { playSound } from '../../lib/sound';
import phone from './phone.png';

const halfway = 1.69;
const unzipped = 3.12;

export function ClassicPreview() {
  return (
    <span className="classic-preview" aria-hidden="true">
      <CoastScene railway/>
      <span className="preview-nav"><span className="ct-logo-mark"/><Folder/><Images/><Mail/></span>
      <span className="preview-name">Janvi<br/>Chaturvedi</span>
    </span>
  );
}

export function PhoneZipper({ onOpen }: { onOpen?: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const render = useRef<((time: number) => void) | null>(null);
  const startY = useRef<number | undefined>(undefined);
  const time = useRef(onOpen ? halfway : 1.77);
  const frame = useRef(0);

  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext('2d');
    if (!ctx || !window.Path2D) return;
    const font = getComputedStyle(node).getPropertyValue('--font-friendly') || 'sans-serif';
    const ratio = node.width / 380;
    ctx.setTransform(ratio,0,0,ratio,0,0);
    const draw = createZipper(ctx, false, 'cursive', font, true);
    render.current = t => draw(t,380,800);
    render.current(time.current);
    let active = true;
    document.fonts.ready.then(() => {
      if (active) render.current?.(time.current);
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame.current);
    };
  }, []);

  function release() {
    if (!onOpen || frame.current) return;
    void playSound('paperSlide');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !render.current) return onOpen();
    canvas.current?.parentElement?.style.setProperty('--hint', '0');
    const start = performance.now();
    const from = time.current;
    const tick = (now: number) => {
      time.current = Math.min(unzipped, from + (now - start) / 640);
      render.current?.(time.current);
      if (time.current < unzipped) frame.current = requestAnimationFrame(tick);
      else onOpen();
    };
    frame.current = requestAnimationFrame(tick);
  }

  const teeth = <canvas className="phone-zip" ref={canvas} width={onOpen ? 760 : 380} height={onOpen ? 1600 : 800} aria-hidden="true"/>;
  if (!onOpen) return teeth;
  return (
    <button className="phone-pull" aria-label="Unzip classic portfolio" onClick={release}
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0 || frame.current) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        startY.current = e.clientY;
      }}
      onPointerMove={e => {
        if (!e.isPrimary || startY.current === undefined || frame.current) return;
        const offset = (e.clientY - startY.current) / e.currentTarget.clientHeight;
        time.current = halfway + Math.max(0,Math.min(.65,offset * 1.15));
        render.current?.(time.current);
        e.currentTarget.style.setProperty('--hint', String(Math.max(0,1-offset*12)));
      }}
      onLostPointerCapture={() => {
        startY.current = undefined;
        if (time.current > halfway) release();
      }}>
      {teeth}
      <span>Pull down
        <svg viewBox="0 0 80 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 7Q32 42 75 6M58 5l18 0-7 16"/>
        </svg>
      </span>
    </button>
  );
}

export default function Phone() {
  const [open,setOpen] = useState(false);
  const [ready,setReady] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const node = frame.current!;
    const screen = node.parentElement!;
    const resize = new ResizeObserver(() => {
      const scale = Math.min(1,screen.clientWidth / 360);
      node.style.width = screen.clientWidth / scale + 'px';
      node.style.height = screen.clientHeight / scale + 'px';
      node.style.transform = 'scale(' + scale + ')';
    });
    resize.observe(screen);
    return () => resize.disconnect();
  }, []);

  return (
    <>
      <a className="phone-expand" href="/classic">Open full page <ArrowUpRight/></a>
      <div className="phone-body">
        <Image src={phone} alt="" className="phone-case" priority sizes="min(66dvh, 125vw)" draggable={false}/>
        <div className="phone-glass">
          {!ready && !open && <ClassicPreview/>}
          <iframe src="/classic" onLoad={() => setReady(true)} style={{opacity: ready || open ? 1 : 0}} title="Janvi’s classic portfolio" ref={frame} tabIndex={open ? 0 : -1} aria-hidden={!open}/>
          {!open && <PhoneZipper onOpen={() => {
            setOpen(true);
            frame.current?.focus({preventScroll:true});
          }}/>}
        </div>
      </div>
    </>
  );
}
