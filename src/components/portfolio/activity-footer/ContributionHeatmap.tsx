'use client';

import { useMemo, useState } from 'react';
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
  /** Identifies the selected panel and its accessible label. */
  tabKey: string;
  /** `contributions` / `submissions`. */
  noun: string;
  /** Singular tooltip noun. */
  tooltipNoun: string;
  today: string;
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
 * GitHub-style contribution heatmap: 53 weeks x 7 rows, responsive square cells,
 * month labels top, Mon/Wed/Fri left, and a 5-level accent scale.
 */
export default function ContributionHeatmap({
  source,
  tabKey,
  noun,
  tooltipNoun,
  today,
}: ContributionHeatmapProps) {
  const [hovered, setHovered] = useState<Hovered | null>(null);

  const cells: HeatCell[] = useMemo(() => {
    return buildWeeks(
      source.available ? source.days : [],
      WEEKS,
      new Date(`${today}T00:00:00Z`),
    );
  }, [source, today]);

  const labels = useMemo(() => monthLabels(cells, WEEKS), [cells]);
  const total = useMemo(() => {
    if (!source.available) return 0;
    const gridSum = gridTotal(cells);
    return gridSum > 0 ? gridSum : source.total;
  }, [cells, source]);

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
      {!available ? (
        <FallbackGrid />
      ) : (
        <div key={tabKey} className="v2-af-layer">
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

            <div className="v2-af-heat-grid">
              <div className="v2-af-heat-inner">
                <div className="v2-af-months" aria-hidden="true">
                  {labels.map((label, i) => (
                    <span key={i} className="v2-af-month">
                      {label}
                    </span>
                  ))}
                </div>

                <div
                  className="v2-af-cells"
                  role="img"
                  aria-label={`${formatCount(total)} ${noun} in the last year`}
                >
                  {cells.map((cell) => (
                    <span
                      key={cell.key}
                      className="v2-af-cell"
                      data-level={cell.level}
                      data-future={cell.future ? 'true' : 'false'}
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

      {available && (
        <div className="v2-af-heat-foot">
          <p className="v2-af-total">
            <strong className="v2-af-total-num">{formatCount(total)}</strong>{' '}
            <span className="v2-af-total-rest">{noun} in the last year</span>
          </p>

          <div className="v2-af-legend" aria-label="Contribution scale">
            <span className="v2-af-legend-label">Less</span>
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span key={lvl} className="v2-af-cell" data-level={lvl} aria-hidden="true" />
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

function FallbackGrid() {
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
        <div className="v2-af-heat-grid">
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
