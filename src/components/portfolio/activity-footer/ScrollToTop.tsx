'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { getLenis } from '../../../utils/scroll';

const SHOW_AFTER = 600;

/**
 * 44px circular scroll-to-top. Fades in after scrolling 600px, smooth-scrolls
 * to top, keyboard accessible. Positioned to clear the floating nav + puff.
 */
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(mq.matches);
    updateMotion();
    mq.addEventListener('change', updateMotion);

    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setVisible(y > SHOW_AFTER);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      mq.removeEventListener('change', updateMotion);
    };
  }, []);

  const scrollTop = () => {
    const lenis = getLenis();
    if (!reduced && lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    /* `<p>` inside footer so the floating puff avoids this region. */
    <p className="v2-af-totop-guard" aria-hidden={false}>
      <button
        type="button"
        className={`v2-af-totop${visible ? ' is-visible' : ''}`}
        aria-label="Scroll to top"
        onClick={scrollTop}
        tabIndex={visible ? 0 : -1}
      >
        <ArrowUp size={20} strokeWidth={2} aria-hidden="true" />
      </button>
    </p>
  );
}
