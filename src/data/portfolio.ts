import { projects, skillMeta, socials } from './content';

export interface ProjectCardData {
  id: number;
  title: string;
  tagline: string;
  image: string;
  href: string;
  tech: string[];
}

export interface PortfolioStatItem {
  value: string;
  label: string;
}

export const profile = {
  tagline: 'SOFTWARE ENGINEER · PIPELINES · MOTION',
  bio: 'From the database to the last pixel, I like things that just work. Currently based in Kanpur, India.',
  pills: ['GitHub', 'LinkedIn', 'Email']
    .map((label) => socials.find((s) => s.label === label))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => ({
      label: s.label.toLowerCase(),
      url: s.url,
      external: !s.url.startsWith('mailto:'),
    })),
};

/**
 * Editable hero stat placeholders.
 */
export const homeStats: PortfolioStatItem[] = [
  { value: '6+', label: 'PRs Merged' },
  { value: '2+', label: 'Years' },
  { value: String(Object.keys(skillMeta).length), label: 'Technologies' },
];

/**
 * Four selected projects mapped from src/data/content.ts.
 * Order puts the recent 2025-2026 full-stack builds first.
 */
const SELECTED_PROJECT_IDS = [6, 5, 7, 1];

export const selectedProjects: ProjectCardData[] = SELECTED_PROJECT_IDS.map((id) =>
  projects.find((p) => p.id === id)
)
  .filter((p): p is NonNullable<typeof p> => Boolean(p))
  .map((p) => ({
    id: p.id,
    title: p.name,
    tagline: p.description,
    image: p.image,
    href: p.link || p.github || '/projects',
    tech: p.tags,
  }));
