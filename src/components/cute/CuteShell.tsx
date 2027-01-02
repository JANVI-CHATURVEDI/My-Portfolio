'use client';

import { usePathname } from 'next/navigation';
import { useEffect, type MouseEvent, type PointerEvent } from 'react';
import { playSound, unlockSound } from '../../lib/sound';
import PageTransition from '../PageTransition';
import CuteHeader from './CuteHeader';
import CuteFooter from './CuteFooter';
import SequentialPreloader from '../SequentialPreloader';

const hoverTargets = [
  '.ct-header-row a', '.ct-theme-toggle', '.ct-btn', '.ct-social', '.ct-role',
  '.ct-timeline-button', '[data-puff-project]', '.v2-note-paper', '.ct-stack-card',
  '[data-puff-discovery="medal"]', '.ct-view-toggle button', '.ct-cert-card',
].join(',');

function playHover(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || !(event.target instanceof Element) || event.buttons) return;
  const target = event.target.closest(hoverTargets);
  if (!target || (event.relatedTarget instanceof Node && target.contains(event.relatedTarget))) return;
  void playSound('hover');
}

function playInteraction(event: MouseEvent<HTMLDivElement>) {
  if (!(event.target instanceof Element)) return;
  const target = event.target;
  if (target.closest('.ct-sound, :disabled, [aria-disabled="true"]')) return;
  if (target.closest('.ct-butterfly')) void playSound('flutter');
  else if (target.closest('.ct-theme-toggle, input[type="checkbox"]')) void playSound('switch');
  else if (target.closest('.ct-nav-folder, .ct-nav-photos, .v2-note-paper, .gallery-marquee-item')) void playSound('paper');
  else if (target.closest('[data-puff-discovery="medal"]')) void playSound('chime');
  else if (target.closest('a[href], button, summary, [role="button"], [role="tab"]')) void playSound('tap');
}

function usePageSounds(pathname: string, chromeless: boolean) {
  useEffect(() => {
    if (chromeless) return;
    const arrive = () => { void playSound('arrival'); };
    let frame = 0;
    if (document.documentElement.classList.contains('ct-intro-active')) {
      window.addEventListener('intro:done', arrive, { once: true });
    } else {
      frame = requestAnimationFrame(arrive);
    }
    window.addEventListener('pointerdown', unlockSound, true);
    window.addEventListener('pointerup', unlockSound, true);
    window.addEventListener('keydown', unlockSound, true);

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (!document.documentElement.classList.contains('ct-intro-active')) void playSound('reveal');
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('main .ct-section, .ct-footer').forEach(section => {
      if (section.getBoundingClientRect().top >= innerHeight * .92) observer.observe(section);
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('intro:done', arrive);
      window.removeEventListener('pointerdown', unlockSound, true);
      window.removeEventListener('pointerup', unlockSound, true);
      window.removeEventListener('keydown', unlockSound, true);
    };
  }, [pathname, chromeless]);
}

export default function CuteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const chromeless =
    pathname === '/puff' || pathname.startsWith('/admin') || pathname.startsWith('/api');

  usePageSounds(pathname, chromeless);
  if (chromeless) return <>{children}</>;

  return (
    <>
      {pathname === '/' ? <SequentialPreloader /> : null}
      <div className="ct-shell" onPointerOverCapture={playHover} onClickCapture={playInteraction}>
        <CuteHeader />
        <PageTransition>{children}</PageTransition>
        <CuteFooter />
      </div>
    </>
  );
}
