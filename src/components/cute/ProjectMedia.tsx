'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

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
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !demoSrc) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const supportsObserver = 'IntersectionObserver' in window;
    let inView = !supportsObserver;
    video.defaultMuted = true;
    video.muted = true;

    const updatePlayback = () => {
      const introActive = document.documentElement.classList.contains('ct-intro-active');
      if (!inView || document.hidden || motion.matches || introActive) {
        video.pause();
        return;
      }

      if (!video.hasAttribute('src')) video.src = demoSrc;
      if (video.paused && !video.error) void video.play().catch(() => {});
    };

    const observer = supportsObserver
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          updatePlayback();
        }, { rootMargin: '96px 0px' })
      : undefined;

    observer?.observe(video);
    document.addEventListener('visibilitychange', updatePlayback);
    window.addEventListener('intro:done', updatePlayback);
    motion.addEventListener('change', updatePlayback);
    updatePlayback();

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updatePlayback);
      window.removeEventListener('intro:done', updatePlayback);
      motion.removeEventListener('change', updatePlayback);
      video.pause();
    };
  }, [demoSrc]);

  return (
    <>
      <Image src={image} alt={alt} fill sizes={sizes} className={imageClassName} priority={priority} />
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
          onPlaying={() => setReady(true)}
          onError={() => setReady(false)}
        />
      )}
    </>
  );
}
