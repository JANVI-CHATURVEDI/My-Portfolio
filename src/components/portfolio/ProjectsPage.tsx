'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../../data/content';
import TechStackIcons from './TechStackIcons';
import PixelBackdrop from './PixelBackdrop';

type Filter = 'all' | 'live' | 'building';

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'live', label: 'Live' },
  { id: 'building', label: 'In progress' },
];

const PROJECTS_IN_DISPLAY_ORDER = [...projects];
const civicIndex = PROJECTS_IN_DISPLAY_ORDER.findIndex((project) => project.name === 'CivicConnect AI');
const travelIndex = PROJECTS_IN_DISPLAY_ORDER.findIndex((project) => project.name === 'Travel Explorer');
if (civicIndex >= 0 && travelIndex >= 0) {
  [PROJECTS_IN_DISPLAY_ORDER[civicIndex], PROJECTS_IN_DISPLAY_ORDER[travelIndex]] =
    [PROJECTS_IN_DISPLAY_ORDER[travelIndex], PROJECTS_IN_DISPLAY_ORDER[civicIndex]];
}

function statusOf(project: (typeof projects)[number]) {
  return project.status === 'completed' ? 'live' : 'building';
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>('all');
  const [detailTabs, setDetailTabs] = useState<Record<number, 'description' | 'features'>>({});
  const visible = PROJECTS_IN_DISPLAY_ORDER.filter((project) => {
    if (filter === 'all') return true;
    return filter === 'live' ? project.status === 'completed' : project.status === 'in-progress';
  });

  return (
    <main className="v2-projects-page">
      <header className="v2-projects-intro">
        <h1>A few things I’ve made</h1>
        <div className="v2-projects-intro-row">
          <p>From civic tools to learning projects, each one built to solve a problem, explore an idea, or learn something new.</p>
          <div className="v2-projects-filters" role="group" aria-label="Filter projects">
            {FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filter === item.id}
                className={filter === item.id ? 'is-active' : ''}
                onClick={() => {
                  setFilter(item.id);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="v2-project-grid" aria-label="Projects">
        {visible.map((project, index) => {
          const status = statusOf(project);
          const activeDetailTab = detailTabs[project.id] ?? 'description';

          return (
            <article className={`v2-archive-card${index % 2 ? ' is-reversed' : ''}`} key={project.id}>
              <div className="v2-archive-image">
                {project.image ? (
                  <>
                    <PixelBackdrop src={project.image} />
                    <Image
                      src={project.image}
                      alt={`${project.name} project preview`}
                      fill
                      sizes="(max-width: 700px) 100vw, 380px"
                      className="v2-archive-image-content"
                    />
                  </>
                ) : (
                  <span className="v2-archive-image-placeholder" aria-hidden="true">{project.name}</span>
                )}
              </div>

              <div className="v2-archive-card-body">
                <div className="v2-archive-title-row">
                  <h2>{project.name}</h2>
                  <span className={`v2-archive-status is-${status}`}>
                    <i aria-hidden="true" />{status === 'live' ? 'Live' : 'Building'}
                  </span>
                </div>
                <p className="v2-archive-description">{project.description}</p>

                <div className="v2-archive-details">
                  <div className="v2-archive-detail-tabs" role="tablist" aria-label={`${project.name} details`}>
                    <button
                      type="button"
                      role="tab"
                      id={`project-description-tab-${project.id}`}
                      aria-selected={activeDetailTab === 'description'}
                      aria-controls={`project-description-panel-${project.id}`}
                      tabIndex={activeDetailTab === 'description' ? 0 : -1}
                      onClick={() => setDetailTabs((current) => ({ ...current, [project.id]: 'description' }))}
                    >
                      Description
                    </button>
                    {project.features?.length ? (
                      <button
                        type="button"
                        role="tab"
                        id={`project-features-tab-${project.id}`}
                        aria-selected={activeDetailTab === 'features'}
                        aria-controls={`project-features-panel-${project.id}`}
                        tabIndex={activeDetailTab === 'features' ? 0 : -1}
                        onClick={() => setDetailTabs((current) => ({ ...current, [project.id]: 'features' }))}
                      >
                        Features
                      </button>
                    ) : null}
                  </div>
                  {activeDetailTab === 'features' && project.features?.length ? (
                    <div
                      className="v2-archive-detail-panel"
                      role="tabpanel"
                      id={`project-features-panel-${project.id}`}
                      aria-labelledby={`project-features-tab-${project.id}`}
                    >
                      <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                    </div>
                  ) : (
                    <div
                      className="v2-archive-detail-panel"
                      role="tabpanel"
                      id={`project-description-panel-${project.id}`}
                      aria-labelledby={`project-description-tab-${project.id}`}
                    >
                      <p>{project.longDescription ?? project.description}</p>
                    </div>
                  )}
                </div>

                <div className="v2-archive-card-bottom">
                  <TechStackIcons tech={project.tags} layout="row" />
                  <div className="v2-archive-actions">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`} title="Open project">
                        <ArrowUpRight size={17} aria-hidden="true" />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} source code`} title="Source code">
                        <Github size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
