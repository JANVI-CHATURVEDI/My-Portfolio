import Image from 'next/image';
import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createZipper, phonePose } from '../../components/zipper';
import { playSound } from '../../lib/sound';
import phone from './phone.png';

const initialOpening = .63;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

function PhoneZipper({ onLift, opening, onChange, onDrag }: {
  onLift?: () => void;
  opening: number;
  onChange: (value: number) => void;
  onDrag: (active: boolean) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const render = useRef<ReturnType<typeof createZipper> | null>(null);
  const inline = Boolean(onLift);
  const drag = useRef<{ id: number; start: number; y: number; travel: number; value: number } | null>(null);
  const moved = useRef(false);
  const frame = useRef(0);

  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext('2d');
    if (!ctx || !window.Path2D) return;
    const font = getComputedStyle(node).getPropertyValue('--font-friendly') || 'sans-serif';
    ctx.setTransform(2,0,0,2,0,0);
    render.current = createZipper(ctx, false, 'cursive', font, inline ? 'mini' : 'large');
  }, [inline]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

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
    void playSound('zip');
    const target = opening === 1 ? 0 : 1;
    if (target === 1) onLift?.();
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
        const next = clamp(keys[e.key]);
        if (next !== opening && !e.repeat) void playSound('zip');
        if (next > opening) onLift?.();
        onChange(next);
      }}
      onPointerDown={e => {
        if (!e.isPrimary || e.button !== 0) return;
        cancelAnimationFrame(frame.current);
        e.currentTarget.setPointerCapture(e.pointerId);
        onDrag(true);
        const height = e.currentTarget.getBoundingClientRect().height;
        const travel = height * (phonePose(1).center - phonePose(0).center);
        drag.current = { id:e.pointerId, start:e.clientY, y:e.clientY, travel, value:opening };
        moved.current = false;
      }}
      onPointerMove={e => {
        const prev = drag.current;
        if (!prev || prev.id !== e.pointerId) return;
        const delta = e.clientY - prev.y;
        if (!moved.current && Math.abs(delta) < 2) return;
        if (!moved.current) void playSound('zip');
        moved.current = true;
        prev.value = clamp(prev.value + delta / prev.travel);
        prev.y = e.clientY;
        onChange(prev.value);
        if (e.clientY - prev.start >= 4) onLift?.();
      }}
      onPointerUp={() => {
        const pull = drag.current;
        if (pull && pull.y > pull.start && pull.value >= .94) onChange(1);
      }}
      onLostPointerCapture={() => {
        drag.current = null;
        onDrag(false);
      }}>
      <canvas className="phone-zip" ref={canvas} width={760} height={1600} aria-hidden="true"/>
      {!inline && opening === initialOpening && <span>Drag me
        <svg viewBox="0 0 80 30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 7Q32 42 75 6M58 5l18 0-7 16"/>
        </svg>
      </span>}
    </button>
  );
}

function PhoneScreen({ onLift }: { onLift?: () => void }) {
  const [opening,setOpening] = useState(initialOpening);
  const [dragging,setDragging] = useState(false);
  const unzipped = !onLift && opening === 1 && !dragging;
  const { center, depth } = phonePose(opening);
  const visible = Math.max(0, center - depth);
  const frame = useRef<HTMLIFrameElement>(null);
  const size = onLift ? 'mini' : 'large';
  useEffect(() => {
    if (size === 'mini') setOpening(initialOpening);
    const node = frame.current!;
    const screen = node.parentElement!;
    const fit = () => {
      const scale = Math.min(1, screen.clientWidth / 320);
      node.style.width = Math.max(320, screen.clientWidth) + 'px';
      node.style.height = screen.clientHeight / scale + 'px';
      node.style.transform = 'scale(' + scale + ')';
    };
    const doc = node.contentDocument;
    const view = doc?.defaultView;
    const anchor = view && view.scrollY > 0 ? doc.elementFromPoint(view.innerWidth / 2, 4) : null;
    const top = anchor?.getBoundingClientRect().top;
    if (doc) doc.documentElement.dataset.phone = size;
    fit();
    if (anchor && top !== undefined) {
      view?.scrollBy({ top:anchor.getBoundingClientRect().top - top, behavior:'instant' });
    }
    const resize = new ResizeObserver(fit);
    resize.observe(screen);
    return () => resize.disconnect();
  }, [size]);

  return (
    <div className="phone-glass" data-unzipped={unzipped || undefined} style={{
      '--zip-edge': (center - depth) * 100 + '%',
      '--zip-center': center * 100 + '%',
    } as CSSProperties}>
      <div className="phone-viewport">
        <iframe ref={frame} tabIndex={visible < .1 ? -1 : undefined} src="/classic" title="Janvi’s classic portfolio"
          data-phone={size}/>
      </div>
      <PhoneZipper onLift={onLift} opening={opening} onChange={setOpening} onDrag={setDragging}/>
    </div>
  );
}

export default function Phone() {
  const dialog = useRef<HTMLDialogElement>(null);
  const shell = useRef<HTMLButtonElement>(null);
  const [raised,setRaised] = useState(false);

  function lift() {
    const node = dialog.current!;
    if (node.matches(':modal')) return;
    const box = node.getBoundingClientRect();
    node.style.setProperty('--from-x', (box.left + box.width / 2 - innerWidth / 2) + 'px');
    node.style.setProperty('--from-y', (box.top + box.height / 2 - innerHeight / 2) + 'px');
    node.close();
    node.showModal();
    node.style.setProperty('--from-size', String(box.height / node.offsetHeight));
    setRaised(true);
  }

  function dismiss() {
    const node = dialog.current!;
    if (node.hasAttribute('data-leaving')) return;
    void playSound('closePanel');
    const finish = () => {
      node.close();
      node.removeAttribute('data-leaving');
      node.show();
      setRaised(false);
      shell.current?.focus({preventScroll:true});
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
    node.dataset.leaving = '';
    node.animate([
      { transform:'none' },
      { transform:'translate(var(--from-x),var(--from-y)) rotate(11deg) scale(var(--from-size))' },
    ],{ duration:270, easing:'cubic-bezier(.45,0,.6,1)' }).onfinish = finish;
  }

  return (
    <div className="scrap portfolio-phone">
      <button ref={shell} className="phone-shell" aria-label="Classic portfolio" aria-haspopup="dialog" onClick={() => {
        void playSound('phone');
        lift();
      }}>
        <span className="phone-caption" aria-hidden="true">Classic<br/>portfolio
          <svg viewBox="0 0 80 34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path pathLength="1" d="M74 4Q62 31 35 25C12 20 28 3 36 14S20 41 5 13M4 27 5 12 20 15"/>
          </svg>
        </span>
      </button>
      <dialog open ref={dialog} data-book="phone" aria-label="Classic portfolio"
        onPointerDown={e => e.stopPropagation()}
        onCancel={e => { e.preventDefault(); dismiss(); }}
        onClick={e => { if (raised && e.target === e.currentTarget) dismiss(); }}>
        <button className="put-away" aria-label="Back to archive" onClick={dismiss}><X/></button>
        <a className="phone-expand" href="/classic">Open full page <ArrowUpRight/></a>
        <div className="phone-body">
          <PhoneScreen onLift={raised ? undefined : lift}/>
          <Image src={phone} alt="" className="phone-case" priority
            sizes={raised ? 'min(66dvh, 125vw)' : '(max-width: 700px) 22vw, 12vw'} draggable={false}/>
        </div>
      </dialog>
    </div>
  );
}
