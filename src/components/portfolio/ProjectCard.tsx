'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectCardData } from '../../data/portfolio';
import TechStackIcons from './TechStackIcons';

interface ProjectCardProps {
  project: ProjectCardData;
  index: number;
}

/**
 * Portfolio project card with a wide fitted (object-contain) image,
 * one-line truncated tagline, expanding tech icons,
 * and 40px circular accent arrow button.
 */
export default function ProjectCard({ project, index }: ProjectCardProps) {
  const isExternal = project.href.startsWith('http');

  return (
    <article
      className="v2-project-card pj-card"
      style={{ '--card-i': index } as React.CSSProperties}
    >
      <div className="v2-card-media">
        <div className="v2-card-image-frame">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 767px) 100vw, 340px"
            className="v2-card-img"
            priority={index < 2}
          />
        </div>
      </div>

      <div className="v2-card-footer">
        <div className="v2-card-meta">
          <h3 className="v2-card-title">{project.title}</h3>
          <p className="v2-card-tagline" title={project.tagline}>
            {project.tagline}
          </p>
          <TechStackIcons tech={project.tech} />
        </div>

        <span className="v2-card-arrow" aria-hidden="true">
          <ArrowUpRight size={17} strokeWidth={2} />
        </span>
      </div>

      {isExternal ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="v2-card-hit"
          aria-label={`Open ${project.title}`}
        />
      ) : (
        <Link
          href={project.href}
          className="v2-card-hit"
          aria-label={`Open ${project.title}`}
        />
      )}
    </article>
  );
}
