import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../../../data/content';
import { getProjectSlug } from '../../../data/portfolio';
import { projectDetails } from '../../../data/projectDetails';
import { RuleFlowers } from '../../../components/cute/Flower';
import ProjectCaseStudy from '../../../components/cute/ProjectCaseStudy';
import ProjectMedia from '../../../components/cute/ProjectMedia';
import MoreProjects from '../../../components/cute/MoreProjects';
import LearningSection from '../../../components/cute/LearningSection';
import '../../../components/cute/project-detail.css';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: getProjectSlug(project) }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => getProjectSlug(item) === params.slug);
  if (!project) return {};
  const title = `${project.name} — Janvi`;
  const description = projectDetails[project.id]?.summary ?? project.longDescription ?? project.description;
  return { title, description, openGraph: { title, description } };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => getProjectSlug(item) === params.slug);
  if (!project) notFound();

  const detail = projectDetails[project.id];
  const summary = detail?.summary ?? project.longDescription ?? project.description;
  const status = project.status === 'completed' ? 'Completed' : 'In development';

  return (
    <main className="ct-main ct-detail" data-accent={detail?.accent ?? 'lavender'}>
      <section className="ct-section ct-case-hero" aria-labelledby="project-title">
        <RuleFlowers position="top" />
        <Link href="/projects" className="ct-back-link">
          <ArrowLeft size={15} aria-hidden="true" /> All projects
        </Link>

        <header className="ct-case-header">
          <div className="ct-case-identity">
            {detail && <p className="ct-eyebrow">{detail.category}</p>}
            <h1 className="ct-page-title" id="project-title">{project.name}</h1>
            <p className="ct-lede">{summary}</p>
            {(project.link || project.github) && (
              <div className="ct-case-actions">
                {project.link && (
                  <a className="ct-btn ct-btn--primary" href={project.link} target="_blank" rel="noopener noreferrer" data-puff-control="project-live">
                    Open live project <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
                {project.github && (
                  <a className={`ct-btn ${project.link ? 'ct-btn--soft' : 'ct-btn--primary'}`} href={project.github} target="_blank" rel="noopener noreferrer" data-puff-control="project-source">
                    <Github size={15} aria-hidden="true" /> View source
                  </a>
                )}
              </div>
            )}
          </div>

          <dl className={project.team ? 'ct-case-facts ct-case-facts--team' : 'ct-case-facts'}>
            <div><dt>My role</dt><dd>{project.role ?? 'Developer'}</dd></div>
            {project.team && <div><dt>Team</dt><dd>{project.team}</dd></div>}
            {project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}
            <div><dt>Status</dt><dd>{status}</dd></div>
          </dl>
        </header>

        <figure className="ct-case-showcase">
          <div className="ct-case-screenshot" style={{ aspectRatio: project.demo?.aspectRatio }}>
            <ProjectMedia
              image={project.image}
              demoSrc={project.demo?.src}
              alt={detail?.previewAlt ?? `${project.name} interface screenshot`}
              priority
              sizes="(max-width: 767px) 90vw, 668px"
            />
          </div>
        </figure>

        {detail && (
          <nav className="ct-case-index" aria-label="On this project page">
            <a href="#overview">Why I built it</a>
            <a href="#workflow">How it works</a>
            {detail.testing && <a href="#testing">User testing</a>}
            <a href="#engineering">Engineering</a>
            <a href="#reflection">What I took away</a>
          </nav>
        )}
      </section>

      <section className="ct-section ct-case-section ct-case-context" id="overview" aria-labelledby="project-overview">
        <RuleFlowers position="top" />
        {detail ? (
          <div>
            <h2 className="ct-case-title" id="project-overview">Why I built it</h2>
            <p className="ct-case-prose">{detail.motivation}</p>
          </div>
        ) : (
          <h2 className="ct-case-title" id="project-overview">Project details</h2>
        )}
        <div className="ct-case-stack">
          <h3>Tech stack</h3>
          <ul aria-label="Technologies">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
      </section>

      {detail && <>
        <ProjectCaseStudy detail={detail} github={project.github} />
        <LearningSection detail={detail} />
      </>}
      <MoreProjects currentId={project.id} />
    </main>
  );
}
