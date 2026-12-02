'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { EASE } from '../lib/motion';
import { createCommandItems } from './command-palette/buildItems';
import { useCommandPalette } from './command-palette/useCommandPalette';
import type { CommandItem, CommandItemsBuilder } from './command-palette/types';

function KbdBadge({ keys }: { keys: string[] }) {
  return (
    <span className="flex shrink-0 items-center gap-1" aria-hidden="true">
      {keys.map((k) => (
        <kbd
          key={k}
          className="inline-flex min-w-[22px] items-center justify-center rounded-md border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-[#b7b0c4]"
        >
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
      className={`group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
        selected
          ? 'bg-white/[0.1] text-[#f5f2eb]'
          : 'text-[#d4cedf] hover:bg-white/[0.05]'
      }`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
            selected
              ? 'border-[#c9b8ff]/45 bg-[#c9b8ff]/15 text-[#c9b8ff]'
              : 'border-white/10 bg-white/[0.04] text-[#9a93a6]'
          }`}
        >
          {item.icon}
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-1.5 truncate text-[13.5px] font-medium leading-tight">
            {item.label}
            {item.external && (
              <ArrowUpRight
                size={12}
                className="shrink-0 text-[#9a93a6] opacity-75"
                aria-hidden="true"
              />
            )}
          </span>
          {item.subtitle && (
            <span className="mt-0.5 block truncate text-[11.5px] text-[#8d869b]">
              {item.subtitle}
            </span>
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
    homeSubtitle: 'Hero, selected work & stack overview',
    themeSubtitle: 'Toggle global portfolio appearance',
    includeLegacyAnchors: true,
    copiedIconClassName: 'text-emerald-400',
    keepOpenOnCopyEmail: true,
  });

export default function CommandPalette() {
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
          key="command-palette-backdrop"
          role="presentation"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2, ease: EASE }}
          onClick={close}
          className="fixed inset-0 z-[180] flex items-start justify-center bg-black/55 px-3 pt-[10vh] backdrop-blur-md sm:items-center sm:px-4 sm:pt-0"
        >
          <motion.div
            key="command-palette-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation and actions"
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[min(78vh,540px)] w-full max-w-[580px] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#121118]/95 text-[#ece6da] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)]"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.09] px-4 py-3.5">
              <Search size={17} className="shrink-0 text-[#9a93a6]" aria-hidden="true" />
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
                className="w-full bg-transparent text-[14.5px] text-[#f5f2eb] placeholder-[#8b8498] outline-none focus-visible:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="rounded-md p-1 text-[#9a93a6] transition-colors hover:bg-white/[0.08] hover:text-white"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={close}
                aria-label="Close command palette"
                className="hidden shrink-0 rounded-md border border-white/12 bg-white/[0.05] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#9a93a6] transition-colors hover:border-white/25 hover:text-white sm:inline-flex"
              >
                Esc
              </button>
            </div>

            <div
              id="cmd-listbox"
              role="listbox"
              aria-label="Command results"
              className="flex-1 overflow-y-auto overscroll-contain p-2"
            >
              {grouped.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <p className="text-[14px] text-[#b2abbe]">
                    No results found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-[12px] text-[#7c758a]">
                    Try searching for a page, project name, theme, or email.
                  </p>
                </div>
              ) : (
                grouped.map((group, gIdx) => (
                  <div
                    key={group.category}
                    role="group"
                    aria-label={group.category}
                    className={gIdx > 0 ? 'mt-2 border-t border-white/[0.07] pt-2' : ''}
                  >
                    <div className="px-3 pb-1.5 pt-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#847d92]">
                      {group.category}
                    </div>
                    <div className="space-y-0.5">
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

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.09] bg-white/[0.02] px-4 py-2.5 text-[11px] text-[#8d869b]">
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <KbdBadge keys={['↑', '↓']} />
                  <span>Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <KbdBadge keys={['↵']} />
                  <span>Select</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <KbdBadge keys={['Esc']} />
                  <span>Close</span>
                </span>
              </div>
              <span className="hidden font-mono text-[10px] tracking-[0.06em] text-[#767084] sm:inline">
                Ctrl+K or /
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
