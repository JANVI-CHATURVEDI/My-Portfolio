import { projects, skillMeta, socials } from './content';

export interface ProjectCardData {
  id: number;
  title: string;
  tagline: string;
  image: string;
  detailHref: string;
  live?: string;
  github?: string;
  tech: string[];
}

export interface PortfolioStatItem {
  value: string;
  label: string;
}

export const profile = {
  tagline: 'Software Engineer · Developer · Dreamer',
  bio: 'I turn messy problems into thoughtful software—with sturdy systems underneath and a little personality on the surface.',
  pills: ['GitHub', 'LinkedIn', 'Email']
    .map((label) => socials.find((s) => s.label === label))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => ({
      label: s.label.toLowerCase(),
      url: s.url,
      external: !s.url.startsWith('mailto:'),
    })),
};

export const homeStats: PortfolioStatItem[] = [
  { value: '6+', label: 'PRs Merged' },
  { value: '2+', label: 'Years' },
  { value: String(Object.keys(skillMeta).length), label: 'Technologies' },
];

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
    detailHref: `/projects/${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`,
    live: p.link,
    github: p.github,
    tech: p.tags,
  }));
