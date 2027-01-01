'use client';

import { useEffect, useRef } from 'react';

export default function BannerVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let observer: IntersectionObserver | undefined;
    let started = false;
    const play = () => {
      if (!video.hasAttribute('src')) video.src = '/videos/portfolio-bg.mp4';
      void video.play().catch(() => {});
    };

    const observe = () => {
      if (
        started ||
        document.readyState !== 'complete' ||
        document.documentElement.classList.contains('ct-intro-active')
      ) return;

      started = true;
      if (!('IntersectionObserver' in window)) {
        play();
        return;
      }

      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) play();
        else video.pause();
      });
      observer.observe(video);
    };

    window.addEventListener('load', observe, { once: true });
    window.addEventListener('intro:done', observe);
    observe();

    return () => {
      window.removeEventListener('load', observe);
      window.removeEventListener('intro:done', observe);
      observer?.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="ct-video"
      poster="/videos/portfolio-bg.webp"
      preload="none"
      loop
      muted
      playsInline
    />
  );
}
