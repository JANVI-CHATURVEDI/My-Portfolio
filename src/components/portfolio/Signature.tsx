'use client';

/**
 * Route B handwritten signature using Google Font "Pinyon Script" via next/font.
 * Renders a semantic sr-only <h1> and reveals the calligraphic script with a
 * left-to-right clip-path wipe on load (instant under prefers-reduced-motion).
 */
export default function Signature() {
  return (
    <div className="v2-signature-wrap">
      <h1 className="sr-only">Janvi</h1>
      <span className="v2-signature-text" aria-hidden="true">
        Janvi
      </span>
    </div>
  );
}
