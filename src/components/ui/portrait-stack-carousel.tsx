'use client';
import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
type Slide = {
    id: string;
    src: string;
    title: string;
    subtitle: string;
    tone: string;
    rotation: number;
    tape: string;
    sticker: 'heart' | 'sparkle';
    portrait?: boolean;
};
const SLIDES: Slide[] = [
    {
        id: 'portrait',
        src: '/images/about-portrait.png',
        title: 'Just one more tab',
        subtitle: 'Said that three hours ago',
        tone: 'var(--paper-deep)',
        rotation: -3.5,
        tape: '#d7e3c6',
        sticker: 'sparkle',
        portrait: true,
    },
    {
        id: 'atrium',
        src: '/images/College Atrium Event with Music Overlay.png',
        title: 'Present, technically',
        subtitle: 'Mind left during the speech',
        tone: '#e8e3d9',
        rotation: 2.5,
        tape: '#f3d7c4',
        sticker: 'heart',
    },
    {
        id: 'music-mirror',
        src: '/images/Music Mirror Selfie in a Modern Store.png',
        title: 'Fit check passed',
        subtitle: 'Soundtrack did half the work',
        tone: '#dedbd7',
        rotation: -2,
        tape: '#d9ddf0',
        sticker: 'sparkle',
    },
    {
        id: 'restroom',
        src: '/images/Luxury Restroom Mirror Selfie.png',
        title: 'Best lighting in the building',
        subtitle: 'Not sorry about it',
        tone: '#f2c966',
        rotation: 3.5,
        tape: '#f1e3a8',
        sticker: 'heart',
    },
];
const LAYERS = [
    { x: 0, y: 0, scale: 1.04, opacity: 1 },
    { x: 22, y: 8, scale: 0.95, opacity: 0.62 },
    { x: 44, y: 16, scale: 0.92, opacity: 0.48 },
    { x: 66, y: 24, scale: 0.9, opacity: 0.36 },
];
const THROW_DISTANCE = 72;
export function PortraitStackCarousel() {
    const [active, setActive] = useState(0);
    const [hovered, setHovered] = useState<number | null>(null);
    const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
    const [thrown, setThrown] = useState<'left' | 'right' | null>(null);
    const start = useRef({ x: 0, y: 0 });
    const reduced = useReducedMotion();
    const total = SLIDES.length;
    const rotateDeck = (direction: 'left' | 'right') => {
        if (thrown)
            return;
        setThrown(direction);
        window.setTimeout(() => {
            setActive((i) => (i + (direction === 'left' ? 1 : -1) + total) % total);
            setThrown(null);
            setDrag({ x: 0, y: 0, active: false });
            setHovered(null);
        }, 330);
    };
    const pointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
        if (thrown)
            return;
        try {
            event.currentTarget.setPointerCapture(event.pointerId);
        }
        catch {
        }
        start.current = { x: event.clientX, y: event.clientY };
        setDrag({ x: 0, y: 0, active: true });
    };
    const pointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
        if (!drag.active || thrown)
            return;
        const x = event.clientX - start.current.x;
        const y = event.clientY - start.current.y;
        setDrag({ x, y, active: true });
    };
    const pointerUp = () => {
        if (!drag.active)
            return;
        if (Math.abs(drag.x) > THROW_DISTANCE)
            rotateDeck(drag.x < 0 ? 'left' : 'right');
        else
            setDrag({ x: 0, y: 0, active: false });
    };
    const spring = reduced
        ? { duration: 0 }
        : ({ type: 'spring', stiffness: 320, damping: 22, mass: 0.7 } as const);
    return (<div className="psc-root">
      <div className="psc-stage" role="group" aria-roledescription="carousel" aria-label="Portrait and photos — drag to browse">
        <div className="psc-deck" aria-live="polite">
          {SLIDES.map((slide, index) => {
            const depth = (index - active + total) % total;
            const isActive = depth === 0;
            const lift = hovered === index && !drag.active && !thrown;
            const layer = LAYERS[Math.min(depth, LAYERS.length - 1)];
            const dragTransform = isActive && drag.active
                ? `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(${drag.x * 0.045}deg) scale(${layer.scale})`
                : undefined;
            const style = {
                transform: dragTransform ??
                    `translate3d(${layer.x}px, ${layer.y}px, 0) scale(${layer.scale})`,
                opacity: layer.opacity,
                zIndex: total - depth,
            } as CSSProperties;
            return (<button key={slide.id} type="button" className={`psc-card ${isActive ? 'is-active' : ''} ${isActive && drag.active ? 'is-dragging' : ''} ${isActive && thrown ? `thrown-${thrown}` : ''}`} style={style} onClick={isActive ? undefined : () => setActive(index)} onPointerDown={isActive ? pointerDown : undefined} onPointerMove={isActive ? pointerMove : undefined} onPointerUp={isActive ? pointerUp : undefined} onPointerCancel={isActive ? pointerUp : undefined} onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered((h) => (h === index ? null : h))} onFocus={() => setHovered(index)} onBlur={() => setHovered((h) => (h === index ? null : h))} aria-label={`${slide.title}${isActive ? ' (current)' : ' — bring to front'}`} aria-current={isActive ? 'true' : undefined}>
                <motion.span className="psc-polaroid" initial={false} animate={{
                    rotate: lift ? 0 : slide.rotation,
                    y: lift ? -9 : 0,
                    scale: lift ? 1.03 : 1,
                }} transition={spring} style={{
                    '--psc-tape': slide.tape,
                    '--psc-tape-r': `${slide.rotation * -0.6}deg`,
                } as CSSProperties}>
                  <span className="psc-tape" aria-hidden/>

                  <span className="psc-photo" style={{ background: slide.tone }}>
                    <img className="psc-img" src={slide.src} alt={isActive ? slide.title : ''} loading={slide.portrait ? 'eager' : 'lazy'} decoding="async" draggable={false}/>
                    {slide.portrait && (<span className="psc-status">
                        <span className="status-dot"/>
                        <span className="micro-sm">Open to work</span>
                      </span>)}
                  </span>

                  <span className="psc-caption">
                    <span className="psc-caption-copy">
                      <b>{slide.title}</b>
                      <small>{slide.subtitle}</small>
                    </span>
                    <em className="psc-num">{String(index + 1).padStart(2, '0')}</em>
                  </span>

                  <span className={`psc-sticker psc-sticker--${slide.sticker}`} aria-hidden>
                    {slide.sticker === 'heart' ? '♥' : '✦'}
                  </span>
                </motion.span>
              </button>);
        })}
        </div>
      </div>
    </div>);
}
