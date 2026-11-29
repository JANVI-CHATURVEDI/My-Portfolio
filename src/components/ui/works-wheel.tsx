"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { lockScroll } from "@/utils/scroll";
export interface WorksWheelItem {
    title: string;
    image: string;
    href?: string;
    target?: "_blank" | "_self";
}
export interface WorksWheelProps extends Omit<React.ComponentPropsWithoutRef<"section">, "children"> {
    items: WorksWheelItem[];
    label?: string;
    center?: React.ReactNode;
    action?: string;
    ariaLabel?: string;
    valueRef?: React.MutableRefObject<number>;
    scrollDriven?: boolean;
    onPick?: (index: number) => void;
    onActiveChange?: (index: number) => void;
}
const CARD_H = 0.54;
const CARD_MAX_W = 0.44;
const CARD_RATIO = 1.45;
const FOCUS = 0.18;
const STEP = 40;
const DRUM = 2.22;
const LENS = 2.7;
const RING_R = 0.95;
const BOW = 1.82;
const TITLE = 0.124;
const INDEX = 0.05;
const CULL = 1.6;
const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = 0.12;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type Stage = {
    w: number;
    h: number;
};
const rad = (deg: number) => (deg * Math.PI) / 180;
const bowAt = (drumDeg: number, bow: number) => -bow * (1 - Math.cos(rad(drumDeg)));
function place(ringDeg: number, drumDeg: number, ringR: number, drumR: number, bow: number, m: number) {
    return (`translateX(${m * bowAt(drumDeg, bow)}px)` +
        ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
        ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`);
}
export function WorksWheel({ items, label = "Works '26", center, action = "View", ariaLabel, className, valueRef, scrollDriven, onPick, onActiveChange, ...props }: WorksWheelProps) {
    const stageRef = React.useRef<HTMLDivElement>(null);
    const wheelRef = React.useRef<HTMLDivElement>(null);
    const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
    const labelRef = React.useRef<HTMLDivElement>(null);
    const turn = React.useRef(0);
    const target = React.useRef(0);
    const [active, setActive] = React.useState(0);
    const [stage, setStage] = React.useState<Stage>({ w: 0, h: 0 });
    const [expanded, setExpanded] = React.useState<number | null>(null);
    React.useEffect(() => {
        if (expanded === null)
            return;
        lockScroll(true);
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape")
                setExpanded(null);
        };
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            lockScroll(false);
        };
    }, [expanded]);
    const count = items.length;
    const last = Math.max(count - 1, 0);
    const driven = Boolean(valueRef) || Boolean(scrollDriven);
    const report = React.useRef(onActiveChange);
    React.useEffect(() => {
        report.current = onActiveChange;
    });
    const reported = React.useRef(-1);
    React.useEffect(() => {
        reported.current = -1;
    }, [count]);
    const [reduced, setReduced] = React.useState(false);
    React.useEffect(() => {
        const query = window.matchMedia("(prefers-reduced-motion: reduce)");
        const read = () => setReduced(query.matches);
        read();
        query.addEventListener("change", read);
        return () => query.removeEventListener("change", read);
    }, []);
    React.useEffect(() => {
        const el = stageRef.current;
        if (!el)
            return;
        const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
        read();
        const ro = new ResizeObserver(read);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);
    const metrics = React.useMemo(() => {
        const { w, h } = stage;
        const cardW = Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
        const cardH = cardW / CARD_RATIO;
        const drumR = cardH * DRUM;
        const ringR = cardH * RING_R;
        const ringScale = count
            ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
            : 1;
        return {
            cardW,
            cardH,
            ringR,
            ringScale,
            drumR,
            bow: cardH * BOW,
            depth: cardH * LENS,
            title: cardH * TITLE,
            index: cardH * INDEX,
        };
    }, [stage, count]);
    React.useEffect(() => {
        if (!stage.h)
            return;
        let frame = 0;
        const { ringR, ringScale, drumR, bow } = metrics;
        const draw = () => {
            frame = requestAnimationFrame(draw);
            if (valueRef) {
                target.current = clamp(valueRef.current, 0, last + 1);
            }
            const gap = target.current - turn.current;
            if (Math.abs(gap) < 0.0005)
                turn.current = target.current;
            else
                turn.current += gap * (reduced ? 1 : EASE);
            const t = turn.current;
            const m = clamp(t, 0, 1);
            const pos = Math.max(0, t - 1);
            if (wheelRef.current) {
                wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
            }
            for (let i = 0; i < count; i++) {
                const d = i - pos;
                const drumDeg = d * STEP;
                const card = cardRefs.current[i];
                if (card) {
                    card.style.transform = place(d * (360 / count), drumDeg, ringR, drumR, bow, m);
                    card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? "0" : "1";
                    card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
                }
                const face = card?.firstElementChild as HTMLElement | null;
                if (face) {
                    const focus = Math.max(0, 1 - Math.abs(d));
                    const scale = lerp(ringScale, 1, m) * (1 + FOCUS * focus * m);
                    face.style.transform = `scale(${scale})`;
                }
            }
            if (labelRef.current)
                labelRef.current.style.opacity = String(1 - m);
            const near = clamp(Math.round(pos), 0, last);
            setActive((prev) => (prev === near ? prev : near));
            if (near !== reported.current) {
                reported.current = near;
                report.current?.(near);
            }
        };
        frame = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(frame);
    }, [metrics, stage.h, count, last, reduced, valueRef]);
    const to = React.useCallback((next: number) => {
        target.current = clamp(next, 0, last + 1);
    }, [last]);
    React.useEffect(() => {
        const el = stageRef.current;
        if (!el || driven)
            return;
        const onWheel = (event: WheelEvent) => {
            const next = target.current + event.deltaY / WHEEL_UNITS;
            const inRange = next > 0 && next < last + 1;
            if (inRange)
                event.preventDefault();
            to(next);
            if (inRange)
                el.setAttribute("data-lenis-prevent", "");
            else
                el.removeAttribute("data-lenis-prevent");
            window.clearTimeout(settling.current);
            settling.current = window.setTimeout(() => to(Math.round(target.current)), SETTLE);
        };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => {
            el.removeEventListener("wheel", onWheel);
            el.removeAttribute("data-lenis-prevent");
            window.clearTimeout(settling.current);
        };
    }, [to, last, driven]);
    React.useEffect(() => {
        if (!scrollDriven || !stageRef.current)
            return;
        const el = stageRef.current;
        const read = () => {
            const viewH = window.innerHeight;
            const track = el.closest("[data-works-track]") as HTMLElement | null;
            let progress = 0;
            if (track) {
                const travel = Math.max(track.offsetHeight - viewH, 1);
                progress = clamp(-track.getBoundingClientRect().top / travel, 0, 1);
            }
            else {
                const rect = el.getBoundingClientRect();
                progress = clamp((viewH - rect.top) / viewH, 0, 1);
            }
            target.current = clamp(progress * (last + 1), 0, last + 1);
        };
        read();
        window.addEventListener("scroll", read, { passive: true });
        window.addEventListener("resize", read);
        return () => {
            window.removeEventListener("scroll", read);
            window.removeEventListener("resize", read);
        };
    }, [scrollDriven, last]);
    const drag = React.useRef<number | null>(null);
    const settling = React.useRef(0);
    return (<section aria-label={ariaLabel ?? label} className={cn("bg-background text-foreground relative min-h-[24rem] w-full overflow-hidden select-none", className)} {...props}>
      <div ref={stageRef} tabIndex={0} role="listbox" aria-label={ariaLabel ?? label} aria-activedescendant={`works-wheel-${active}`} className="focus-visible:outline-foreground absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 active:cursor-grabbing" style={{ perspective: `${metrics.depth}px` }} onPointerDown={(event) => {
            if (driven)
                return;
            drag.current = event.clientY;
            event.currentTarget.setPointerCapture(event.pointerId);
        }} onPointerMove={(event) => {
            if (driven || drag.current === null)
                return;
            to(target.current + (drag.current - event.clientY) / DRAG_UNITS);
            drag.current = event.clientY;
        }} onPointerUp={() => {
            if (driven)
                return;
            drag.current = null;
            if (target.current > 1)
                to(Math.round(target.current));
        }} onKeyDown={(event) => {
            const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
            if (!step)
                return;
            event.preventDefault();
            if (driven) {
                onPick?.(clamp(active + step, 0, last));
                return;
            }
            to(Math.round(target.current) + step);
        }}>
        <div ref={wheelRef} className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]">
          {items.map((item, i) => {
            const face = (<span className="relative block overflow-hidden rounded-lg shadow-[0_18px_40px_-18px_var(--tw-shadow-color)] bg-[var(--paper-deep)]">
                <img src={item.image} alt={item.title} draggable={false} className="h-full w-auto object-fill object-center"/>
                {action && item.href ? (<span className="bg-background/80 text-foreground pointer-events-none absolute right-3 bottom-3 flex translate-y-1 items-center gap-1 rounded-full px-2.5 py-1 text-[0.7rem] opacity-0 backdrop-blur-sm transition group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={12} aria-hidden="true"/>
                    {action}
                  </span>) : null}
              </span>);
            const cardProps = {
                id: `works-wheel-${i}`,
                role: "option" as const,
                "aria-selected": i === active,
                onClick: (event: React.MouseEvent) => {
                    event.preventDefault();
                    setExpanded(i);
                },
                ref: (node: HTMLElement | null) => {
                    cardRefs.current[i] = node;
                },
                className: "group absolute [backface-visibility:hidden]",
                style: {
                    width: metrics.cardW,
                    height: metrics.cardH,
                    marginLeft: -metrics.cardW / 2,
                    marginTop: -metrics.cardH / 2,
                },
            };
            return (<React.Fragment key={item.title}>
                {item.href ? (<a href={item.href} target={item.target ?? "_blank"} rel={item.target === "_self" ? undefined : "noopener noreferrer"} {...cardProps}>
                    {face}
                  </a>) : (<div {...cardProps}>{face}</div>)}
              </React.Fragment>);
        })}
        </div>
      </div>

      <div ref={labelRef} className="pointer-events-none absolute inset-0 grid place-items-center tracking-tight" style={{ fontSize: metrics.title }}>
        {center ?? label}
      </div>

      <ol className="pointer-events-none absolute top-[8%] right-[3%] text-right leading-[1.8]" style={{ fontSize: metrics.index }}>
        {items.map((item, i) => (<li key={item.title}>
            <span className={cn("transition-colors duration-300 outline-none cursor-default", i === active ? "text-ink font-medium" : "text-ink/25")}>
              {item.title}
            </span>
          </li>))}
      </ol>

      {expanded !== null && items[expanded]
            ? createPortal(<div role="dialog" aria-modal="true" aria-label={items[expanded].title} className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-5 backdrop-blur-sm sm:p-10" onClick={() => setExpanded(null)}>
              <button type="button" onClick={() => setExpanded(null)} aria-label="Close image" className="absolute top-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/25 transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:outline-none sm:top-6 sm:right-6">
                <X size={20} aria-hidden="true"/>
              </button>
              <figure className="flex max-h-full max-w-full flex-col items-center gap-4" onClick={(event) => event.stopPropagation()}>
                <img src={items[expanded].image} alt={items[expanded].title} draggable={false} className="max-h-[82vh] max-w-[92vw] rounded-lg object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"/>
                <figcaption className="micro text-white/70">
                  {items[expanded].title}
                </figcaption>
              </figure>
            </div>, document.body)
            : null}
    </section>);
}
export default WorksWheel;
