import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { selectedProjects } from '../../data/portfolio';
import { Flower, RuleFlowers } from './Flower';
import ProjectsList from './ProjectsList';
import Reveal from './Reveal';

export default function CuteProjectsSection() {
  return (
    <section id="projects" className="ct-section ct-projects">
      <RuleFlowers position="top" />

      <Reveal>
        <div className="ct-section-head">
          <h2 className="ct-section-title">
            projects<span>.</span>
            <Flower
              className="ct-title-flower"
              variant="sunflower"
              size={16}
              rotate={14}
            />
          </h2>
          <span className="ct-section-note ct-section-note--soft">
            a few things I&apos;ve built
          </span>
        </div>
      </Reveal>

      <ProjectsList projects={selectedProjects} />

      <Link href="/projects" className="ct-all-projects">
        all projects
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </section>
  );
}
