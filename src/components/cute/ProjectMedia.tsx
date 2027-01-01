'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const HERO_DURATION_MS = 1500;
const VISIBLE_FRACTION = 0.5;

export default function ProjectMedia({
  image,
  demoSrc,
  alt,
  sizes,
  imageClassName,
  priority,
}: {
  image: string;
  demoSrc?: string;
  alt: string;
  sizes: string;
  imageClassName?: string;
  priority?: boolean;
}) {
  const imageRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const hero = imageRef.current;
    const video = videoRef.current;
    if (!video || !hero || !demoSrc || !window.IntersectionObserver) return;

    const target = video.closest<HTMLElement>('.ct-window-card, .ct-project-row') ?? video.parentElement;
    if (!target) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    let hovered = window.matchMedia('(hover: hover)').matches && target.matches(':hover');
    let heroShown = false;
    let timer: number | undefined;
    video.defaultMuted = true;
    video.muted = true;

    const canPlay = () => inView && !document.hidden && !motion.matches &&
      !document.documentElement.classList.contains('ct-intro-active');

    const stop = () => {
      video.autoplay = false;
      video.pause();
      setReady(false);
    };

    const updatePlayback = () => {
      if (!canPlay()) {
        window.clearTimeout(timer);
        timer = undefined;
        heroShown = false;
        stop();
        if (video.currentTime > 0) video.currentTime = 0;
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

      if (hovered) return;
      video.autoplay = true;
      if (!video.hasAttribute('src')) video.src = demoSrc;
      if (video.paused && !video.error) void video.play().catch(() => {});
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      hovered = event.type === 'pointerenter';
      if (hovered) stop();
      else updatePlayback();
    };

    const onPlaying = () => {
      if (canPlay() && heroShown && !hovered) setReady(true);
      else stop();
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        inView = entry.isIntersecting && entry.intersectionRatio >= VISIBLE_FRACTION;
        updatePlayback();
      }
    }, { threshold: VISIBLE_FRACTION });

    observer.observe(video);
    hero.addEventListener('load', updatePlayback);
    hero.addEventListener('error', updatePlayback);
    video.addEventListener('playing', onPlaying);
    target.addEventListener('pointerenter', onPointer);
    target.addEventListener('pointerleave', onPointer);
    document.addEventListener('visibilitychange', updatePlayback);
    window.addEventListener('intro:done', updatePlayback);
    motion.addEventListener('change', updatePlayback);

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
      motion.removeEventListener('change', updatePlayback);
      stop();
    };
  }, [demoSrc, image]);

  return (
    <>
      <Image ref={imageRef} src={image} alt={alt} fill sizes={sizes} className={imageClassName} priority={priority} />
      {demoSrc && (
        <video
          key={demoSrc}
          ref={videoRef}
          className="ct-project-demo"
          data-ready={ready}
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
    </>
  );
}
