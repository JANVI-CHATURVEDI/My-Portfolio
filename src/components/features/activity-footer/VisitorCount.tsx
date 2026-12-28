'use client';

import { useEffect, useState } from 'react';
import { ordinal } from '../../../lib/activity';

const SESSION_FLAG = 'janvi:visitor-counted';

export default function VisitorCount() {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    let already = false;
    try {
      already = window.sessionStorage.getItem(SESSION_FLAG) === '1';
    } catch {
      already = false;
    }

    if (already) {
      try {
        const saved = window.sessionStorage.getItem(`${SESSION_FLAG}:n`);
        const count = Number(saved);
        if (Number.isSafeInteger(count) && count > 0) setLabel(ordinal(count));
      } catch {
        setLabel(null);
      }
      return;
    }

    (async () => {
      try {
        const res = await fetch('/api/v2/visitor', { method: 'POST', signal: controller.signal });
        if (!res.ok) return;
        const json = await res.json();
        if (json?.configured !== true) return;
        const count = Number(json?.count);
        if (!Number.isSafeInteger(count) || count < 1 || controller.signal.aborted) return;
        setLabel(ordinal(count));
        try {
          window.sessionStorage.setItem(`${SESSION_FLAG}:n`, String(count));
          window.sessionStorage.setItem(SESSION_FLAG, '1');
        } catch {
          return;
        }
      } catch {
        if (!controller.signal.aborted) setLabel(null);
      }
    })();

    return () => controller.abort();
  }, []);

  if (!label) return null;
  return <span className="v2-af-visitor"> · {label} visitor</span>;
}
