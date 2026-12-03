'use client';

import { Code2 } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { getTechIcon } from '../../data/techIcons';

interface TechStackIconsProps {
  tech: string[];
  layout?: 'stack' | 'row' | 'icons';
  iconOnlyFallback?: boolean;
}

const MAX_VISIBLE = 4;

/**
 * Stacked 28px circular tech badges with negative overlap that fan out smoothly
 * on card/stack hover, keyboard focus-within, or touch tap.
 */
export default function TechStackIcons({
  tech,
  layout = 'stack',
  iconOnlyFallback = false,
}: TechStackIconsProps) {
  const [touchOpen, setTouchOpen] = useState(false);
  const stackRef = useRef<HTMLDivElement>(null);

  const isExpandedLayout = layout !== 'stack';
  const visible = isExpandedLayout ? tech : tech.slice(0, MAX_VISIBLE);
  const overflow = isExpandedLayout ? [] : tech.slice(MAX_VISIBLE);
  const totalCount = visible.length + (overflow.length > 0 ? 1 : 0);

  useEffect(() => {
    if (!touchOpen) return;
    const onOutside = (e: PointerEvent) => {
      if (stackRef.current && !stackRef.current.contains(e.target as Node)) {
        setTouchOpen(false);
      }
    };
    document.addEventListener('pointerdown', onOutside, { passive: true });
    return () => document.removeEventListener('pointerdown', onOutside);
  }, [touchOpen]);

  return (
    <div
      ref={stackRef}
      className={`v2-tech-stack${layout === 'row' ? ' v2-tech-stack-row' : ''}${layout === 'icons' ? ' v2-tech-stack-icons' : ''}${touchOpen ? ' is-open' : ''}`}
      aria-label={`Technologies: ${tech.join(', ')}`}
    >
      {visible.map((name, idx) => {
        const meta = getTechIcon(name);
        const Icon = meta?.icon;
        const style = {
          '--i': idx,
          zIndex: totalCount - idx,
          ...(meta
            ? {
                '--brand-dark': meta.colorDark,
                '--brand-light': meta.colorLight,
              }
            : {}),
        } as CSSProperties;

        return (
          <button
            key={name}
            type="button"
            className="v2-tech-item"
            style={style}
            aria-label={meta?.name ?? name}
            onClick={(e) => {
              e.stopPropagation();
              setTouchOpen((prev) => !prev);
            }}
          >
            {Icon ? (
              <Icon size={16} aria-hidden="true" />
            ) : iconOnlyFallback ? (
              <Code2 size={16} aria-hidden="true" />
            ) : (
              <span className="v2-tech-fallback" aria-hidden="true">
                {name.slice(0, 2)}
              </span>
            )}
            <span className="v2-tech-tooltip" role="tooltip">
              {meta?.name ?? name}
            </span>
          </button>
        );
      })}

      {overflow.length > 0 && (
        <button
          type="button"
          className="v2-tech-item v2-tech-more"
          style={
            {
              '--i': visible.length,
              zIndex: 1,
            } as CSSProperties
          }
          aria-label={`More technologies: ${overflow.join(', ')}`}
          onClick={(e) => {
            e.stopPropagation();
            setTouchOpen((prev) => !prev);
          }}
        >
          <span aria-hidden="true">+{overflow.length}</span>
          <span className="v2-tech-tooltip" role="tooltip">
            {overflow.join(', ')}
          </span>
        </button>
      )}
    </div>
  );
}
