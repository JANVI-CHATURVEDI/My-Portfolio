'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { motion, useInView, useReducedMotion, type Variants } from 'framer-motion';

import { cn } from '@/lib/utils';

export interface GalleryPhoto {
  src: string;
  alt: string;
}

type Direction = 'left' | 'right';

/** Layout slots for the overlapping photo fan, generated for any count.
 *  Offsets are authored at the 220px photo size and scaled/clamped to the
 *  measured stage width at render time. */
function buildSlots(
  count: number,
): { x: number; y: number; zIndex: number; direction: Direction }[] {
  if (count <= 0) return [];
  const ys = [15, 32, 8, 22, 44, 18, 36];
  return Array.from({ length: count }, (_, i) => {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const x = Math.round(-320 + 640 * t);
    return {
      x,
      y: ys[i % ys.length],
      zIndex: Math.round(70 - i * (60 / Math.max(1, count - 1))),
      direction: (x < 0 ? 'left' : 'right') as Direction,
    };
  });
}

const DEFAULT_PHOTOS: GalleryPhoto[] = [
  {
    src: '/images/Music Mirror Selfie in a Modern Store.jpg',
    alt: 'Mirror selfie in a music store',
  },
  {
    src: '/images/Modern Paytm Hackathon Lobby.png',
    alt: 'Paytm office lobby with marble floors and a large plant',
  },
  {
    src: '/images/College Atrium Event with Music Overlay.jpg',
    alt: 'College atrium event with music',
  },
  {
    src: '/images/photo_3_hackathon_room_enhanced.jpg',
    alt: 'Paytm AI Hackathon venue and banner',
  },
  {
    src: '/images/photo_2_event_badges_enhanced.jpg',
    alt: 'Paytm hackathon participant badges on a table',
  },
  {
    src: '/images/photo_4_certificates_enhanced.jpg',
    alt: 'Spectrum 2026 hackathon certificates and coordinator badges',
  },
  {
    src: '/images/Luxury Restroom Mirror Selfie.jpg',
    alt: 'Mirror selfie',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const photoVariants: Variants = {
  hidden: { x: 0, y: 0, rotate: 0, scale: 1 },
  visible: (custom: { x: string; y: string; order: number }) => ({
    x: custom.x,
    y: custom.y,
    rotate: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 12,
      mass: 1,
      delay: custom.order * 0.15,
    },
  }),
};

export const PhotoGallery = ({
  photos = DEFAULT_PHOTOS,
  animationDelay = 0.5,
  className,
}: {
  photos?: GalleryPhoto[];
  animationDelay?: number;
  className?: string;
}) => {
  const reduce = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [stageW, setStageW] = useState(0);
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);
  const [mounted, setMounted] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const stageInView = useInView(stageRef, { once: true, margin: '-80px' });

  useEffect(() => setMounted(true), []);

  // While a photo is open: Escape closes it and the page behind can't scroll.
  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  useEffect(() => {
    if (reduce) {
      setIsVisible(true);
      setIsLoaded(true);
      return;
    }
    if (!stageInView) return;
    const visibilityTimer = setTimeout(() => setIsVisible(true), animationDelay * 1000);
    const animationTimer = setTimeout(
      () => setIsLoaded(true),
      (animationDelay + 0.4) * 1000,
    );
    return () => {
      clearTimeout(visibilityTimer);
      clearTimeout(animationTimer);
    };
  }, [animationDelay, reduce, stageInView]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setStageW(el.clientWidth);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const count = photos.length;
  const slots = buildSlots(count);
  const photoSize = stageW > 0 && stageW < 520 ? 150 : count >= 7 ? 180 : 220;
  const scale = photoSize / 220;
  const maxOffset =
    stageW > 0 ? Math.max(0, stageW / 2 - photoSize / 2 - 4) : 320;
  // Guard every value that feeds a framer-motion transform: a non-finite
  // number would arrive as "NaNpx" and poison the next spring animation.
  const finite = (value: number, fallback = 0) => (Number.isFinite(value) ? value : fallback);
  const xFor = (baseX: number) =>
    `${Math.round(finite(Math.max(-maxOffset, Math.min(maxOffset, baseX * scale))))}px`;
  const yFor = (baseY: number) => `${Math.round(finite(baseY * scale))}px`;

  return (
    <div className={cn('relative', className)}>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[170px] -z-10 h-[280px] w-full bg-transparent bg-[linear-gradient(to_right,var(--ct-line-strong)_1px,transparent_1px),linear-gradient(to_bottom,var(--ct-line-strong)_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] max-md:hidden"
      />

      {/* Small screens: one endless line of photos drifting right to left.
          Tapping any of them pauses the line and opens it full size. */}
      <div className="gallery-marquee md:hidden" role="group" aria-label="Photo gallery strip">
        <div className={`gallery-marquee-track${selected ? ' is-paused' : ''}`}>
          {[...photos, ...photos].map((photo, index) => (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              className="gallery-marquee-item"
              onClick={() => setSelected(photo)}
              aria-label={`View ${photo.alt}`}
            >
              <Image src={photo.src} alt="" fill sizes="168px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative mb-3 flex w-full items-center justify-center max-md:hidden"
        style={{ height: photoSize + 72 }}
        role="group"
        aria-label="Photo gallery, drag a photo to move it"
      >
        <motion.div
          className="relative mx-auto flex w-full justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <motion.div
            className="relative flex w-full justify-center"
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? 'visible' : 'hidden'}
          >
            <div
              className="relative"
              style={{ width: photoSize, height: photoSize }}
            >
              {slots
                .map((slot, i) => ({ slot, photo: photos[i], order: i }))
                .reverse()
                .map(({ slot, photo, order }) => (
                  <motion.div
                    key={photo.src}
                    className="absolute left-0 top-0"
                    style={{ zIndex: slot.zIndex }}
                    variants={photoVariants}
                    custom={{ x: xFor(slot.x), y: yFor(slot.y), order }}
                  >
                    <Photo
                      width={photoSize}
                      height={photoSize}
                      src={photo.src}
                      alt={photo.alt}
                      direction={slot.direction}
                    />
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {mounted && selected
        ? createPortal(
            <div
              className="gallery-lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={selected.alt}
              onClick={() => setSelected(null)}
            >
              <button
                type="button"
                className="gallery-lightbox-close"
                aria-label="Close photo"
                onClick={() => setSelected(null)}
              >
                ✕
              </button>
              {/* The untouched original file, so the photo opens at full resolution. */}
              <img
                src={selected.src}
                alt={selected.alt}
                onClick={(event) => event.stopPropagation()}
              />
            </div>,
            document.body
          )
        : null}
    </div>
  );
};

function getRandomNumberInRange(min: number, max: number): number {
  if (min >= max) {
    throw new Error('Min value should be less than max value');
  }
  return Math.random() * (max - min) + min;
}

export const Photo = ({
  src,
  alt,
  className,
  direction = 'right',
  width,
  height,
}: {
  src: string;
  alt: string;
  className?: string;
  direction?: Direction;
  width: number;
  height: number;
}) => {
  const reduce = useReducedMotion();
  const [rotation, setRotation] = useState<number>(0);

  useEffect(() => {
    if (reduce) {
      setRotation(0);
      return;
    }
    const randomRotation =
      getRandomNumberInRange(1, 4) * (direction === 'left' ? -1 : 1);
    setRotation(randomRotation);
  }, [direction, reduce]);

  return (
    <motion.div
      drag={!reduce}
      dragSnapToOrigin
      dragMomentum={false}
      dragTransition={{ bounceStiffness: 220, bounceDamping: 28 }}
      whileTap={{ scale: 1.08, zIndex: 9999 }}
      whileHover={{
        scale: 1.1,
        rotateZ: 2 * (direction === 'left' ? -1 : 1),
        zIndex: 9999,
      }}
      whileDrag={{
        scale: 1.08,
        zIndex: 9999,
      }}
      initial={{ rotate: 0 }}
      animate={{ rotate: rotation }}
      style={{
        width,
        height,
        perspective: 400,
        zIndex: 1,
        willChange: 'transform',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none',
        touchAction: 'none',
      }}
      className={cn(
        className,
        'relative mx-auto shrink-0 cursor-grab active:cursor-grabbing',
      )}
      draggable={false}
      tabIndex={0}
      aria-label={alt}
    >
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-dashed border-[var(--ct-line)] bg-[var(--ct-surface)] shadow-[var(--ct-shadow)]">
        <Image
          className="rounded-3xl object-cover"
          fill
          sizes="1200px"
          quality={100}
          src={src}
          alt={alt}
          draggable={false}
        />
      </div>
    </motion.div>
  );
};
