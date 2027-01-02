import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { selectedProjects } from '../../data/portfolio';
import { InkMark, RuleMarks } from './InkMark';
import ProjectsList from './ProjectsList';
import Reveal from './Reveal';

export default function CuteProjectsSection() {
  return (
    <section id="projects" className="ct-section ct-projects">
      <RuleMarks position="top" />

      <Reveal>
        <div className="ct-section-head">
          <h2 className="ct-section-title">
            projects<span>.</span>
            <InkMark
              className="ct-title-mark"
              variant="rays"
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
