'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectCardData } from '../../data/portfolio';
import TechStackIcons from './TechStackIcons';

interface ProjectCardProps {
  project: ProjectCardData;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article
      className="v2-project-card pj-card"
      style={{ '--card-i': index } as React.CSSProperties}
    >
      <div className="v2-card-media">
        <div className="v2-project-window">
          <div className="v2-project-window-bar" aria-hidden="true">
            <span className="v2-project-window-dots"><i /><i /><i /></span>
            <span className="v2-project-window-address">{project.title}</span>
            <span className="v2-project-window-mark">↗</span>
          </div>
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
      </div>

      <div className="v2-card-footer">
        <div className="v2-card-meta">
          <h3 className="v2-card-title"><Link href={project.detailHref}>{project.title}</Link></h3>
          <p className="v2-card-tagline" title={project.tagline}>
            {project.tagline}
          </p>
          <TechStackIcons tech={project.tech} />
          <div className="v2-home-project-actions">
            <Link className="v2-home-project-details" href={project.detailHref}>Project details <ArrowUpRight size={14} aria-hidden="true" /></Link>
            {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={14} aria-hidden="true" /> Live</a>}
            {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><Github size={14} aria-hidden="true" /> GitHub</a>}
          </div>
        </div>
      </div>
    </article>
  );
}
