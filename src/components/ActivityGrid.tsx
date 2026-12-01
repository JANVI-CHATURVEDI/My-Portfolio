'use client';

import type { CSSProperties } from 'react';

export const ACTIVITY_ACCENT = '#5b4be0';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function utcKey(d: Date) {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function levelOf(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  if (n === 2) return 2;
  if (n < 5) return 3;
  return 4;
}

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '').trim();
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  if (Number.isNaN(n)) return [91, 75, 224];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export interface ActivityGridProps {
  counts: Record<string, number>;
  weeks?: number;
  unit: string;
  accent?: string;
}

export default function ActivityGrid({
  counts,
  weeks = 53,
  unit,
  accent = ACTIVITY_ACCENT,
}: ActivityGridProps) {
  const now = new Date();
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay() - (weeks - 1) * 7);

  const columns = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const date = new Date(start);
      date.setUTCDate(start.getUTCDate() + w * 7 + d);
      const key = utcKey(date);
      return {
        key,
        count: counts[key] ?? 0,
        future: date.getTime() > today.getTime(),
      };
    })
  );

  const total = columns.reduce(
    (sum, col) => sum + col.reduce((s, cell) => s + (cell.future ? 0 : cell.count), 0),
    0
  );

  const monthLabels = columns.map((col, i) => {
    const first = new Date(`${col[0].key}T00:00:00Z`);
    if (i === 0) return MONTHS[first.getUTCMonth()];
    const prev = new Date(`${columns[i - 1][0].key}T00:00:00Z`);
    return first.getUTCMonth() !== prev.getUTCMonth() ? MONTHS[first.getUTCMonth()] : '';
  });

  const [r, g, b] = hexToRgb(accent);
  const cellColor = (level: number) =>
    level === 0
      ? 'rgb(var(--ink-rgb) / 0.08)'
      : `rgba(${r},${g},${b},${[0, 0.3, 0.52, 0.75, 1][level]})`;

  const renderSwatch = (level: number, i: number) => (
    <i
      key={i}
      className="ft-swatch"
      aria-hidden="true"
      style={{ background: cellColor(level) }}
    />
  );

  return (
    <div className="ft-grid" style={{ '--ft-weeks': weeks } as CSSProperties}>
      <div className="ft-grid-scroll">
        <div className="ft-heatwrap">
          <div className="ft-wdays" aria-hidden="true">
            <span />
            <span>Mon</span>
            <span />
            <span>Wed</span>
            <span />
            <span>Fri</span>
            <span />
          </div>
          <div className="ft-scroll">
            <div className="ft-months" aria-hidden="true">
              {monthLabels.map((label, i) => (
                <span key={i}>{label}</span>
              ))}
            </div>
            <div className="ft-heat" role="img" aria-label={`${total} ${unit}`}>
              {columns.map((col) =>
                col.map((cell) => (
                  <span
                    key={cell.key}
                    className="ft-cell"
                    data-level={cell.future ? -1 : levelOf(cell.count)}
                    style={
                      cell.future
                        ? undefined
                        : { background: cellColor(levelOf(cell.count)) }
                    }
                    title={cell.future ? undefined : `${cell.count} on ${cell.key}`}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="ft-grid-foot">
        <span className="ft-total">
          <b>{total}</b> {unit}
        </span>
        <span className="ft-legend">
          <span className="ft-legend-label">Less</span>
          {[0, 1, 2, 3, 4].map(renderSwatch)}
          <span className="ft-legend-label">More</span>
        </span>
      </div>
    </div>
  );
}
