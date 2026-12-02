'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { EASE } from '../../lib/motion';
import { createCommandItems } from '../command-palette/buildItems';
import { useCommandPalette } from '../command-palette/useCommandPalette';
import type { CommandItem, CommandItemsBuilder } from '../command-palette/types';

function KbdBadge({ keys }: { keys: string[] }) {
  return (
    <span className="v2-cmd-kbd-group" aria-hidden="true">
      {keys.map((k) => (
        <kbd key={k} className="v2-cmd-kbd">
          {k}
        </kbd>
      ))}
    </span>
  );
}

function CommandRow({
  item,
  selected,
  onHover,
  onTrigger,
  registerRef,
}: {
  item: CommandItem;
  selected: boolean;
  onHover: () => void;
  onTrigger: () => void;
  registerRef: (el: HTMLButtonElement | null) => void;
}) {
  return (
    <button
      ref={registerRef}
      id={`cmd-item-${item.id}`}
      type="button"
      role="option"
      aria-selected={selected}
      onMouseEnter={onHover}
      onClick={onTrigger}
      className={`v2-cmd-row${selected ? ' is-selected' : ''}`}
    >
      <span className="v2-cmd-row-left">
        <span className="v2-cmd-row-icon">{item.icon}</span>
        <span className="v2-cmd-row-text">
          <span className="v2-cmd-row-label">
            {item.label}
            {item.external && (
              <ArrowUpRight size={12} className="v2-cmd-ext" aria-hidden="true" />
            )}
          </span>
          {item.subtitle && (
            <span className="v2-cmd-row-sub">{item.subtitle}</span>
          )}
        </span>
      </span>

      {item.shortcuts && item.shortcuts.length > 0 && (
        <KbdBadge keys={item.shortcuts} />
      )}
    </button>
  );
}

const buildItems: CommandItemsBuilder = (context) =>
  createCommandItems(context, {
    homeSubtitle: 'Profile, bio & selected work',
    themeSubtitle: 'Toggle global appearance',
  });

export default function PortfolioCommandPalette() {
  const reduced = useReducedMotion();
  const {
    open,
    query,
    setQuery,
    activeIndex,
    setActiveIndex,
    inputRef,
    itemRefs,
    close,
    grouped,
    handleInputKeyDown,
    handleSelect,
    activeItem,
  } = useCommandPalette(buildItems);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="v2-cmd-backdrop"
          role="presentation"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
          onClick={close}
          className="v2-cmd-backdrop"
        >
          <motion.div
            key="v2-cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation and actions"
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="v2-cmd-dialog"
          >
            <div className="v2-cmd-head">
              <Search size={17} className="v2-cmd-search-icon" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmd-listbox"
                aria-activedescendant={activeItem ? `cmd-item-${activeItem.id}` : undefined}
                aria-autocomplete="list"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Type something or search..."
                className="v2-cmd-input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="v2-cmd-clear"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={close}
                aria-label="Close command palette"
                className="v2-cmd-esc"
              >
                Esc
              </button>
            </div>

            <div
              id="cmd-listbox"
              role="listbox"
              aria-label="Command results"
              className="v2-cmd-list"
            >
              {grouped.length === 0 ? (
                <div className="v2-cmd-empty">
                  <p>No results found for &ldquo;{query}&rdquo;</p>
                  <span>Try searching for a page, project name, theme, or email.</span>
                </div>
              ) : (
                grouped.map((group, gIdx) => (
                  <div
                    key={group.category}
                    role="group"
                    aria-label={group.category}
                    className={`v2-cmd-group${gIdx > 0 ? ' has-border' : ''}`}
                  >
                    <div className="v2-cmd-group-title">{group.category}</div>
                    <div className="v2-cmd-group-items">
                      {group.items.map(({ item, index }) => (
                        <CommandRow
                          key={item.id}
                          item={item}
                          selected={index === activeIndex}
                          onHover={() => setActiveIndex(index)}
                          onTrigger={() => handleSelect(item)}
                          registerRef={(el) => {
                            itemRefs.current[index] = el;
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="v2-cmd-foot">
              <div className="v2-cmd-hints">
                <span>
                  <KbdBadge keys={['↑', '↓']} /> Navigate
                </span>
                <span>
                  <KbdBadge keys={['↵']} /> Select
                </span>
                <span>
                  <KbdBadge keys={['Esc']} /> Close
                </span>
              </div>
              <span className="v2-cmd-shortcut-hint">Ctrl+K or /</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
