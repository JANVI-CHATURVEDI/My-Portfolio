'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile, selectedProjects, homeStats } from '../../data/portfolio';
import HalftoneAvatar from './HalftoneAvatar';
import ProjectCard from './ProjectCard';
import Signature from './Signature';
import BlackHoleIntro from './BlackHoleIntro';
import ExperienceList from '../ExperienceList';
import QuickNoteShelf from './QuickNoteShelf';
import NotesKeptCollection from './NotesKeptCollection';

export default function HomePage() {
  return (
    <main className="v2-main">
      <BlackHoleIntro />
      <div className="v2-container">
        <section id="home" className="v2-hero">
          <div className="v2-puff-stage" data-puff-stage aria-hidden="true" />

          <div className="v2-hero-inner">
            <div className="v2-fade-up" style={{ '--stagger': 0 } as React.CSSProperties}>
              <HalftoneAvatar />
            </div>

            <Signature />

            <p
              className="v2-tagline v2-fade-up"
              style={{ '--stagger': 1 } as React.CSSProperties}
            >
              {profile.tagline}
            </p>

            <p
              className="v2-bio v2-fade-up"
              style={{ '--stagger': 2 } as React.CSSProperties}
            >
              {profile.bio}
            </p>

            <nav
              aria-label="Social links"
              className="v2-pill-row v2-fade-up"
              style={{ '--stagger': 3 } as React.CSSProperties}
            >
              {profile.pills.map((pill) => {
                const Icon = pill.label === 'github' ? FaGithub : pill.label === 'linkedin' ? FaLinkedin : Mail;
                return (
                  <a
                    key={pill.label}
                    href={pill.url}
                    {...(pill.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="v2-pill-link"
                    data-hv={pill.label === 'email' ? 'email' : 'social'}
                  >
                    <span className="v2-pill-icon" aria-hidden="true"><Icon size={15} /></span>
                    <span>{pill.label}</span>
                    <ArrowUpRight className="v2-pill-arrow" size={13} aria-hidden="true" />
                  </a>
                );
              })}
            </nav>

            <div
              className="v2-stats-row v2-fade-up"
              style={{ '--stagger': 4 } as React.CSSProperties}
            >
              {homeStats.map((stat) => (
                <div key={stat.label} className="v2-stat-item">
                  <span className="v2-stat-num">{stat.value}</span>
                  <span className="v2-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ExperienceList />

        <section
          id="projects"
          aria-labelledby="v2-work-heading"
          className="v2-work-section v2-fade-up"
          style={{ '--stagger': 6 } as React.CSSProperties}
        >
          <div className="v2-work-header">
            <div>
              <h2 id="v2-work-heading" className="v2-work-title">
                Selected Work
              </h2>
              <p className="v2-work-subtitle">
                A curated collection of recent projects
              </p>
            </div>

            <Link href="/projects" className="v2-view-all" data-hv="work">
              <span>view all</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="v2-projects-grid">
            {selectedProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </section>

        <QuickNoteShelf />
        <NotesKeptCollection />
      </div>
    </main>
  );
}
