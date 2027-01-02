import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { projects, type Project } from '../../../data/content';
import { getProjectSlug } from '../../../data/portfolio';
import { projectDetails } from '../../../data/projectDetails';
import { RuleMarks } from '../../../components/cute/InkMark';
import ProjectCaseStudy from '../../../components/cute/ProjectCaseStudy';
import ProjectMedia from '../../../components/cute/ProjectMedia';
import MoreProjects from '../../../components/cute/MoreProjects';
import '../../../components/cute/project-detail.css';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: getProjectSlug(project) }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => getProjectSlug(item) === params.slug);
  if (!project) return {};
  const title = `${project.name} — Janvi`;
  const description = project.longDescription ?? project.description;
  return { title, description, openGraph: { title, description } };
}

function ProjectLinks({ project, footer = false }: { project: Project; footer?: boolean }) {
  const { link, github } = project;
  if (!link && !github) return null;

  return (
    <div className={footer ? 'ct-case-links' : 'ct-case-actions'}>
      {link && (
        <a className={footer ? undefined : 'ct-btn ct-btn--primary'} href={link} target="_blank" rel="noopener noreferrer" data-puff-control="project-live">
          Live project <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {project.sampleBook && !footer && (
        <a className="ct-btn ct-btn--soft" href={project.sampleBook} target="_blank" rel="noopener noreferrer">
          Sample book <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
      {github && (
        <a className={footer ? undefined : `ct-btn ${link ? 'ct-btn--soft' : 'ct-btn--primary'}`} href={github} target="_blank" rel="noopener noreferrer" data-puff-control="project-source">
          <Github size={15} aria-hidden="true" /> Source
        </a>
      )}
      {footer && github && (
        <a href={`${github}#readme`} target="_blank" rel="noopener noreferrer">
          README <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => getProjectSlug(item) === params.slug);
  if (!project) notFound();

  const detail = projectDetails[project.id];
  const status = project.status === 'completed' ? 'Completed' : 'In development';

  return (
    <main className="ct-main ct-detail">
      <section className="ct-section ct-case-hero" aria-labelledby="project-title">
        <RuleMarks position="top" />
        <div className="ct-case-kicker">
          <Link href="/projects" className="ct-back-link">
            <ArrowLeft size={15} aria-hidden="true" /> All projects
          </Link>
          {detail && <p className="ct-eyebrow">{detail.category}</p>}
        </div>

        <header className="ct-case-header">
          <div>
            <h1 className="ct-page-title" id="project-title">{project.name}</h1>
            {detail && <p className="ct-case-headline">{detail.headline}</p>}
            <p className="ct-lede">{project.longDescription ?? project.description}</p>
            {project.contribution && <p className="ct-lede">{project.contribution}</p>}
          </div>
          <dl className="ct-case-facts">
            <div><dt>My role</dt><dd>{project.role ?? 'Developer'}</dd></div>
            {project.team && <div><dt>Team</dt><dd>{project.team}</dd></div>}
            <div><dt>Status</dt><dd>{status}{project.year && ` · ${project.year}`}</dd></div>
            <div><dt>Built with</dt><dd>{(project.primaryStack ?? project.tags.slice(0, 3)).join(', ')}</dd></div>
          </dl>
          <ProjectLinks project={project} />
        </header>

        <figure className="ct-case-showcase ct-case-screenshot" style={{ aspectRatio: project.demo?.aspectRatio }}>
          <ProjectMedia
            image={project.image}
            demoSrc={project.demo?.src}
            alt={detail?.previewAlt ?? `${project.name} interface screenshot`}
            priority
            showPlayback
            sizes="(max-width: 767px) 91vw, 698px"
          />
        </figure>

        {detail && (
          <nav className="ct-case-index" aria-label="On this project page">
            <a href="#overview">Overview</a>
            <a href="#features">Features</a>
            <a href="#workflow">How it works</a>
            {detail.testing && <a href="#testing">User testing</a>}
            <a href="#engineering">Engineering</a>
            <a href="#stack">Stack</a>
            {detail.motivation && <a href="#motivation">Why I built it</a>}
          </nav>
        )}
      </section>

      {detail && <ProjectCaseStudy detail={detail} github={project.github} />}
      <MoreProjects currentId={project.id}>
        <ProjectLinks project={project} footer />
      </MoreProjects>
    </main>
  );
}
