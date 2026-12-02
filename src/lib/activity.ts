/**
 * Shared types + helpers for the portfolio activity and footer section.
 * Nothing here is hardcoded sample data — real values are fetched server-side.
 */

export type ActivityLevel = 0 | 1 | 2 | 3 | 4;

/** Normalized shape for both GitHub + LeetCode sources. */
export interface ActivityDay {
  /** ISO calendar day, `YYYY-MM-DD` (UTC). */
  date: string;
  /** Raw count for the day (contributions or submissions). */
  count: number;
  /** 0-4 bucket for the 5-step accent scale. */
  level: ActivityLevel;
}

/** Result of a server-side source fetch. `available` is false on any failure. */
export interface ActivitySource {
  available: boolean;
  days: ActivityDay[];
  /** Sum of counts in the last year (real data). */
  total: number;
  /** Singular noun for labels, e.g. "contributions" / "submissions". */
  noun: string;
}

export const WEEKS = 53;
export const DAYS_PER_WEEK = 7;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

/**
 * Deterministic 0-4 bucket from a raw count.
 * level 0 = none, 1 = low, 2 = medium, 3 = high, 4 = max.
 */
export function levelOf(count: number): ActivityLevel {
  if (!Number.isFinite(count) || count <= 0) return 0;
  if (count === 1) return 1;
  if (count <= 3) return 2;
  if (count <= 6) return 3;
  return 4;
}

/** `YYYY-MM-DD` for a Date in UTC. */
export function utcDayKey(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export interface HeatCell {
  key: string;
  /** `YYYY-MM-DD`. */
  date: string;
  count: number;
  level: ActivityLevel;
  /** Day is after today; rendered as empty level-0, no tooltip. */
  future: boolean;
  /** 0-based column index (week) for stagger ordering. */
  col: number;
  /** 0-based row index (weekday). */
  row: number;
  /** `Mon, Mar 3` style label. */
  label: string;
}

function dayLabel(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  const wd = WEEKDAYS[d.getUTCDay()];
  const mon = MONTHS[d.getUTCMonth()];
  return `${wd}, ${mon} ${d.getUTCDate()}`;
}

/**
 * Build a `weeks` x 7 grid (column-major weeks, Sunday-first) ending on the
 * current week, aligned like a GitHub contribution calendar.
 */
export function buildWeeks(
  days: ActivityDay[],
  weeks: number = WEEKS,
  now: Date = new Date()
): HeatCell[] {
  const byDate = new Map<string, number>();
  for (const d of days) {
    if (!d || typeof d.date !== 'string') continue;
    byDate.set(d.date, (byDate.get(d.date) ?? 0) + (Number(d.count) || 0));
  }

  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const start = new Date(today);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay() - (weeks - 1) * 7);

  const cells: HeatCell[] = [];
  for (let col = 0; col < weeks; col++) {
    for (let row = 0; row < DAYS_PER_WEEK; row++) {
      const date = new Date(start);
      date.setUTCDate(start.getUTCDate() + col * 7 + row);
      const key = utcDayKey(date);
      const future = date.getTime() > today.getTime();
      const count = future ? 0 : byDate.get(key) ?? 0;
      cells.push({
        key: `${key}-${col}`,
        date: key,
        count,
        level: future ? 0 : levelOf(count),
        future,
        col,
        row,
        label: dayLabel(key),
      });
    }
  }
  return cells;
}

/** Month abbreviation for the first column of each month (top labels). */
export function monthLabels(cells: HeatCell[], weeks: number = WEEKS): string[] {
  const labels = new Array<string>(weeks).fill('');
  const starts: { col: number; month: number }[] = [];
  let lastMonth = -1;
  for (let col = 0; col < weeks; col++) {
    const first = cells[col * DAYS_PER_WEEK];
    if (!first) continue;
    const d = new Date(`${first.date}T00:00:00Z`);
    const m = d.getUTCMonth();
    if (m !== lastMonth) {
      starts.push({ col, month: m });
      lastMonth = m;
    }
  }
  // A month only gets a label if it spans at least two weeks. This drops a
  // stub month at the start of the range (e.g. the final week of the previous
  // month) whose label would otherwise sit on top of the next month's label.
  for (let i = 0; i < starts.length; i++) {
    const next = i + 1 < starts.length ? starts[i + 1].col : weeks;
    if (next - starts[i].col < 2) continue;
    labels[starts[i].col] = MONTHS[starts[i].month];
  }
  return labels;
}

/** Sum of real counts over non-future cells. */
export function gridTotal(cells: HeatCell[]): number {
  return cells.reduce((sum, c) => sum + (c.future ? 0 : c.count), 0);
}

/** `1,647` style formatting. */
export function formatCount(n: number): string {
  return n.toLocaleString('en-US');
}

/** 1st / 2nd / 3rd / 4th ... ordinal, e.g. `650th`. */
export function ordinal(n: number): string {
  const v = Math.abs(Math.trunc(n));
  const mod100 = v % 100;
  const mod10 = v % 10;
  let suffix = 'th';
  if (mod100 < 11 || mod100 > 13) {
    if (mod10 === 1) suffix = 'st';
    else if (mod10 === 2) suffix = 'nd';
    else if (mod10 === 3) suffix = 'rd';
  }
  return `${v}${suffix}`;
}

export function emptySource(noun: string): ActivitySource {
  return { available: false, days: [], total: 0, noun };
}
