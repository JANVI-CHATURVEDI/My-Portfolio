import PreviewImage from '../PreviewImage';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { selectedProjects } from '../../data/portfolio';
import { RuleFlowers } from './Flower';

const RELATED_PROJECT_COUNT = 2;

function getRelatedProjects(currentId: number) {
  const currentIndex = selectedProjects.findIndex((project) => project.id === currentId);
  return [...selectedProjects.slice(currentIndex + 1), ...selectedProjects.slice(0, Math.max(0, currentIndex))]
    .slice(0, RELATED_PROJECT_COUNT);
}

export default function MoreProjects({ currentId, children }: { currentId: number; children?: ReactNode }) {
  const relatedProjects = getRelatedProjects(currentId);
  if (!relatedProjects.length) return children;

  return (
    <section className="ct-section ct-case-section" aria-labelledby="ct-more-title">
      <RuleFlowers position="top" />
      {children}
      <div className="ct-case-more-heading">
        <h2 className="ct-case-title" id="ct-more-title">More projects</h2>
        <Link href="/projects">All projects <ArrowRight size={14} aria-hidden="true" /></Link>
      </div>
      <ul className="ct-case-more" role="list">
        {relatedProjects.map((project, index) => (
          <li key={project.id}>
            <Link href={project.detailHref} data-cursor="view">
              <div className="ct-case-more-image" style={{ aspectRatio: project.demo?.aspectRatio }}>
                <PreviewImage src={project.image} alt="" fill sizes="(max-width: 479px) 91vw, 335px" />
              </div>
              <div className="ct-case-more-copy">
                <h3><span>{index === 0 && <span className="sr-only">Next project, </span>}{project.title}</span> <ArrowRight size={16} aria-hidden="true" /></h3>
                <p>{project.tagline}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
