import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { allProjectCards } from '../../data/portfolio';
import { Flower, RuleFlowers } from './Flower';
import Reveal from './Reveal';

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

  return (
    <section className="ct-section ct-more-section" aria-labelledby="ct-more-title">
      <RuleFlowers position="top" />
      <Reveal>
        <p className="ct-section-kicker">03 · more projects</p>
        <h2 className="ct-detail-title" id="ct-more-title">
          more to see
          <Flower className="ct-title-flower" variant="pink-layered" size={14} rotate={-10} />
        </h2>

        <ul className="ct-more-grid ct-more-grid--two">
          {relatedProjects.map((project) => (
            <li key={project.id}>
              <Link
                href={project.detailHref}
                className="ct-more-card"
                data-cursor="view"
                aria-label={`Open ${project.title} project details`}
              >
                <div className="ct-more-frame">
                  <div className="ct-more-bar" aria-hidden="true">
                    <span className="ct-more-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ct-more-address">{project.title} · preview</span>
                    <ArrowUpRight size={11} />
                  </div>
                  <div className="ct-more-media">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 767px) 86vw, 320px"
                    />
                  </div>
                </div>

                <div className="ct-more-body">
                  <h3 className="ct-more-title">
                    {project.title}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </h3>
                  <p className="ct-more-tagline">{project.tagline}</p>
                  <p className="ct-more-tags">
                    {project.year ? `${project.year} · ` : ''}
                    {project.tech.slice(0, 2).join(' · ')}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
