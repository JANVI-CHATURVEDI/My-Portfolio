'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Blocks,
  Check,
  Cloud,
  Code2,
  Compass,
  Copy,
  FileText,
  FolderKanban,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { projects, socials } from '../data/content';
import { useTheme } from './ThemeProvider';
import { lockScroll, scrollToId } from '../utils/scroll';
import { EASE } from '../lib/motion';

const OPEN_EVENT = 'portfolio:open-command-palette';
const EMAIL = 'janvichaturvedi82@gmail.com';
const GITHUB_URL =
  socials.find((s) => s.label === 'GitHub')?.url ?? 'https://github.com/JANVI-CHATURVEDI';
const LINKEDIN_URL =
  socials.find((s) => s.label === 'LinkedIn')?.url ?? 'https://linkedin.com/in/janvi1010';
const RESUME_URL =
  socials.find((s) => s.label === 'Resume')?.url ?? '#';
const LEETCODE_URL = 'https://leetcode.com/u/JANVI1010/';

export function openCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

type CategoryName = 'Navigation' | 'Actions' | 'Projects';

interface CommandItem {
  id: string;
  category: CategoryName;
  label: string;
  subtitle?: string;
  keywords?: string[];
  icon: ReactNode;
  shortcuts?: string[];
  external?: boolean;
  keepOpenOnSelect?: boolean;
  onSelect: () => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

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

export default function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const reduced = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  const openPalette = useCallback(() => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setQuery('');
    setActiveIndex(0);
    setOpen(true);
  }, []);

  const navigateTo = useCallback(
    (href: string, sectionId?: string) => {
      close();
      if (sectionId && pathname === href) {
        window.setTimeout(() => scrollToId(sectionId, -12), 40);
        return;
      }
      if (sectionId) {
        router.push(`${href}#${sectionId}`);
        return;
      }
      router.push(href);
    },
    [close, pathname, router]
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
      close();
    }
  }, [close]);

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        category: 'Navigation',
        label: 'Home',
        subtitle: 'Hero, selected work & stack overview',
        keywords: ['index', 'top', 'start', 'landing'],
        icon: <Home size={15} />,
        shortcuts: ['G', 'H'],
        onSelect: () => navigateTo('/'),
      },
      {
        id: 'nav-projects',
        category: 'Navigation',
        label: 'All Projects',
        subtitle: `Explore all ${projects.length} builds in the interactive archive`,
        keywords: ['work', 'archive', 'portfolio', 'builds'],
        icon: <FolderKanban size={15} />,
        shortcuts: ['G', 'P'],
        onSelect: () => navigateTo('/projects'),
      },
      {
        id: 'nav-components',
        category: 'Navigation',
        label: 'Component Library',
        subtitle: 'Reusable interactive pieces from the portfolio',
        keywords: ['components', 'library', 'tree', 'ui', 'design system'],
        icon: <Blocks size={15} />,
        onSelect: () => navigateTo('/components'),
      },
      {
        id: 'nav-about',
        category: 'Navigation',
        label: 'About & Experience',
        subtitle: 'Story, work record & off-the-clock notes',
        keywords: ['bio', 'experience', 'education', 'story'],
        icon: <User size={15} />,
        shortcuts: ['G', 'A'],
        onSelect: () => navigateTo('/about'),
      },
      {
        id: 'nav-selected-work',
        category: 'Navigation',
        label: 'Jump to Selected Work',
        subtitle: 'Featured projects section on home page',
        keywords: ['featured', 'showcase', 'section'],
        icon: <Compass size={15} />,
        shortcuts: ['↵'],
        onSelect: () => navigateTo('/', 'projects'),
      },
      {
        id: 'nav-stack',
        category: 'Navigation',
        label: 'Jump to Tech Stack',
        subtitle: 'Interface, API, Data & Shipping layers',
        keywords: ['skills', 'tools', 'django', 'react', 'postgres'],
        icon: <Layers size={15} />,
        shortcuts: ['↵'],
        onSelect: () => navigateTo('/', 'skills'),
      },
      {
        id: 'nav-activity',
        category: 'Navigation',
        label: 'GitHub & LeetCode Activity',
        subtitle: 'Full-year live contribution heatmaps',
        keywords: ['heatmap', 'contributions', 'stats', 'footer'],
        icon: <Activity size={15} />,
        shortcuts: ['↵'],
        onSelect: () => {
          close();
          window.setTimeout(() => scrollToId('activity', -12), 40);
        },
      },
      {
        id: 'nav-puff',
        category: 'Navigation',
        label: 'Meet Puff',
        subtitle: 'A small cloud with a lot on her mind',
        keywords: ['cloud', 'mascot', 'easter egg', 'fun'],
        icon: <Cloud size={15} />,
        shortcuts: ['G', 'F'],
        onSelect: () => navigateTo('/puff'),
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        category: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        subtitle: 'Toggle global portfolio appearance',
        keywords: ['theme', 'dark', 'light', 'appearance', 'color'],
        icon: theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />,
        shortcuts: ['T'],
        onSelect: () => {
          close();
          window.setTimeout(() => toggleTheme(), 60);
        },
      },
      {
        id: 'act-copy-email',
        category: 'Actions',
        label: copied ? 'Email Copied!' : 'Copy Email Address',
        subtitle: EMAIL,
        keywords: ['contact', 'mail', 'clipboard', 'hire'],
        icon: copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />,
        shortcuts: ['C'],
        keepOpenOnSelect: true,
        onSelect: copyEmail,
      },
      {
        id: 'act-send-email',
        category: 'Actions',
        label: 'Send an Email',
        subtitle: 'Open default mail client',
        keywords: ['contact', 'message', 'mailto'],
        icon: <Mail size={15} />,
        shortcuts: ['E'],
        external: true,
        onSelect: () => {
          close();
          window.location.href = `mailto:${EMAIL}?subject=Hello%20Janvi`;
        },
      },
      {
        id: 'act-resume',
        category: 'Actions',
        label: 'View Résumé',
        subtitle: 'Open PDF résumé on Google Drive',
        keywords: ['cv', 'pdf', 'hire', 'experience'],
        icon: <FileText size={15} />,
        shortcuts: ['R'],
        external: true,
        onSelect: () => {
          close();
          window.open(RESUME_URL, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-github',
        category: 'Actions',
        label: 'Open GitHub Profile',
        subtitle: '@JANVI-CHATURVEDI',
        keywords: ['code', 'repos', 'open source'],
        icon: <Github size={15} />,
        shortcuts: ['↗'],
        external: true,
        onSelect: () => {
          close();
          window.open(GITHUB_URL, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-leetcode',
        category: 'Actions',
        label: 'Open LeetCode Profile',
        subtitle: '@JANVI1010',
        keywords: ['dsa', 'algorithms', 'problems'],
        icon: <Code2 size={15} />,
        shortcuts: ['↗'],
        external: true,
        onSelect: () => {
          close();
          window.open(LEETCODE_URL, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-linkedin',
        category: 'Actions',
        label: 'Open LinkedIn',
        subtitle: 'Connect professionally',
        keywords: ['social', 'network', 'profile'],
        icon: <Linkedin size={15} />,
        shortcuts: ['↗'],
        external: true,
        onSelect: () => {
          close();
          window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `proj-${project.id}`,
      category: 'Projects',
      label: project.name,
      subtitle: `${project.description} · ${project.tags.slice(0, 3).join(', ')}`,
      keywords: [project.name, ...project.tags, project.year ?? '', project.status],
      icon: <Sparkles size={15} />,
      shortcuts: [project.link ? 'Live' : 'Repo'],
      external: true,
      onSelect: () => {
        close();
        const url = project.link || project.github;
        if (url) window.open(url, '_blank', 'noopener,noreferrer');
      },
    }));

    return [...navItems, ...actionItems, ...projectItems];
  }, [close, copied, copyEmail, navigateTo, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return items.filter((item) => item.category !== 'Projects');
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      const haystack = [
        item.label,
        item.subtitle ?? '',
        item.category,
        ...(item.keywords ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });
  }, [items, query]);

  const grouped = useMemo(() => {
    const order: CategoryName[] = ['Navigation', 'Actions', 'Projects'];
    const map = new Map<CategoryName, CommandItem[]>();
    for (const cat of order) map.set(cat, []);
    for (const item of filtered) {
      map.get(item.category)?.push(item);
    }
    return order
      .map((category) => ({ category, items: map.get(category) ?? [] }))
      .filter((g) => g.items.length > 0);
  }, [filtered]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => {
          if (!prev) {
            lastFocusedRef.current = document.activeElement as HTMLElement | null;
            setQuery('');
            setActiveIndex(0);
            return true;
          }
          return false;
        });
        return;
      }

      if (
        !open &&
        e.key === '/' &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !e.shiftKey &&
        !isEditableTarget(e.target)
      ) {
        e.preventDefault();
        openPalette();
        return;
      }

      if (open && e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    };

    const onOpenEvent = () => openPalette();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_EVENT, onOpenEvent);
    };
  }, [close, open, openPalette]);

  useEffect(() => {
    if (open) {
      lockScroll(true);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = prevOverflow;
        lockScroll(false);
      };
    } else if (lastFocusedRef.current) {
      lastFocusedRef.current.focus?.();
      lastFocusedRef.current = null;
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[activeIndex]?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filtered[activeIndex];
      target?.onSelect();
    }
  };

  let flatCursor = -1;
  const activeItem = filtered[activeIndex];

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
                      {group.items.map((item) => {
                        flatCursor += 1;
                        const idx = flatCursor;
                        return (
                          <CommandRow
                            key={item.id}
                            item={item}
                            selected={idx === activeIndex}
                            onHover={() => setActiveIndex(idx)}
                            onTrigger={() => item.onSelect()}
                            registerRef={(el) => {
                              itemRefs.current[idx] = el;
                            }}
                          />
                        );
                      })}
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
