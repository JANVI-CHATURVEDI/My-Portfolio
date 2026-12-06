import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../../../data/content';

const slugFor = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export function generateStaticParams() {
  return projects.map((project) => ({ slug: slugFor(project.name) }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => slugFor(item.name) === params.slug);
  return project ? { title: `${project.name} — Janvi`, description: project.longDescription ?? project.description } : {};
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => slugFor(item.name) === params.slug);
  if (!project) notFound();

  return (
    <main className="v2-project-detail">
      <Link href="/projects" className="v2-detail-back"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <header className="v2-detail-heading">
        <div className="v2-detail-title-row">
          <h1>{project.name}<span>.</span></h1>
          <span className={`v2-archive-status is-${project.status === 'completed' ? 'live' : 'building'}`}><i aria-hidden="true" />{project.status === 'completed' ? 'Live' : 'In progress'}</span>
        </div>
        <p className="v2-detail-tagline">{project.description}</p>
      </header>

      <div className="v2-detail-showcase">
        <div className="v2-showcase-glow" aria-hidden="true" />
        <div className="v2-showcase-window">
          <div className="v2-showcase-toolbar" aria-hidden="true">
            <span className="v2-showcase-dots"><i /><i /><i /></span>
            <span>{project.name} <b>/</b> Project preview</span>
            <span className="v2-showcase-live">{project.status === 'completed' ? 'LIVE' : 'IN PROGRESS'}</span>
          </div>
          <div className="v2-detail-hero-image">
            <Image src={project.image} alt={`${project.name} interface preview`} fill priority sizes="(max-width: 900px) 100vw, 790px" />
          </div>
        </div>
        <div className="v2-showcase-caption"><span>01</span><i /><p>A closer look at {project.name}</p><span>PROJECT SNAPSHOT</span></div>
      </div>

      <div className="v2-detail-content">
        <section className="v2-detail-overview">
          <p className="v2-projects-eyebrow">OVERVIEW</p>
          <h2>About the project</h2>
          <p>{project.longDescription ?? project.description}</p>
        </section>
        <aside className="v2-detail-meta">
          <div><span>ROLE</span><strong>{project.role ?? 'Developer'}</strong></div>
          <div><span>YEAR</span><strong>{project.year ?? '—'}</strong></div>
          <div><span>BUILT WITH</span><ul>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></div>
        </aside>
      </div>

      {project.features?.length ? (
        <section className="v2-detail-features">
          <p className="v2-projects-eyebrow">WHAT IT DOES</p>
          <h2>Features</h2>
          <ul>{project.features.map((feature, index) => <li key={feature}><span>{String(index + 1).padStart(2, '0')}</span>{feature}</li>)}</ul>
        </section>
      ) : null}

      <footer className="v2-detail-footer">
        <Link href="/projects" className="v2-detail-back"><ArrowLeft size={16} aria-hidden="true" /> Back to all projects</Link>
        <div className="v2-detail-links">
          {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="v2-detail-primary">View live project <ArrowUpRight size={16} /></a>}
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" className="v2-detail-secondary"><Github size={16} /> View source</a>}
        </div>
      </footer>
    </main>
  );
}
