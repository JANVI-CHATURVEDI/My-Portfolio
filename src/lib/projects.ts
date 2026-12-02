import { projects, type Project } from '../data/content';

export type ProjectFilter = 'all' | 'live' | 'building';
export type ProjectStatus = 'live' | 'building';

/** Map the stored project status onto the label used by both designs. */
export function projectStatus(project: Project): ProjectStatus {
  return project.status === 'completed' ? 'live' : 'building';
}

/** Apply the archive filter shared by the legacy and v2 project pages. */
export function filterProjects(list: Project[], filter: ProjectFilter): Project[] {
  if (filter === 'all') return list;
  return list.filter((project) =>
    filter === 'live' ? project.status === 'completed' : project.status === 'in-progress'
  );
}

/**
 * Archive order used by the v2 design: keep the authored order but place
 * CivicConnect AI and Travel Explorer next to each other.
 */
export const projectsInDisplayOrder: Project[] = (() => {
  const ordered = [...projects];
  const civicIndex = ordered.findIndex((project) => project.name === 'CivicConnect AI');
  const travelIndex = ordered.findIndex((project) => project.name === 'Travel Explorer');
  if (civicIndex >= 0 && travelIndex >= 0) {
    [ordered[civicIndex], ordered[travelIndex]] = [ordered[travelIndex], ordered[civicIndex]];
  }
  return ordered;
})();
