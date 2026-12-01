'use client';

import { useEffect, useState } from 'react';
import { ordinal } from '../../../lib/activity';

const SESSION_FLAG = 'janvi:visitor-counted';

/**
 * Optional visitor counter. If Vercel KV / Upstash is configured, INCRs once
 * per session and shows the ordinal ("650th"). Otherwise renders nothing
 * (keeps just "Kanpur, India"). Failures are silent.
 */
export default function VisitorCount() {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    let already = false;
    try {
      already = window.sessionStorage.getItem(SESSION_FLAG) === '1';
    } catch {
      already = false;
    }

    // If already counted this session, we don't re-INCR. We still need the
    // current count, so re-read isn't possible; only show it if we captured it.
    if (already) {
      try {
        const saved = window.sessionStorage.getItem(`${SESSION_FLAG}:n`);
        if (saved && !cancelled) setLabel(ordinal(Number(saved)));
      } catch {
        /* ignore */
      }
      return;
    }

    (async () => {
      try {
        const res = await fetch('/api/v2/visitor', { method: 'POST' });
        if (!res.ok) return;
        const json = await res.json();
        if (json?.configured !== true) return;
        const n = Number(json?.count);
        if (!Number.isFinite(n)) return;
        try {
          window.sessionStorage.setItem(SESSION_FLAG, '1');
          window.sessionStorage.setItem(`${SESSION_FLAG}:n`, String(n));
        } catch {
          /* ignore */
        }
        if (!cancelled) setLabel(ordinal(n));
      } catch {
        /* silent fallback */
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (!label) return null;
  return <span className="v2-af-visitor"> · {label} visitor</span>;
}
