import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CalendarDays, Github, Globe2, UserRound } from 'lucide-react';
import { projects } from '../../../data/content';
import { loginSlug } from '../../../data/portfolio';
import { Flower, RuleFlowers } from '../../../components/cute/Flower';
import Reveal from '../../../components/cute/Reveal';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: loginSlug(project.name) }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => loginSlug(item.name) === params.slug);
  return project
    ? { title: `${project.name} — Janvi`, description: project.longDescription ?? project.description }
    : {};
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((item) => loginSlug(item.name) === params.slug);
  if (!project) notFound();

  const status = project.status === 'completed' ? 'live' : 'in progress';

  return (
    <main className="ct-main ct-detail">
      <section className="ct-section ct-detail-hero">
        <RuleFlowers position="top" />

        <Link href="/projects" className="ct-back-link">
          <ArrowLeft size={14} aria-hidden="true" />
          all projects
        </Link>

        <Reveal>
          <div className="ct-detail-heading">
            <p className="ct-eyebrow">
              {project.year ?? 'recent'} · {status}
            </p>
            <h1 className="ct-page-title">
              {project.name}
              <span>.</span>
              <Flower
                className="ct-title-flower"
                variant="mint"
                size={17}
                rotate={12}
              />
            </h1>
            <p className="ct-lede">{project.description}</p>

            <ul className="ct-detail-tags" aria-label="Technologies">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="ct-showcase">
          <div className="ct-showcase-bar" aria-hidden="true">
            <span className="ct-showcase-dots">
              <i />
              <i />
              <i />
            </span>
            <span>{project.name} · preview</span>
            <span className="ct-showcase-status">{status}</span>
          </div>
          <div className="ct-showcase-image">
            <Image
              src={project.image}
              alt={`${project.name} interface preview`}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 700px"
            />
          </div>
        </div>
      </section>

      <section className="ct-section ct-detail-story">
        <RuleFlowers position="top" />

        <div className="ct-detail-grid">
          <div className="ct-detail-copy">
            <p className="ct-section-kicker">overview</p>
            <h2 className="ct-detail-title">
              about the project
              <Flower
                className="ct-title-flower"
                variant="lavender"
                size={14}
                rotate={-10}
              />
            </h2>
            <p className="ct-detail-body">
              {project.longDescription ?? project.description}
            </p>
          </div>

          <aside className="ct-meta-card">
            <div className="ct-meta-row">
              <span>
                <UserRound size={14} aria-hidden="true" /> role
              </span>
              <strong>{project.role ?? 'Developer'}</strong>
            </div>
            <div className="ct-meta-row">
              <span>
                <CalendarDays size={14} aria-hidden="true" /> year
              </span>
              <strong>{project.year ?? '—'}</strong>
            </div>
            <div className="ct-meta-row">
              <span>
                <Globe2 size={14} aria-hidden="true" /> status
              </span>
              <strong className="ct-meta-status">
                <i aria-hidden="true" />
                {status}
              </strong>
            </div>
          </aside>
        </div>
      </section>

      {project.features?.length ? (
        <section className="ct-section ct-feature-section">
          <RuleFlowers position="top" />

          <p className="ct-section-kicker">what it does</p>
          <h2 className="ct-detail-title">
            features
            <Flower
              className="ct-title-flower"
              variant="sunflower"
              size={14}
              rotate={12}
            />
          </h2>

          <ul className="ct-feature-list">
            {project.features.map((feature, index) => (
              <li key={feature}>
                <span className="ct-feature-num">{String(index + 1).padStart(2, '0')}</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="ct-section ct-detail-links">
        <RuleFlowers position="top" />

        <Link href="/projects" className="ct-back-link">
          <ArrowLeft size={14} aria-hidden="true" />
          back to all projects
        </Link>

        <div className="ct-detail-actions">
          {project.link ? (
            <a
              className="ct-btn ct-btn--primary"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              view live project
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : null}
          {project.github ? (
            <a
              className="ct-btn ct-btn--soft"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={15} aria-hidden="true" />
              view source
            </a>
          ) : null}
        </div>
      </section>
    </main>
  );
}
