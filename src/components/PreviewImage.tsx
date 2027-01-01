'use client';

import Image, { type ImageProps, type StaticImageData } from 'next/image';
import { forwardRef, useSyncExternalStore, type ComponentPropsWithoutRef } from 'react';
import hero from '@/assets/previews/hero-portrait.webp';
import about from '@/assets/previews/about-portrait.webp';
import atrium from '@/assets/previews/atrium.webp';
import badges from '@/assets/previews/badges.webp';
import certificates from '@/assets/previews/certificates.webp';
import hackathon from '@/assets/previews/hackathon.webp';
import lobby from '@/assets/previews/lobby.webp';
import mirror from '@/assets/previews/mirror.webp';
import music from '@/assets/previews/music.webp';
import civic from '@/assets/previews/project-civicconnect-hero.webp';
import linktree from '@/assets/previews/project-devlinktree.webp';
import kissa from '@/assets/previews/project-kissa.webp';
import sara from '@/assets/previews/project-sara-roasters-hero.webp';
import swach from '@/assets/previews/project-swachdrishti.webp';
import travel from '@/assets/previews/project-travel.webp';
import tweet from '@/assets/previews/project-tweet-preview.webp';

const previews: Record<string, StaticImageData> = {
  '/images/hero-portrait.jpg': hero,
  '/images/about-portrait.jpg': about,
  '/images/College Atrium Event with Music Overlay.jpg': atrium,
  '/images/Music Mirror Selfie in a Modern Store.jpg': music,
  '/images/Modern Paytm Hackathon Lobby.png': lobby,
  '/images/photo_3_hackathon_room_enhanced.jpg': hackathon,
  '/images/photo_2_event_badges_enhanced.jpg': badges,
  '/images/photo_4_certificates_enhanced.jpg': certificates,
  '/images/Luxury Restroom Mirror Selfie.jpg': mirror,
  '/images/project-civicconnect-hero.jpg': civic,
  '/images/project-devlinktree.jpg': linktree,
  '/images/project-kissa.jpg': kissa,
  '/images/project-sara-roasters-hero.jpg?v=2': sara,
  '/images/project-swachdrishti.jpg': swach,
  '/images/project-travel.jpg': travel,
  '/images/project-tweet-preview.jpg': tweet,
};

function subscribe(onLoad: () => void) {
  window.addEventListener('load', onLoad);
  return () => window.removeEventListener('load', onLoad);
}

function canWarmImages() {
  const { connection } = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  return document.readyState === 'complete' && !connection?.saveData &&
    !connection?.effectiveType?.includes('2g');
}

type PreviewProps = Pick<ImageProps, 'alt' | 'src' | 'priority' | 'loading' | 'unoptimized' | 'width' | 'height' | 'fill'>
  & Pick<ComponentPropsWithoutRef<'img'>, 'className' | 'sizes' | 'draggable' | 'fetchPriority'>;

const PreviewImage = forwardRef<HTMLImageElement, PreviewProps>(function PreviewImage(
  { src, alt, priority, loading, ...props }, ref
) {
  const warm = useSyncExternalStore(subscribe, canWarmImages, () => false);
  const preview = typeof src === 'string' ? previews[src] : undefined;
  const background = preview && !priority && !loading && warm;
  return (
    <Image
      {...props}
      ref={ref}
      alt={alt}
      src={preview?.src ?? src}
      unoptimized={!!preview || props.unoptimized}
      priority={priority}
      loading={background ? 'eager' : loading}
      fetchPriority={background ? 'low' : props.fetchPriority}
    />
  );
});

export default PreviewImage;
