'use client';

/**
 * Renders a semantic sr-only <h1> and reveals the greeting with a
 * left-to-right clip-path wipe on load (instant under prefers-reduced-motion).
 */
export default function Signature({ variant = 'hero' }: { variant?: 'hero' | 'footer' }) {
  const name = 'Janvi';

  return (
    <div className="v2-signature-wrap" data-variant={variant}>
      <h1 className="sr-only">{name}</h1>
      <span className="v2-signature-text" aria-hidden="true">
        {name}
      </span>
    </div>
  );
}
