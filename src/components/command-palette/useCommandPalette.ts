'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { lockScroll, scrollToId } from '../../utils/scroll';
import { CONTACT_EMAIL } from '../../lib/socials';
import { useTheme } from '../ThemeProvider';
import { COMMAND_PALETTE_OPEN_EVENT } from './events';
import {
  isEditableTarget,
  type CommandCategory,
  type CommandGroup,
  type CommandItem,
  type CommandItemsBuilder,
} from './types';

const CATEGORY_ORDER: CommandCategory[] = ['Navigation', 'Actions', 'Projects'];

/**
 * Shared behaviour for both command palettes: open/close shortcuts, search
 * filtering, grouped results, keyboard navigation, focus restore, and scroll
 * locking. Each design supplies its own item copy and markup.
 */
export function useCommandPalette(buildItems: CommandItemsBuilder) {
  const router = useRouter();
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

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
    [pathname, router]
  );

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => {
        setCopied(false);
        setOpen(false);
      }, 900);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
      setOpen(false);
    }
  }, []);

  const items = useMemo(
    () => buildItems({ navigateTo, copyEmail, copied, theme, toggleTheme }),
    [buildItems, navigateTo, copyEmail, copied, theme, toggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.filter((item) => item.category !== 'Projects');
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
      return tokens.every((token) => haystack.includes(token));
    });
  }, [items, query]);

  const grouped = useMemo<CommandGroup[]>(() => {
    let index = 0;
    return CATEGORY_ORDER.map((category) => {
      const groupItems = filtered
        .filter((item) => item.category === category)
        .map((item) => ({ item, index: index++ }));
      return { category, items: groupItems };
    }).filter((group) => group.items.length > 0);
  }, [filtered]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (open) close();
        else openPalette();
        return;
      }

      if (
        !open &&
        event.key === '/' &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !event.shiftKey &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        openPalette();
        return;
      }

      if (open && event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    };

    const onOpenEvent = () => openPalette();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(COMMAND_PALETTE_OPEN_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(COMMAND_PALETTE_OPEN_EVENT, onOpenEvent);
    };
  }, [close, open, openPalette]);

  useEffect(() => {
    if (open) {
      lockScroll(true);
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = previousOverflow;
        lockScroll(false);
      };
    }
    if (lastFocusedRef.current) {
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

  const handleSelect = useCallback(
    (item: CommandItem) => {
      if (!item.keepOpenOnSelect) close();
      item.onSelect();
    },
    [close]
  );

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filtered[activeIndex];
      if (target) handleSelect(target);
    }
  };

  return {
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
    activeItem: filtered[activeIndex],
  };
}
