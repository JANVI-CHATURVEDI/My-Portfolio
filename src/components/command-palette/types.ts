import type { ReactNode } from 'react';
import { socials } from '../../data/content';
import type { ThemeMode } from '../ThemeProvider';

export const CONTACT_EMAIL = 'janvichaturvedi82@gmail.com';

const socialUrl = (label: string, fallback: string) =>
  socials.find((social) => social.label === label)?.url ?? fallback;

export const GITHUB_URL = socialUrl('GitHub', 'https://github.com/JANVI-CHATURVEDI');
export const LINKEDIN_URL = socialUrl('LinkedIn', 'https://linkedin.com/in/janvi1010');
export const RESUME_URL = socialUrl('Resume', '#');
export const LEETCODE_URL = 'https://leetcode.com/u/JANVI1010/';

export type CommandCategory = 'Navigation' | 'Actions' | 'Projects';

export interface CommandItem {
  id: string;
  category: CommandCategory;
  label: string;
  subtitle?: string;
  keywords?: string[];
  icon: ReactNode;
  shortcuts?: string[];
  external?: boolean;
  /** Keep the palette open after activation (e.g. "copy email"). */
  keepOpenOnSelect?: boolean;
  onSelect: () => void;
}

export interface CommandGroup {
  category: CommandCategory;
  items: { item: CommandItem; index: number }[];
}

/** Helpers handed to a palette's item builder. */
export interface CommandItemContext {
  navigateTo: (href: string, sectionId?: string) => void;
  copyEmail: () => void;
  copied: boolean;
  theme: ThemeMode;
  toggleTheme: () => void;
}

export type CommandItemsBuilder = (context: CommandItemContext) => CommandItem[];

/** True when typing in a field, so `/` should not hijack the keystroke. */
export function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}
