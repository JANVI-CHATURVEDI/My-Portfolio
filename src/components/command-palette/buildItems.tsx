import {
  Activity,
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
  Sparkles,
  Sun,
  User,
} from 'lucide-react';
import { projects } from '../../data/content';
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  LEETCODE_URL,
  LINKEDIN_URL,
  RESUME_URL,
} from '../../lib/socials';
import { scrollToId } from '../../utils/scroll';
import type { CommandItem, CommandItemContext } from './types';

export interface CommandItemOptions {
  homeSubtitle: string;
  themeSubtitle: string;
  /** Legacy home anchors for the tech stack and activity sections. */
  includeLegacyAnchors?: boolean;
  /** Extra class for the "email copied" check icon. */
  copiedIconClassName?: string;
  /** Keep the palette open after copying the email (legacy behaviour). */
  keepOpenOnCopyEmail?: boolean;
}

/**
 * Build the palette entries shared by both designs. Only the small copy and
 * layout differences are passed in through `options`.
 */
export function createCommandItems(
  { navigateTo, copyEmail, copied, theme, toggleTheme }: CommandItemContext,
  options: CommandItemOptions
): CommandItem[] {
  const navItems: CommandItem[] = [
    {
      id: 'nav-home',
      category: 'Navigation',
      label: 'Home',
      subtitle: options.homeSubtitle,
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

  if (options.includeLegacyAnchors) {
    navItems.splice(5, 0, {
      id: 'nav-stack',
      category: 'Navigation',
      label: 'Jump to Tech Stack',
      subtitle: 'Interface, API, Data & Shipping layers',
      keywords: ['skills', 'tools', 'django', 'react', 'postgres'],
      icon: <Layers size={15} />,
      shortcuts: ['↵'],
      onSelect: () => navigateTo('/', 'skills'),
    });
    navItems.splice(6, 0, {
      id: 'nav-activity',
      category: 'Navigation',
      label: 'GitHub & LeetCode Activity',
      subtitle: 'Full-year live contribution heatmaps',
      keywords: ['heatmap', 'contributions', 'stats', 'footer'],
      icon: <Activity size={15} />,
      shortcuts: ['↵'],
      onSelect: () => window.setTimeout(() => scrollToId('activity', -12), 40),
    });
  }

  const actionItems: CommandItem[] = [
    {
      id: 'act-theme',
      category: 'Actions',
      label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      subtitle: options.themeSubtitle,
      keywords: ['theme', 'dark', 'light', 'appearance', 'color'],
      icon: theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />,
      shortcuts: ['T'],
      onSelect: () => window.setTimeout(() => toggleTheme(), 60),
    },
    {
      id: 'act-copy-email',
      category: 'Actions',
      label: copied ? 'Email Copied!' : 'Copy Email Address',
      subtitle: CONTACT_EMAIL,
      keywords: ['contact', 'mail', 'clipboard', 'hire'],
      icon: copied ? (
        <Check size={15} className={options.copiedIconClassName} />
      ) : (
        <Copy size={15} />
      ),
      shortcuts: ['C'],
      keepOpenOnSelect: options.keepOpenOnCopyEmail,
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
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=Hello%20Janvi`;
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
      onSelect: () => window.open(RESUME_URL, '_blank', 'noopener,noreferrer'),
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
      onSelect: () => window.open(GITHUB_URL, '_blank', 'noopener,noreferrer'),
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
      onSelect: () => window.open(LEETCODE_URL, '_blank', 'noopener,noreferrer'),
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
      onSelect: () => window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer'),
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
      const url = project.link || project.github;
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    },
  }));

  return [...navItems, ...actionItems, ...projectItems];
}
