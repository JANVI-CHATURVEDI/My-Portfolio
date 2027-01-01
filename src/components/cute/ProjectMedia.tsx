'use client';

import PreviewImage from '../PreviewImage';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const HERO_DURATION_MS = 1000;
const VISIBLE_FRACTION = 0.5;

export default function ProjectMedia({
  image,
  demoSrc,
  alt,
  sizes,
  imageClassName,
  priority,
  showPlayback = false,
}: {
  image: string;
  demoSrc?: string;
  alt: string;
  sizes: string;
  imageClassName?: string;
  priority?: boolean;
  showPlayback?: boolean;
}) {
  const imageRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const hero = imageRef.current;
    const video = videoRef.current;
    if (!video || !hero || !demoSrc || !window.IntersectionObserver) return;

    const target = video.closest<HTMLElement>('.ct-window-card, .ct-project-row') ?? video.parentElement;
    if (!target) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const toggle = toggleRef.current;
    let manualPlayback: boolean | undefined;
    let visible = false;
    let inView = false;
    let pointerOverCard = !toggle && window.matchMedia('(hover: hover)').matches && target.matches(':hover');
    let heroShown = false;
    let hasPlayed = false;
    let timer: number | undefined;
    video.defaultMuted = true;
    video.muted = true;
    setHovered(pointerOverCard);

    const playbackAllowed = () => !document.hidden && (manualPlayback ?? !motion.matches) &&
      !document.documentElement.classList.contains('ct-intro-active');
    const canPlay = () => (inView || hasPlayed) && playbackAllowed();

    const stop = () => {
      video.autoplay = false;
      video.pause();
      setReady(false);
    };

    const updatePlayback = () => {
      if (manualPlayback === false) return;

      if (visible && playbackAllowed() && !video.hasAttribute('src')) {
        video.autoplay = false;
        video.preload = 'auto';
        video.src = demoSrc;
      }

      if (!canPlay()) {
        window.clearTimeout(timer);
        timer = undefined;
        if (!hasPlayed) heroShown = false;
        stop();
        return;
      }

      if (!hero.complete) return;
      if (!heroShown) {
        if (timer === undefined) {
          timer = window.setTimeout(() => {
            timer = undefined;
            heroShown = true;
            updatePlayback();
          }, HERO_DURATION_MS);
        }
        return;
      }

      if (pointerOverCard && !hasPlayed) return;
      if (video.paused && !video.error) void video.play().catch(() => {});
    };

    const onPointer = (event: PointerEvent) => {
      if (toggle || event.pointerType === 'touch') return;
      pointerOverCard = event.type === 'pointerenter';
      setHovered(pointerOverCard);
      if (!pointerOverCard) updatePlayback();
    };

    const onToggle = () => {
      manualPlayback = video.paused;
      if (!manualPlayback) {
        video.pause();
        setPaused(true);
        return;
      }
      heroShown = true;
      updatePlayback();
    };

    const onMotionChange = () => {
      manualPlayback = undefined;
      updatePlayback();
    };

    const onPlaying = () => {
      if (canPlay() && heroShown) {
        hasPlayed = true;
        setPaused(false);
        setReady(true);
      } else stop();
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        visible = entry.isIntersecting;
        inView = visible && entry.intersectionRatio >= VISIBLE_FRACTION;
        updatePlayback();
      }
    }, { threshold: [0, VISIBLE_FRACTION] });

    observer.observe(video);
    hero.addEventListener('load', updatePlayback);
    hero.addEventListener('error', updatePlayback);
    video.addEventListener('playing', onPlaying);
    target.addEventListener('pointerenter', onPointer);
    target.addEventListener('pointerleave', onPointer);
    document.addEventListener('visibilitychange', updatePlayback);
    window.addEventListener('intro:done', updatePlayback);
    motion.addEventListener('change', onMotionChange);
    toggle?.addEventListener('click', onToggle);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      hero.removeEventListener('load', updatePlayback);
      hero.removeEventListener('error', updatePlayback);
      video.removeEventListener('playing', onPlaying);
      target.removeEventListener('pointerenter', onPointer);
      target.removeEventListener('pointerleave', onPointer);
      document.removeEventListener('visibilitychange', updatePlayback);
      window.removeEventListener('intro:done', updatePlayback);
      motion.removeEventListener('change', onMotionChange);
      toggle?.removeEventListener('click', onToggle);
      stop();
    };
  }, [demoSrc, image, showPlayback]);

  return (
    <>
      <PreviewImage ref={imageRef} src={image} alt={alt} fill sizes={sizes} className={imageClassName} priority={priority} />
      {demoSrc && (
        <video
          key={demoSrc}
          ref={videoRef}
          className="ct-project-demo"
          data-ready={ready && !hovered}
          aria-hidden="true"
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="none"
          onError={() => setReady(false)}
        />
      )}
      {demoSrc && showPlayback && (
        <button
          ref={toggleRef}
          type="button"
          className="ct-case-playback"
          aria-label={ready && !paused ? 'Pause project demo' : 'Play project demo'}
        >
          {ready && !paused ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
