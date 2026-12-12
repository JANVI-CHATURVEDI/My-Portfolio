'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Hydration-safe reduced-motion flag for components that animate on mount.
 * Stays `false` for the first render so server and client markup match.
 */
export function useHydratedReducedMotion(): boolean {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return mounted && !!reduced;
}
