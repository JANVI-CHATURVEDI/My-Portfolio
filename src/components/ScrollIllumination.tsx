'use client';

import { useEffect } from 'react';

const TEXT_SELECTOR = [
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'a', 'button', 'li',
  'blockquote', 'figcaption', 'label', 'small', 'summary', 'dt', 'dd',
  'span', 'strong', 'em', 'b', 'i', 'code', 'th', 'td',
].join(',');

const VISUAL_SELECTOR = 'img, video, canvas, iframe, picture';
const MIN_BRIGHTNESS = 0.62;

function smoothstep(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export default function ScrollIllumination() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targets: HTMLElement[] = [];
    let frame = 0;

    const collectTargets = () => {
      const candidates = Array.from(document.querySelectorAll<HTMLElement>(TEXT_SELECTOR))
        .filter((element) =>
          element.textContent?.trim() &&
          !element.classList.contains('sr-only') &&
          !element.style.opacity &&
          !element.closest('#ct-intro') &&
          !element.querySelector(VISUAL_SELECTOR)
        );
      const candidateSet = new Set(candidates);

      targets = candidates.filter((element) => {
        let parent = element.parentElement;
        while (parent && parent !== document.body) {
          if (candidateSet.has(parent)) return false;
          parent = parent.parentElement;
        }
        return true;
      });
    };

    const updateBrightness = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const fadeHeight = viewportHeight * 0.07;

      for (const element of targets) {
        const bounds = element.getBoundingClientRect();
        const center = (bounds.top + bounds.bottom) / 2;
        const distanceFromEdge = Math.min(center, viewportHeight - center);
        const edgeProgress = fadeHeight > 0 ? distanceFromEdge / fadeHeight : 1;
        const brightness = MIN_BRIGHTNESS + (1 - MIN_BRIGHTNESS) * smoothstep(edgeProgress);
        element.style.setProperty('--scroll-illumination', brightness.toFixed(3));
        element.classList.add('scroll-illumination-target');
      }
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateBrightness);
    };

    const mutations = new MutationObserver(() => {
      collectTargets();
      scheduleUpdate();
    });

    const start = () => {
      collectTargets();
      scheduleUpdate();
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate, { passive: true });
      mutations.observe(document.body, { childList: true, characterData: true, subtree: true });
    };

    if (document.documentElement.classList.contains('ct-intro-active')) {
      window.addEventListener('intro:done', start, { once: true });
    } else {
      start();
    }

    return () => {
      window.removeEventListener('intro:done', start);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      mutations.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      for (const element of targets) {
        element.classList.remove('scroll-illumination-target');
        element.style.removeProperty('--scroll-illumination');
      }
    };
  }, []);

  return null;
}
