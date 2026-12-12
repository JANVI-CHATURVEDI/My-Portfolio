import { projects, skillMeta, socials, type Project } from './content';

export interface ProjectCardData {
  id: number;
  title: string;
  tagline: string;
  image: string;
  detailHref: string;
  live?: string;
  github?: string;
  tech: string[];
  year?: string;
  status?: Project['status'];
}

export interface PortfolioStatItem {
  value: string;
  label: string;
}

export const loginSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export function toProjectCard(project: Project): ProjectCardData {
  return {
    id: project.id,
    title: project.name,
    tagline: project.description,
    image: project.image,
    detailHref: `/projects/${loginSlug(project.name)}`,
    live: project.link,
    github: project.github,
    tech: project.tags,
    year: project.year,
    status: project.status,
  };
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

export const allProjectCards: ProjectCardData[] = [...projects]
  .sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0))
  .map(toProjectCard);

export const selectedProjects: ProjectCardData[] = SELECTED_PROJECT_IDS.map((id) =>
  projects.find((p) => p.id === id)
)
  .filter((p): p is NonNullable<typeof p> => Boolean(p))
  .map(toProjectCard);
