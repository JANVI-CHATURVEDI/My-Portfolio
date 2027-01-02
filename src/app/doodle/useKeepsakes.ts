import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type MouseEvent } from 'react';
import { playSound } from '../../lib/sound';

type Point = { x: number; y: number };
type Limits = { left: number; right: number; top: number; bottom: number; radius: number };
type Grab = {
  limits: Limits;
  piece: HTMLElement;
  pointer: number;
  origin: Point;
  start: Point;
  moved: boolean;
};

export function useKeepsakes() {
  const board = useRef<HTMLDivElement>(null);
  const grab = useRef<Grab | null>(null);
  const positions = useRef(new Map<HTMLElement, Point>());
  const cancelClick = useRef(false);
  const layer = useRef(10);
  const [changed, setChanged] = useState(false);

  function limits(piece: HTMLElement): Limits {
    const area = board.current!.getBoundingClientRect();
    const margin = piece.offsetWidth * .54;
    const verticalMargin = Math.max(margin, piece.offsetHeight * .54);
    const archive = board.current!.parentElement!;
    const top = archive.querySelector('nav button:first-child')!.getBoundingClientRect().bottom;
    const lastRow = archive.querySelector('nav button:last-child')!.getBoundingClientRect().top;
    const bottom = lastRow > top ? lastRow : archive.querySelector('footer')!.getBoundingClientRect().top;
    const cx = area.left + piece.offsetLeft;
    const cy = area.top + piece.offsetTop;
    return {
      radius: margin,
      left: margin - cx, right: innerWidth - margin - cx,
      top: top + verticalMargin - cy, bottom: bottom - verticalMargin - cy,
    };
  }

  function place(piece: HTMLElement, x: number, y: number, bounds = limits(piece)) {
    const dx = Math.max(bounds.left, Math.min(bounds.right,x));
    const dy = Math.max(bounds.top, Math.min(bounds.bottom,y));
    positions.current.set(piece,{ x: dx, y: dy });
    piece.toggleAttribute('data-shifted', Math.hypot(dx,dy) > bounds.radius * .7);
    piece.style.setProperty('--dx', dx + 'px');
    piece.style.setProperty('--dy', dy + 'px');
  }

  function lift(piece: HTMLElement) {
    piece.style.zIndex = String(++layer.current);
    setChanged(true);
    void playSound('paper');
  }

  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0 || grab.current) return;
    cancelClick.current = false;
    const target = e.target as Element;
    if (target.closest('.phone-glass')) return;
    const piece = target.closest<HTMLElement>('.scrap');
    if (!piece) return;
    (target.closest('.phone-shell') ?? piece).setPointerCapture(e.pointerId);
    grab.current = {
      piece, limits:limits(piece), pointer: e.pointerId, moved: false,
      origin: positions.current.get(piece) ?? { x:0, y:0 },
      start: { x: e.clientX, y:e.clientY },
    };
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const active = grab.current;
    if (!active) {
      if (e.pointerType !== 'mouse') return;
      e.currentTarget.style.setProperty('--mx', String(e.clientX / innerWidth - .5));
      e.currentTarget.style.setProperty('--my', String(e.clientY / innerHeight - .5));
      return;
    }
    if (active.pointer !== e.pointerId) return;
    const dx = e.clientX - active.start.x;
    const dy = e.clientY - active.start.y;
    if (!active.moved) {
      if (Math.hypot(dx, dy) < 7) return;
      active.moved = true;
      lift(active.piece);
      active.piece.dataset.held = '';
    }
    const prior = positions.current.get(active.piece) ?? active.origin;
    const x = active.origin.x + dx;
    active.piece.style.setProperty('--lean', Math.max(-10, Math.min(10,(x-prior.x)*.6)) + 'deg');
    place(active.piece, x, active.origin.y + dy,active.limits);
  }

  function finish(e: PointerEvent<HTMLDivElement>) {
    const active = grab.current;
    if (!active || active.pointer !== e.pointerId) return;
    grab.current = null;
    if (!active.moved) return;
    cancelClick.current = true;
    const { piece } = active;
    piece.removeAttribute('data-held');
    piece.style.removeProperty('--lean');
    void playSound('settle');
  }

  function preventDragClick(e: MouseEvent<HTMLDivElement>) {
    if (cancelClick.current && e.detail !== 0) {
      e.preventDefault();
      e.stopPropagation();
    }
    cancelClick.current = false;
  }

  function nudge(e: KeyboardEvent<HTMLDivElement>) {
    if ((e.target as Element).closest('.phone-glass')) return;
    const piece = (e.target as Element).closest<HTMLElement>('.scrap');
    if (!piece || !['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const {x,y} = positions.current.get(piece) ?? {x:0, y:0};
    const step = e.shiftKey ? 8 : piece.offsetWidth * .42;
    if (!e.repeat) lift(piece);
    place(piece, x + (e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0),
      y + (e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0));
  }

  function reset() {
    grab.current = null;
    positions.current.forEach((_, piece) => {
      piece.style.removeProperty('--dx');
      piece.style.removeProperty('--dy');
      piece.style.removeProperty('--lean');
      piece.style.removeProperty('z-index');
      piece.removeAttribute('data-held');
      piece.removeAttribute('data-shifted');
    });
    positions.current.clear();
    layer.current = 10;
    setChanged(false);
  }

  useEffect(() => {
    const resize = () => {
      if (grab.current) grab.current.limits = limits(grab.current.piece);
      positions.current.forEach(({ x,y }, piece) => place(piece, x, y));
    };
    window.addEventListener('resize',resize);
    return () => window.removeEventListener('resize',resize);
  }, []);

  return {
    changed, reset, board,
    events: {
      onPointerDown:start, onPointerMove:move, onPointerUp:finish,
      onPointerCancel:finish, onLostPointerCapture:finish,
      onKeyDown:nudge, onClickCapture:preventDragClick,
      onDragStart:(e: MouseEvent<HTMLDivElement>) => e.preventDefault(),
    },
  };
}
