'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowUpRight, Github, Search } from 'lucide-react';
import { projects } from '../../data/content';
import { projectStatus } from '../../lib/projects';
import TechStackIcons from './TechStackIcons';

const slugFor = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function ProjectsPage() {
  const [query, setQuery] = useState('');
  const visible = useMemo(() => {
    const ordered = [...projects].sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0));
    const normalized = query.trim().toLowerCase();
    return normalized ? ordered.filter((project) => [project.name, project.description, ...project.tags].join(' ').toLowerCase().includes(normalized)) : ordered;
  }, [query]);

  return (
    <main className="v2-projects-page">
      <header className="v2-projects-intro">
        <h1>Things I’ve built<span>.</span></h1>
        <div className="v2-projects-intro-row">
          <p>A collection of ideas brought to life, from civic technology to small tools built to make everyday tasks easier.</p>
          <label className="v2-project-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Search projects</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects…" /></label>
        </div>
      </header>

      {visible.length ? <section className="v2-project-grid" aria-label="Projects">
        {visible.map((project, index) => {
          const status = projectStatus(project);
          const href = `/projects/${slugFor(project.name)}`;
          return <article className="v2-archive-card" key={project.id} style={{ animationDelay: `${index * 70}ms` }}>
            <Link className="v2-archive-image" href={href} aria-label={`Read more about ${project.name}`}>
              <span className="v2-archive-image-window">
                <span className="v2-project-window-bar" aria-hidden="true">
                  <span className="v2-project-window-dots"><i /><i /><i /></span>
                  <span className="v2-project-window-address">{project.name}</span>
                  <span className="v2-project-window-mark">↗</span>
                </span>
                <span className="v2-archive-image-viewport">
                  <Image src={project.image} alt={`${project.name} project preview`} fill sizes="(max-width: 700px) 100vw, 395px" className="v2-archive-image-content" />
                </span>
              </span>
            </Link>
            <div className="v2-archive-card-body">
              <div className="v2-archive-title-row"><h2><Link href={href}>{project.name}</Link></h2><span className={`v2-archive-status is-${status}`}><i aria-hidden="true" />{status === 'live' ? 'Live' : 'In progress'}</span></div>
              <p className="v2-archive-description">{project.description}</p>
              <div className="v2-project-card-actions">
                <Link className="v2-project-read-more" href={href}>Explore project <ArrowUpRight size={15} aria-hidden="true" /></Link>
                <div className="v2-archive-actions">
                  {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} live site`} title="Live project"><ArrowUpRight size={16} /></a>}
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} source code`} title="Source code"><Github size={16} /></a>}
                </div>
              </div>
              <TechStackIcons tech={project.tags} layout="row" />
            </div>
          </article>;
        })}
      </section> : <p className="v2-project-empty">No projects match “{query}”. Try another search.</p>}
    </main>
  );
}
