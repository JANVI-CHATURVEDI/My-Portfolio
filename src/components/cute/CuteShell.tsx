'use client';

import { usePathname } from 'next/navigation';
import { useEffect, type MouseEvent, type PointerEvent } from 'react';
import { playSound, unlockSound } from '../../lib/sound';
import { observeReveals } from './page-motion';
import PageTransition from '../PageTransition';
import CuteHeader from './CuteHeader';
import CuteFooter from './CuteFooter';
import SequentialPreloader from '../SequentialPreloader';

const hoverTargets = [
  '.ct-header-row a', '.ct-portrait', '.ct-footer-socials a', '.ct-all-projects', '.v2-af-tab',
  '.ct-theme-toggle', '.ct-btn', '.ct-social', '.ct-role',
  '.ct-case-more a', '.ct-case-index a', '.ct-case-source', '.ct-education-card', '.gallery-marquee-item',
  '.v2-component-library-card', '.v2-component-icon-button', '.v2-component-doc-tabs button',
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
  if (target.closest('.ct-sound, .v2-af-tab, :disabled, [aria-disabled="true"]')) return;
  if (target.closest('.ct-butterfly')) void playSound('flutter');
  else if (target.closest('.ct-case-checks summary, .ct-case-index a')) void playSound('ink');
  else if (target.closest('[data-puff-control="copy-code"]')) void playSound('paper');
  else if (target.closest('.v2-component-doc-tabs button, .v2-quick-note-source-tabs button')) void playSound('pixels');
  else if (target.closest('.ct-theme-toggle, input[type="checkbox"]')) void playSound('switch');
  else if (target.closest('.ct-nav-folder, .ct-nav-photos, .v2-note-paper, .gallery-marquee-item')) void playSound('paper');
  else if (target.closest('[data-puff-discovery="medal"]')) void playSound('chime');
  else if (target.closest('a[href], button, summary, [role="button"], [role="tab"]')) void playSound('tap');
}

function usePageSounds(pathname: string, disabled: boolean) {
  useEffect(() => {
    if (disabled) return;
    let disconnect: (() => void) | undefined;
    const arrive = () => {
      void playSound('arrival');
      const content = document.querySelector('.ct-page-transition main, .puff-page');
      if (content) disconnect = observeReveals(content);
    };
    let frame = 0;
    if (document.documentElement.classList.contains('ct-intro-active')) {
      window.addEventListener('intro:done', arrive, { once: true });
    } else {
      frame = requestAnimationFrame(arrive);
    }
    window.addEventListener('pointerdown', unlockSound, true);
    window.addEventListener('pointerup', unlockSound, true);
    window.addEventListener('keydown', unlockSound, true);

    return () => {
      cancelAnimationFrame(frame);
      disconnect?.();
      window.removeEventListener('intro:done', arrive);
      window.removeEventListener('pointerdown', unlockSound, true);
      window.removeEventListener('pointerup', unlockSound, true);
      window.removeEventListener('keydown', unlockSound, true);
    };
  }, [pathname, disabled]);
}

export default function CuteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const privatePage = pathname.startsWith('/admin') || pathname.startsWith('/api');
  usePageSounds(pathname, privatePage);
  if (privatePage || pathname === '/puff') return <>{children}</>;

  return (
    <>
      {pathname === '/classic' ? <SequentialPreloader /> : null}
      <div className="ct-shell" onPointerOverCapture={playHover} onClickCapture={playInteraction}>
        <CuteHeader />
        <PageTransition>{children}</PageTransition>
        <CuteFooter />
      </div>
    </>
  );
}
