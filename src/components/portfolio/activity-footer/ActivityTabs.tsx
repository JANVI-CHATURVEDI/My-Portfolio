'use client';

import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';

export type ActivityTab = 'github' | 'leetcode';

interface ActivityTabsProps {
  active: ActivityTab;
  onChange: (tab: ActivityTab) => void;
}

const TABS: { id: ActivityTab; label: string }[] = [
  { id: 'github', label: 'github' },
  { id: 'leetcode', label: 'leetcode' },
];

/**
 * Two-option text toggle. `role="tablist"`, active option gets a 2px accent
 * underline that slides between options (250ms). Keyboard: arrow keys + Home/End.
 */
export default function ActivityTabs({ active, onChange }: ActivityTabsProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<ActivityTab, HTMLButtonElement | null>>({
    github: null,
    leetcode: null,
  });
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [ready, setReady] = useState(false);

  const measure = useCallback(() => {
    const list = listRef.current;
    const el = tabRefs.current[active];
    if (!list || !el) return;
    const listRect = list.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    setIndicator({ left: rect.left - listRect.left, width: rect.width });
    setReady(true);
  }, [active]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [measure]);

  const focusTab = (id: ActivityTab) => {
    tabRefs.current[id]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = TABS.findIndex((t) => t.id === active);
    let next: number | null = null;
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowUp':
        next = (idx - 1 + TABS.length) % TABS.length;
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        next = (idx + 1) % TABS.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = TABS.length - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    const id = TABS[next].id;
    onChange(id);
    // move focus after selection
    window.requestAnimationFrame(() => focusTab(id));
  };

  return (
    <div className="v2-af-tabs" role="tablist" aria-label="Activity source" ref={listRef} onKeyDown={onKeyDown}>
      {TABS.map((tab, i) => {
        const selected = tab.id === active;
        return (
          <span key={tab.id} className="v2-af-tab-slot">
            {i > 0 && (
              <span className="v2-af-tab-sep" aria-hidden="true">
                /
              </span>
            )}
            <button
              type="button"
              role="tab"
              id={`v2-af-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls="v2-af-panel-activity"
              tabIndex={selected ? 0 : -1}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              className={`v2-af-tab${selected ? ' is-active' : ''}`}
              onClick={() => onChange(tab.id)}
            >
              {tab.label}
            </button>
          </span>
        );
      })}
      <span
        className={`v2-af-tab-indicator${ready ? ' is-ready' : ''}`}
        aria-hidden="true"
        style={{
          width: `${indicator.width}px`,
          transform: `translateX(${indicator.left}px)`,
        }}
      />
    </div>
  );
}
