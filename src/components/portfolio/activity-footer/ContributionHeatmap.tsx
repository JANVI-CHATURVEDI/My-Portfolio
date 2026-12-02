'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  buildWeeks,
  formatCount,
  gridTotal,
  monthLabels,
  WEEKS,
  DAYS_PER_WEEK,
  type ActivitySource,
  type HeatCell,
} from '../../../lib/activity';

interface ContributionHeatmapProps {
  source: ActivitySource;
  /** Used for cross-fade keying + label noun. */
  tabKey: string;
  /** `contributions` / `submissions`. */
  noun: string;
  /** Singular tooltip noun. */
  tooltipNoun: string;
  reducedMotion: boolean;
}

interface Hovered {
  text: string;
  left: number;
  top: number;
}

function cellTooltipText(count: number, label: string, noun: string): string {
  return `${formatCount(count)} ${noun} on ${label}`;
}

/**
 * GitHub-style contribution heatmap: 53 weeks x 7 rows, ~11px rounded squares,
 * 3px gap, month labels top, Mon/Wed/Fri left. Horizontal scroll inside its own
 * container; starts scrolled to the most recent weeks. 5-level accent scale.
 */
export default function ContributionHeatmap({
  source,
  tabKey,
  noun,
  tooltipNoun,
  reducedMotion,
}: ContributionHeatmapProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState<Hovered | null>(null);
  const [stagger, setStagger] = useState(true);

  // Stable "today" for grid building once mounted (avoids hydration drift).
  const cells: HeatCell[] = useMemo(() => {
    if (!mounted) return [];
    return buildWeeks(source.available ? source.days : [], WEEKS, new Date());
  }, [mounted, source]);

  const labels = useMemo(() => monthLabels(cells, WEEKS), [cells]);
  const total = useMemo(() => {
    if (!source.available) return 0;
    const gridSum = gridTotal(cells);
    return gridSum > 0 ? gridSum : source.total;
  }, [cells, source]);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Only run the left-to-right cell stagger on first load.
  useEffect(() => {
    if (!mounted) return;
    setStagger(true);
    const t = window.setTimeout(() => setStagger(false), 650);
    return () => window.clearTimeout(t);
  }, [mounted]);

  // Keep scrolled to most recent weeks on wide screens only. On mobile the
  // full 53-week grid fits, so we leave it at scrollLeft 0.
  const scrollToEnd = () => {
    const el = scrollRef.current;
    if (!el) return;
    if (window.innerWidth < 640) {
      el.scrollLeft = 0;
      return;
    }
    el.scrollLeft = el.scrollWidth;
  };

  useLayoutEffect(() => {
    scrollToEnd();
  }, [cells, tabKey]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(scrollToEnd);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ---- tooltip ----
  const showTip = (cell: HeatCell, e: React.MouseEvent | React.FocusEvent) => {
    if (cell.future) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setHovered({
      text: cellTooltipText(cell.count, cell.label, tooltipNoun),
      left: rect.left + rect.width / 2,
      top: rect.top,
    });
  };
  const hideTip = () => setHovered(null);

  const available = source.available;

  return (
    <div className="v2-af-heatmap" role="tabpanel" id="v2-af-panel-activity" aria-labelledby={`v2-af-tab-${tabKey}`}>
      {!mounted ? (
        <div className="v2-af-heat-scroll" aria-hidden="true" />
      ) : !available ? (
        <FallbackGrid scrollRef={scrollRef} />
      ) : (
        <div
          key={tabKey}
          className={`v2-af-layer${reducedMotion ? '' : ' v2-af-fade'}`}
        >
          <div className="v2-af-heatwrap">
            <div className="v2-af-weekdays" aria-hidden="true">
              <span className="v2-af-wd" />
              <span className="v2-af-wd">Mon</span>
              <span className="v2-af-wd" />
              <span className="v2-af-wd">Wed</span>
              <span className="v2-af-wd" />
              <span className="v2-af-wd">Fri</span>
              <span className="v2-af-wd" />
            </div>

            <div className="v2-af-heat-scroll" ref={scrollRef}>
              <div className="v2-af-heat-inner">
                <div className="v2-af-months" aria-hidden="true">
                  {labels.map((label, i) => (
                    <span key={i} className="v2-af-month">
                      {label}
                    </span>
                  ))}
                </div>

                <div
                  className={`v2-af-cells${stagger && !reducedMotion ? ' v2-af-cells-anim' : ''}`}
                  role="img"
                  aria-label={`${formatCount(total)} ${noun} in the last year`}
                >
                  {cells.map((cell) => (
                    <span
                      key={cell.key}
                      className="v2-af-cell"
                      data-level={cell.level}
                      data-future={cell.future ? 'true' : 'false'}
                      style={{ '--af-col': cell.col } as React.CSSProperties}
                      onMouseEnter={(e) => showTip(cell, e)}
                      onMouseLeave={hideTip}
                      title={cell.future ? undefined : cellTooltipText(cell.count, cell.label, tooltipNoun)}
                      aria-hidden={cell.future ? 'true' : undefined}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {available && mounted && (
        <div className="v2-af-heat-foot">
          <p className="v2-af-total">
            <strong className="v2-af-total-num">{formatCount(total)}</strong>{' '}
            <span className="v2-af-total-rest">{noun} in the last year</span>
          </p>

          <div className="v2-af-legend" aria-label="Contribution scale">
            <span className="v2-af-legend-label">Less</span>
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span key={lvl} className="v2-af-cell v2-af-legend-cell" data-level={lvl} aria-hidden="true" />
            ))}
            <span className="v2-af-legend-label">More</span>
          </div>
        </div>
      )}

      {hovered && (
        <div
          className="v2-af-tip"
          role="tooltip"
          style={{ left: hovered.left, top: hovered.top }}
        >
          {hovered.text}
        </div>
      )}
    </div>
  );
}

function FallbackGrid({ scrollRef }: { scrollRef: React.RefObject<HTMLDivElement | null> }) {
  // Quiet fallback: empty level-0 grid + message inside the same card.
  const cells = Array.from({ length: WEEKS * DAYS_PER_WEEK });
  return (
    <div className="v2-af-layer">
      <div className="v2-af-heatwrap">
        <div className="v2-af-weekdays" aria-hidden="true">
          <span className="v2-af-wd" />
          <span className="v2-af-wd">Mon</span>
          <span className="v2-af-wd" />
          <span className="v2-af-wd">Wed</span>
          <span className="v2-af-wd" />
          <span className="v2-af-wd">Fri</span>
          <span className="v2-af-wd" />
        </div>
        <div className="v2-af-heat-scroll" ref={scrollRef}>
          <div className="v2-af-heat-inner">
            <div className="v2-af-months" aria-hidden="true" />
            <div className="v2-af-cells" aria-hidden="true">
              {cells.map((_, i) => (
                <span key={i} className="v2-af-cell" data-level={0} data-future="false" />
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="v2-af-fallback" role="status">
        activity unavailable right now
      </p>
    </div>
  );
}
