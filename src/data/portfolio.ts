import { projects, socials, type Project, type ProjectDemo } from './content';

export interface ProjectCardData {
  id: number;
  title: string;
  tagline: string;
  image: string;
  demo?: ProjectDemo;
  detailHref: string;
  live?: string;
  github?: string;
  tech: string[];
  year?: string;
  status?: Project['status'];
}

export function getProjectSlug(project: Project) {
  return project.slug ?? project.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function toProjectCard(project: Project): ProjectCardData {
  return {
    id: project.id,
    title: project.name,
    tagline: project.description,
    image: project.image,
    demo: project.demo,
    detailHref: `/projects/${getProjectSlug(project)}`,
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

const SELECTED_PROJECT_IDS = [8, 1, 0, 7, 4, 6, 5];

export const featuredProjects = SELECTED_PROJECT_IDS.map((id) => {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`Missing featured project ${id}`);
  return project;
});

export const selectedProjects: ProjectCardData[] = featuredProjects.map(toProjectCard);

export const allProjectCards: ProjectCardData[] = [
  ...selectedProjects,
  ...projects
    .filter((project) => !project.unlisted && !SELECTED_PROJECT_IDS.includes(project.id))
    .sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0))
    .map(toProjectCard),
];
