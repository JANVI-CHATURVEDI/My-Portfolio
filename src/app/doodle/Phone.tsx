import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createZipper, phonePose } from '../../components/zipper';
import { playSound } from '../../lib/sound';
import phone from './phone.png';

const initialOpening = .63;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

function PhoneZipper({ inline, opening, onChange }: {
  inline: boolean;
  opening: number;
  onChange: (value: number) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const render = useRef<ReturnType<typeof createZipper> | null>(null);
  const drag = useRef<{ id: number; y: number; travel: number; value: number } | null>(null);
  const moved = useRef(false);
  const frame = useRef(0);

  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext('2d');
    if (!ctx || !window.Path2D) return;
    const font = getComputedStyle(node).getPropertyValue('--font-friendly') || 'sans-serif';
    ctx.setTransform(2,0,0,2,0,0);
    render.current = createZipper(ctx, false, 'cursive', font, inline ? 'mini' : 'large');
    return () => cancelAnimationFrame(frame.current);
  }, [inline]);

  useEffect(() => {
    const node = canvas.current!;
    const paint = () => render.current?.(opening, node.width / 2, node.height / 2);
    paint();
    if (document.fonts.status === 'loading') {
      document.fonts.addEventListener('loadingdone', paint);
      return () => document.fonts.removeEventListener('loadingdone', paint);
    }
  }, [opening, inline]);

  function toggle() {
    cancelAnimationFrame(frame.current);
    void playSound('paperSlide');
    const target = opening === 1 ? 0 : 1;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return onChange(target);
    const start = performance.now();
    const tick = (now: number) => {
      const t = clamp((now - start) / 400);
      onChange(opening + (target - opening) * t * t * (3 - 2 * t));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }

  return (
    <button className="phone-pull" role="slider" aria-label="Portfolio zipper" aria-orientation="vertical"
      aria-valuenow={Math.round(opening * 100)} aria-valuetext={Math.round(opening * 100) + '% open'}
      onClick={e => { if (!moved.current || e.detail === 0) toggle(); }}
      onKeyDown={e => {
        const keys: Record<string, number> = {
          ArrowUp:opening - .05, ArrowDown:opening + .05, ArrowLeft:opening - .05,
          ArrowRight:opening + .05, Home:0, End:1,
        };
        if (!(e.key in keys)) return;
        e.preventDefault();
        cancelAnimationFrame(frame.current);
        onChange(clamp(keys[e.key]));
      }}
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return;
        cancelAnimationFrame(frame.current);
        e.currentTarget.setPointerCapture(e.pointerId);
        const height = e.currentTarget.getBoundingClientRect().height;
        const travel = height * (phonePose(1).center - phonePose(0).center);
        drag.current = { id:e.pointerId, y:e.clientY, travel, value:opening };
        moved.current = false;
      }}
      onPointerMove={e => {
        const prev = drag.current;
        if (!prev || prev.id !== e.pointerId) return;
        const delta = e.clientY - prev.y;
        if (!moved.current && Math.abs(delta) < 2) return;
        if (!moved.current) void playSound('paperSlide');
        moved.current = true;
        prev.value = clamp(prev.value + delta / prev.travel);
        prev.y = e.clientY;
        onChange(prev.value);
      }}
      onLostPointerCapture={() => { drag.current = null; }}>
      <canvas className="phone-zip" ref={canvas} width={760} height={1600} aria-hidden="true"/>
      {!inline && opening === initialOpening && <span>Drag me
        <svg viewBox="0 0 80 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 7Q32 42 75 6M58 5l18 0-7 16"/>
        </svg>
      </span>}
    </button>
  );
}

export function PhoneScreen({ inline = false }: { inline?: boolean }) {
  const [opening,setOpening] = useState(initialOpening);
  const { center, depth } = phonePose(opening);
  const visible = Math.max(0, center - depth);
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const node = frame.current!;
    const screen = node.parentElement!;
    const fit = () => {
      const scale = Math.min(1, screen.clientWidth / 320);
      node.style.width = Math.max(320, screen.clientWidth) + 'px';
      node.style.height = screen.clientHeight / scale + 'px';
      node.style.transform = 'scale(' + scale + ')';
    };
    fit();
    const resize = new ResizeObserver(fit);
    resize.observe(screen);
    return () => resize.disconnect();
  }, []);

  return (
    <div className="phone-glass" style={{
      '--zip-edge': (center - depth) * 100 + '%',
      '--zip-center': center * 100 + '%',
    } as CSSProperties}>
      <div className="phone-viewport">
        <iframe ref={frame} tabIndex={visible < .1 ? -1 : undefined} src="/classic" title="Janvi’s classic portfolio"
          data-phone={inline ? 'mini' : 'large'}/>
      </div>
      <PhoneZipper inline={inline} opening={opening} onChange={setOpening}/>
    </div>
  );
}

export default function Phone() {
  return (
    <>
      <a className="phone-expand" href="/classic">Open full page <ArrowUpRight/></a>
      <div className="phone-body">
        <PhoneScreen/>
        <Image src={phone} alt="" className="phone-case" priority sizes="min(66dvh, 125vw)" draggable={false}/>
      </div>
    </>
  );
}
