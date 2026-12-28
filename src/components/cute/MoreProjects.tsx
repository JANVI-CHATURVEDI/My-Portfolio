import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { allProjectCards } from '../../data/portfolio';
import { RuleFlowers } from './Flower';

const RELATED_PROJECT_COUNT = 2;

function getRelatedProjects(currentId: number) {
  const currentIndex = allProjectCards.findIndex((project) => project.id === currentId);
  const startIndex = currentIndex === -1 ? 0 : currentIndex + 1;
  const count = Math.min(RELATED_PROJECT_COUNT, allProjectCards.length - 1);

  return Array.from(
    { length: count },
    (_, offset) => allProjectCards[(startIndex + offset) % allProjectCards.length]
  ).filter((project) => project.id !== currentId);
}

export default function MoreProjects({ currentId }: { currentId: number }) {
  const relatedProjects = getRelatedProjects(currentId);
  if (!relatedProjects.length) return null;

  return (
    <section className="ct-section ct-case-section" aria-labelledby="ct-more-title">
      <RuleFlowers position="top" />
      <div className="ct-case-more-heading">
        <h2 className="ct-case-title" id="ct-more-title">More projects</h2>
        <Link href="/projects">All projects <ArrowRight size={14} aria-hidden="true" /></Link>
      </div>
      <ul className="ct-case-more" role="list">
        {relatedProjects.map((project) => (
          <li key={project.id}>
            <Link href={project.detailHref} data-cursor="view">
              <div className="ct-case-more-image">
                <Image src={project.image} alt="" fill sizes="(max-width: 479px) 91vw, 335px" />
              </div>
              <div className="ct-case-more-copy">
                <h3>{project.title} <ArrowRight size={16} aria-hidden="true" /></h3>
                <p>{project.tagline}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
