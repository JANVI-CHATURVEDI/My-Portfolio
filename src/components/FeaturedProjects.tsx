'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform, } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ExternalLink, Github } from 'lucide-react';
import { featuredProjectIds, projects, type Project } from '../data/content';
import ProjectShot from './ProjectShot';
import { EASE } from '../lib/motion';
const featured = featuredProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter((project): project is Project => Boolean(project));
const N = featured.length;
function ProjectMeta({ project, compact = false, }: {
    project: Project;
    compact?: boolean;
}) {
    return (<div>
      <div className="flex items-center gap-3">
        <span className="micro-sm flex items-center gap-2 text-ink/40">
          <span className={`h-1 w-1 rounded-full ${project.status === 'completed' ? 'bg-ink' : 'bg-ink/30'}`}/>
          {project.status === 'completed' ? 'Live' : 'Building'}
        </span>
      </div>

      {!compact && (<>
          <h3 className="display-lg mt-4">{project.name}</h3>
          <p className="serif-italic mt-3 max-w-[32ch] text-xl text-ink/60 sm:text-2xl">
            {project.description}
          </p>
        </>)}
      <p className="mt-5 max-w-[46ch] line-clamp-3 text-[14px] leading-[1.65] text-ink/60">
        {project.longDescription}
      </p>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (<span key={tag} className="rounded-full border border-ink/12 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-ink/55">
            {tag}
          </span>))}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-5">
        {project.link && (<a href={project.link} target="_blank" rel="noopener noreferrer" className="link-line text-[13px] font-medium">
            View live
            <ExternalLink size={13}/>
          </a>)}
        {project.github && (<a href={project.github} target="_blank" rel="noopener noreferrer" className="link-line text-[13px] font-medium text-ink/60">
            Source
            <Github size={13}/>
          </a>)}
        <span className="micro-sm text-ink/35">
          {project.year} · {project.role}
        </span>
      </div>
    </div>);
}
function ProjectFrame({ project, i }: {
    project: Project;
    i: number;
}) {
    const href = project.link || project.github;
    const inner = (<ProjectShot image={project.image} name={project.name} link={href} priority={i === 0}/>);
    return href ? (<a href={href} target="_blank" rel="noopener noreferrer" data-cursor="view" aria-label={`${project.name} — open project`} className="group block">
      {inner}
    </a>) : (<div className="group">{inner}</div>);
}
function MobileProjectCard({ project, i }: {
    project: Project;
    i: number;
}) {
    const [open, setOpen] = useState(false);
    return (<article data-hv="project" className="mobile-project border-t border-ink/10 px-5 py-6 sm:px-8">
      <ProjectFrame project={project} i={i}/>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="micro-sm text-ink/40">
            {String(i + 1).padStart(2, '0')} · {project.year}
          </span>
          <h3 className="display-md mt-1">{project.name}</h3>
          <p className="serif-italic mt-1 text-[15px] leading-snug text-ink/60">
            {project.description}
          </p>
        </div>

        <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Hide project details' : 'Show project details'} className="mobile-project-toggle flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink/60">
          <ChevronDown size={18} className={open ? 'rotate-180' : ''}/>
        </button>
      </div>

      <motion.div aria-hidden={!open} initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={{ duration: 0.32, ease: EASE }} className="overflow-hidden" style={{ pointerEvents: open ? 'auto' : 'none' }}>
        <div className="pt-4">
          <ProjectMeta project={project} compact/>
        </div>
      </motion.div>
    </article>);
}
export default function FeaturedProjects() {
    const wrapRef = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    const { scrollYProgress } = useScroll({ target: wrapRef });
    const shift = ((N - 1) / N) * 100;
    const x = useTransform(scrollYProgress, [0, 1], ['0%', `-${shift}%`]);
    return (<section id="work" data-chapter className="relative bg-[var(--paper)]">

      <div className="hidden md:block">
        <div ref={wrapRef} style={{ height: `${N * 100}vh` }} className="relative">
          <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
            <div className="shell flex items-end justify-between gap-8 pb-3 pt-8 sm:pt-10">
              <div>
                <p className="micro text-ink/50">03 — Selected work</p>
                <h2 className="display-lg mt-2">
                  Built, shipped, <span className="serif-italic">still running.</span>
                </h2>
              </div>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <motion.div style={{ x: isReduced ? 0 : x, width: `${N * 100}%` }} className="flex h-full will-change-transform">
                {featured.map((project, i) => {
            const flipped = i % 2 === 1;
            return (<article key={project.id} data-hv="project" style={{ width: `${100 / N}%` }} className="flex h-full shrink-0 items-center">
                      <div className="shell w-full">
                      <div className="grid w-full grid-cols-12 items-center gap-8 xl:gap-14">
                        <div className={`col-span-7 ${flipped ? 'order-2' : 'order-1'}`}>
                          <ProjectFrame project={project} i={i}/>
                        </div>
                        <div className={`col-span-5 ${flipped ? 'order-1' : 'order-2'}`}>
                          <ProjectMeta project={project}/>
                        </div>
                      </div>
                      </div>
                    </article>);
        })}
              </motion.div>
            </div>

            <div className="shell pb-7">
              <div className="flex items-center justify-end gap-4 border-t border-ink/10 pt-4">
                <Link href="/projects" className="link-line hidden text-[12px] font-medium sm:flex">
                  All projects
                  <ArrowUpRight size={13}/>
                </Link>
                <span className="relative block h-px w-24 bg-ink/15">
                  <motion.span style={{ scaleX: scrollYProgress }} className="absolute inset-0 block origin-left bg-ink"/>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden">
        <div className="shell pt-12">
          <p className="micro text-ink/50">03 — Selected work</p>
          <h2 className="display-lg mt-2">
            Built, shipped, <span className="serif-italic">still running.</span>
          </h2>
        </div>

        <div className="mt-6">
          {featured.map((project, i) => (<MobileProjectCard key={project.id} project={project} i={i}/>))}
        </div>

        <div className="px-5 pb-14 sm:px-8">
          <Link href="/projects" className="btn btn-ghost w-full">
            <span>All projects</span>
            <ArrowUpRight size={14} className="btn-arrow"/>
          </Link>
        </div>
      </div>
    </section>);
}
