'use client';

import { useLayoutEffect, useRef, useState } from 'react';

const TILE_COUNT = 24 * 18;
const INTRO_SEEN_KEY = 'portfolio:blackhole-intro-seen';
type IntroPhase = 'spinning' | 'holding' | 'revealing' | 'done';

/** Black-hole portrait intro followed by a staggered pixel reveal of the home page. */
export default function BlackHoleIntro() {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<IntroPhase>('spinning');
  const [tiles, setTiles] = useState<number[]>(() =>
    Array.from({ length: TILE_COUNT }, (_, index) => index),
  );
  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const spinFinished = useRef(false);
  const imageReady = useRef(false);
  const holdStarted = useRef(false);
  const introFinished = useRef(false);
  const holdTimer = useRef<number | null>(null);
  const revealTimer = useRef<number | null>(null);

  function revealHero() {
    if (introFinished.current) return;
    introFinished.current = true;
    setPhase('revealing');
    revealTimer.current = window.setTimeout(() => {
      document.documentElement.dataset.blackholeIntro = 'seen';
      setPhase('done');
      setVisible(false);
    }, 1400);
  }

  function holdPortrait() {
    if (holdStarted.current || introFinished.current) return;
    holdStarted.current = true;
    setPhase('holding');
    document.documentElement.dataset.blackholeIntro = 'active';
    holdTimer.current = window.setTimeout(revealHero, 1000);
  }

  function finishSpin() {
    if (spinFinished.current || introFinished.current) return;
    spinFinished.current = true;

    const portrait = coreRef.current;
    if (portrait) {
      portrait.style.animation = 'none';
      portrait.style.transition = 'none';
      portrait.style.transform = 'rotate(0deg) scale(1)';
      portrait.style.filter = 'blur(0)';
    }
    const ring = ringRef.current;
    if (ring) {
      ring.style.animation = 'none';
      ring.style.transition = 'none';
      ring.style.transform = 'scaleY(.32) rotate(-18deg)';
    }

    if (imageReady.current) holdPortrait();
  }

  function handlePortraitLoad() {
    imageReady.current = true;
    if (spinFinished.current) holdPortrait();
  }

  function skipIntro() {
    if (holdTimer.current !== null) window.clearTimeout(holdTimer.current);
    revealHero();
  }

  useLayoutEffect(() => {
    const resetForNextDocument = () => {
      try {
        window.sessionStorage.removeItem(INTRO_SEEN_KEY);
      } catch {
        // The intro still works when session storage is unavailable.
      }
    };
    window.addEventListener('pagehide', resetForNextDocument);

    try {
      if (window.sessionStorage.getItem(INTRO_SEEN_KEY) === 'true') {
        document.documentElement.dataset.blackholeIntro = 'seen';
        setPhase('done');
        setVisible(false);
        return () => window.removeEventListener('pagehide', resetForNextDocument);
      }
      window.sessionStorage.setItem(INTRO_SEEN_KEY, 'true');
    } catch {
      // Keep the intro available when session storage is disabled.
    }

    document.documentElement.dataset.blackholeIntro = 'active';
    setTiles(Array.from({ length: TILE_COUNT }, (_, index) => index).sort(() => Math.random() - 0.5));

    if (imageRef.current?.complete) handlePortraitLoad();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) finishSpin();

    // Do not leave the page covered if an image or animation event is missed.
    const fallbackTimer = window.setTimeout(() => {
      imageReady.current = true;
      finishSpin();
      if (spinFinished.current && !holdStarted.current) holdPortrait();
    }, 9000);

    return () => {
      window.removeEventListener('pagehide', resetForNextDocument);
      window.clearTimeout(fallbackTimer);
      if (holdTimer.current !== null) window.clearTimeout(holdTimer.current);
      if (revealTimer.current !== null) window.clearTimeout(revealTimer.current);
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      {phase !== 'revealing' && phase !== 'done' && (
        <div className={`blackhole-intro${phase === 'holding' ? ' is-held' : ''}`}>
          <div ref={ringRef} className="blackhole-ring" aria-hidden="true" />
          <div
            ref={coreRef}
            className={`blackhole-core${phase === 'holding' ? ' is-held' : ''}`}
            aria-hidden="true"
            onAnimationEnd={finishSpin}
          >
            <img
              ref={imageRef}
              src="/images/hero-portrait.jpg"
              alt=""
              onLoad={handlePortraitLoad}
              onError={handlePortraitLoad}
            />
          </div>
          <div className="blackhole-caption" aria-live="polite">
            <strong>Janvi Chaturvedi</strong>
            <span>software engineer · kanpur, india</span>
          </div>
          <button className="blackhole-skip" onClick={skipIntro}>
            skip intro
          </button>
        </div>
      )}
      {phase === 'revealing' && (
        <div className="blackhole-mosaic is-revealing" aria-hidden="true">
          {tiles.map((index) => (
            <i key={index} style={{ '--tile-delay': `${index * 2}ms` } as React.CSSProperties} />
          ))}
        </div>
      )}
    </>
  );
}
