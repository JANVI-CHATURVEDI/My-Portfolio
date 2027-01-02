import { playEntrance, type EntranceSound } from '../../lib/sound';

const cues: Record<string, EntranceSound> = {
  '.ct-bio': 'ink',
  '.ct-hero-actions': 'settle',
  '.v2-af-layer': 'pixels',
  '.ct-project-row': 'window',
  '.ct-section-head': 'reveal',
  '.ct-timeline-item': 'settle',
  '.ct-stack-card': 'pixels',
  '.ct-all-projects': 'settle',
  '.v2-note-shelf-heading': 'reveal',
  '.v2-note-paper-grid': 'paperSlide',
  '.v2-kept-notes': 'window',
  '.ct-archive-head, .ct-archive-development': 'ink',
  '.ct-case-header, .ct-case-title': 'reveal',
  '.ct-case-screenshot, .ct-case-more li': 'window',
  '.ct-case-features, .ct-case-workflow, .ct-case-evidence, .ct-case-stack': 'settle',
  '.ct-education-card, .ct-cert-list > li': 'settle',
  '.ct-offclock-photo, .ct-quote': 'paperSlide',
  '.ct-offclock-copy': 'ink',
  '.v2-component-intro, .v2-component-doc-header': 'ink',
  '.v2-component-library-card, .v2-component-doc-section': 'window',
  '.puff-sky h1, .puff-sky h2': 'reveal',
  '.puff-sky .creature': 'settle',
};
const selectors = Object.keys(cues);
const targets = selectors.join(',');

function animateContent(element: Element, delay: number) {
  const enter = (target: Element, frames: Keyframe[], offset = 0, duration = 520) => {
    target.animate(frames, {
      duration, delay: delay + offset, easing: 'cubic-bezier(.19,.82,.24,1)', fill: 'backwards',
    });
  };
  const lift = [{ opacity: .42, translate: '0 13px' }, { opacity: 1, translate: '0 0' }];

  if (element.matches('.ct-hero-top, .ct-about-top')) {
    const portrait = element.querySelector('.ct-portrait-shell');
    if (portrait) enter(portrait, [
      { rotate: '-6deg', scale: '.9', translate: '0 8px' },
      { rotate: '1.5deg', scale: '1.025', translate: '0 -1px', offset: .64 },
      { rotate: '0deg', scale: '1', translate: '0 0' },
    ], 0, 650);
  } else if (element.matches('.ct-bio')) {
    element.querySelectorAll('p').forEach((p, i) => enter(p, lift, i * 65));
    const underline = element.querySelector('.ct-ink-underline');
    if (underline) enter(underline, [
      { backgroundSize: '0% .36em', backgroundPosition: 'left bottom' },
      { backgroundSize: '100% .36em', backgroundPosition: 'left bottom' },
    ], 95, 490);
  } else if (element.matches('.ct-hero-actions')) {
    element.querySelectorAll('a').forEach((a, i) => enter(a, [
      { translate: '0 9px', scale: '.93', opacity: .55 },
      { translate: '0 -2px', scale: '1.02', opacity: 1, offset: .68 },
      { translate: '0 0', scale: '1' },
    ], i * 42, 420));
  } else if (element.matches('.v2-af-layer')) {
    const grid = element.querySelector('.v2-af-cells');
    if (grid) {
      const sweep = {
        maskImage: 'linear-gradient(90deg, black 45%, #0004 55%)',
        maskSize: '225% 100%',
      };
      enter(grid, [
        { ...sweep, maskPosition: '100% 0' },
        { ...sweep, maskPosition: '0% 0' },
      ], 0, 620);
    }
  } else if (element.matches('.ct-case-features, .ct-case-workflow')) {
    element.querySelectorAll('li').forEach((item, i) => enter(item, lift, Math.min(i, 5) * 52));
  } else if (element.matches('.ct-case-screenshot, .ct-offclock-photo, .v2-component-library-card')) {
    enter(element, [
      { opacity: .56, translate: '0 14px', scale: '.975' },
      { opacity: 1, translate: '0 0', scale: '1' },
    ], 0, 610);
  } else if (!element.matches('.v2-note-paper-grid')) {
    enter(element, lift);
    const mark = element.querySelector('.ct-title-mark, .ct-timeline-marker');
    if (mark) enter(mark, [
      { scale: '.25', rotate: '-45deg' },
      { scale: '1.2', rotate: '9deg', offset: .65 },
      { scale: '1', rotate: '0deg' },
    ], 70);
  }
}

export function observeReveals(page: Element) {
  const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const timers = new Set<number>();
  const seen = new WeakSet<Element>();
  const observer = new IntersectionObserver(entries => {
    let group = 0;
    const sounded = new Set<EntranceSound>();
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || seen.has(target)) continue;
      observer.unobserve(target);
      seen.add(target);
      const selector = selectors.find(selector => target.matches(selector));
      const cue = selector && cues[selector];
      const grouped = cue && sounded.has(cue);
      const delay = motion.matches ? Math.min(group, 450) : 0;
      group += grouped ? 55 : 155;
      if (motion.matches) animateContent(target, delay);
      if (!cue || grouped) continue;
      sounded.add(cue);
      const timer = window.setTimeout(() => {
        timers.delete(timer);
        const bounds = target.getBoundingClientRect();
        if (bounds.width && bounds.bottom > 0 && bounds.top < innerHeight) playEntrance(cue);
      }, delay);
      timers.add(timer);
    }
  }, { rootMargin: '0px 0px -24px 0px' });

  const register = (root: Element) => {
    if (root.matches(targets)) observer.observe(root);
    root.querySelectorAll(targets).forEach(element => observer.observe(element));
  };
  const hero = page.querySelector('.ct-hero-top, .ct-about-top');
  if (hero) observer.observe(hero);
  register(page);
  const streamed = new MutationObserver(records => {
    for (const record of records) {
      record.addedNodes.forEach(node => {
        if (node instanceof Element) register(node);
      });
    }
  });
  if (page.matches('.v2-component-library')) streamed.observe(page, { childList: true });
  page.querySelectorAll('.ct-hero, .ct-projects, .ct-archive-list, .ct-notes-section').forEach(container => {
    streamed.observe(container, { childList: true, subtree: container.matches('.ct-hero') });
  });
  return () => {
    streamed.disconnect();
    observer.disconnect();
    timers.forEach(timer => window.clearTimeout(timer));
  };
}
