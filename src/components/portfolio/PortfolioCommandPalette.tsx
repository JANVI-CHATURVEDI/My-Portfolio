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
  Linkedin,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from 'lucide-react';
import { projects, socials } from '../../data/content';
import { useTheme } from '../ThemeProvider';
import { lockScroll, scrollToId } from '../../utils/scroll';
import { EASE } from '../../lib/motion';

const OPEN_EVENT = 'portfolio:open-command-palette';
const EMAIL = 'janvichaturvedi82@gmail.com';
const GITHUB_URL =
  socials.find((s) => s.label === 'GitHub')?.url ?? 'https://github.com/JANVI-CHATURVEDI';
const LINKEDIN_URL =
  socials.find((s) => s.label === 'LinkedIn')?.url ?? 'https://linkedin.com/in/janvi1010';
const RESUME_URL = socials.find((s) => s.label === 'Resume')?.url ?? '#';
const LEETCODE_URL = 'https://leetcode.com/u/JANVI1010/';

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

/**
 * Restyled Ctrl+K / `/` command palette for v2 dark & light themes.
 */
export default function PortfolioCommandPalette() {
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

  const close = useCallback(() => setOpen(false), []);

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
        subtitle: 'Profile, bio & selected work',
        keywords: ['index', 'top', 'start', 'landing'],
        icon: <Home size={15} />,
        shortcuts: ['G', 'H'],
        onSelect: () => navigateTo('/'),
      },
      {
        id: 'nav-projects',
        category: 'Navigation',
        label: 'All Projects',
        subtitle: `Explore all ${projects.length} builds in the archive`,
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
        subtitle: 'Toggle global appearance',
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
        icon: copied ? <Check size={15} /> : <Copy size={15} />,
        shortcuts: ['C'],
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
      filtered[activeIndex]?.onSelect();
    }
  };

  let flatCursor = -1;
  const activeItem = filtered[activeIndex];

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
