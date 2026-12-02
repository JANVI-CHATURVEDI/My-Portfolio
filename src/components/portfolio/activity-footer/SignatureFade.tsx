'use client';

import { useEffect, useRef, useState } from 'react';
import Signature from '../Signature';
import { usePrefersReducedMotion } from '../../../lib/reduced-motion';

/**
 * Reuses the hero `Signature` component, scoped ~120px, currentColor, no
 * wipe animation — just a gentle fade-in on scroll into view.
 */
export default function SignatureFade() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={`v2-af-signature${visible || reduced ? ' is-visible' : ''}`}
    >
      <Signature />
    </div>
  );
}
