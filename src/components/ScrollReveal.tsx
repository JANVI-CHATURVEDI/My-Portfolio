'use client';

import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  '.v2-work-header',
  '.v2-project-card',
  '.v2-projects-intro',
  '.v2-archive-card',
  '#experience > .shell > .mt-9',
  '#offclock > .shell > .mt-9',
  '.v2-af-activity',
  '.v2-af-footer',
  '.pj > .pj-card',
].join(',');

const PROJECT_ROW_PAUSE = 900;

interface GridRevealState {
  columns: number;
  rows: HTMLElement[][];
  intersecting: Set<HTMLElement>;
  pending: Set<HTMLElement>;
  startedRows: Set<number>;
  allowedRows: Set<number>;
  timers: Map<number, number>;
}

interface GridCardPosition {
  grid: HTMLElement;
  row: number;
  column: number;
}

export default function ScrollReveal() {
  useEffect(() => {
    const targets = new Set<Element>();
    const gridStates = new WeakMap<HTMLElement, GridRevealState>();
    const allGridStates = new Set<GridRevealState>();
    const gridPositions = new WeakMap<HTMLElement, GridCardPosition>();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const supportsObserver = 'IntersectionObserver' in window;
    let observer: IntersectionObserver | null = null;

    const scheduleNextRow = (state: GridRevealState, row: number) => {
      const nextRow = row + 1;
      if (nextRow >= state.rows.length || state.allowedRows.has(nextRow) || state.timers.has(nextRow)) return;

      const timer = window.setTimeout(() => {
        state.timers.delete(nextRow);
        state.allowedRows.add(nextRow);
        state.rows[nextRow].forEach((card) => {
          if (!state.intersecting.has(card)) return;
          state.pending.delete(card);
          card.dataset.scrollRevealDone = 'false';
          card.classList.add('scroll-reveal-visible');
          const position = gridPositions.get(card);
          if (position && !state.startedRows.has(position.row)) {
            state.startedRows.add(position.row);
            scheduleNextRow(state, position.row);
          }
        });
      }, PROJECT_ROW_PAUSE);
      state.timers.set(nextRow, timer);
    };

    if (!reducedMotion && supportsObserver) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;
          const position = gridPositions.get(element);
          if (!position) {
            if (entry.isIntersecting) element.classList.add('scroll-reveal-visible');
            return;
          }

          const state = gridStates.get(position.grid);
          if (!state) return;

          if (entry.isIntersecting) {
            state.intersecting.add(element);
            const earlierRowActive = state.rows
              .slice(0, position.row)
              .some((row, rowIndex) =>
                state.startedRows.has(rowIndex) || row.some((card) => state.intersecting.has(card)),
              );
            if (!earlierRowActive) state.allowedRows.add(position.row);

            if (state.allowedRows.has(position.row)) {
              state.pending.delete(element);
              element.dataset.scrollRevealDone = 'false';
              element.classList.add('scroll-reveal-visible');
              if (!state.startedRows.has(position.row)) {
                state.startedRows.add(position.row);
                scheduleNextRow(state, position.row);
              }
            } else {
              state.pending.add(element);
            }
            return;
          }

          state.intersecting.delete(element);
          state.pending.delete(element);
        });
      }, {
        threshold: 0,
        rootMargin: '0px',
      });
    }

    const prepareProjectGrids = () => {
      document.querySelectorAll<HTMLElement>('.v2-projects-grid').forEach((grid) => {
        const cards = Array.from(grid.children).filter((child): child is HTMLElement =>
          child instanceof HTMLElement && child.matches('.v2-project-card'),
        );
        const columns = window.matchMedia('(max-width: 767px)').matches ? 1 : 2;
        const current = gridStates.get(grid);
        if (current && current.columns === columns && current.rows.flat().length === cards.length) return;
        current?.timers.forEach((timer) => window.clearTimeout(timer));
        if (current) allGridStates.delete(current);
        const rows: HTMLElement[][] = [];
        cards.forEach((card, index) => {
          const row = Math.floor(index / columns);
          const column = index % columns;
          rows[row] ??= [];
          rows[row].push(card);
          gridPositions.set(card, { grid, row, column });
          (card as HTMLElement).style.setProperty('--scroll-reveal-delay', `${column * 60}ms`);
        });
        gridStates.set(grid, {
          columns,
          rows,
          intersecting: new Set(),
          pending: new Set(),
          startedRows: new Set(),
          allowedRows: new Set([0]),
          timers: new Map(),
        });
        allGridStates.add(gridStates.get(grid)!);
      });
    };

    const scan = () => {
      if (!reducedMotion && observer) prepareProjectGrids();
      document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
        if (targets.has(element)) return;
        targets.add(element);
        element.classList.add('scroll-reveal');

        if (reducedMotion || !observer) {
          element.classList.add('scroll-reveal-visible');
          return;
        }

        if (!gridPositions.has(element as HTMLElement)) {
          const siblings = element.parentElement
            ? Array.from(element.parentElement.children).filter((child) => child.matches(REVEAL_SELECTOR))
            : [];
          const index = Math.max(0, siblings.indexOf(element));
          (element as HTMLElement).style.setProperty('--scroll-reveal-delay', `${Math.min(index, 3) * 140}ms`);
        }

        observer.observe(element);
      });
    };

    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer?.disconnect();
      allGridStates.forEach((state) => state.timers.forEach((timer) => window.clearTimeout(timer)));
    };
  }, []);

  return null;
}
