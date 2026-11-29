'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, Plus } from 'lucide-react';
import { projects, type Project } from '../../data/content';
import ProjectShot from '../../components/ProjectShot';
import WorksWheel, { type WorksWheelItem } from '../../components/ui/works-wheel';
import { getLenis } from '../../utils/scroll';
import { EASE } from '../../lib/motion';
type Filter = 'All' | 'Live' | 'Building';
const FILTERS: Filter[] = ['All', 'Live', 'Building'];
function hrefOf(project: Project) {
    return project.link || project.github;
}
function matches(project: Project, filter: Filter) {
    if (filter === 'All')
        return true;
    return filter === 'Live'
        ? project.status === 'completed'
        : project.status === 'in-progress';
}
export default function ProjectsPage() {
    const [filter, setFilter] = useState<Filter>('All');
    const [activeId, setActiveId] = useState<number>(projects[0]?.id ?? 0);
    const [openId, setOpenId] = useState<number | null>(null);
    const [hoverPos, setHoverPos] = useState<{
        x: number;
        y: number;
    } | null>(null);
    const [hoverProjectId, setHoverProjectId] = useState<number | null>(null);
    const reduced = useReducedMotion();
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    const isReduced = mounted && !!reduced;
    const trackRef = useRef<HTMLDivElement>(null);
    const visible = useMemo(() => projects.filter((project) => matches(project, filter)), [filter]);
    const active = visible.find((project) => project.id === activeId) ?? visible[0];
    const wheelItems: WorksWheelItem[] = visible.map((project) => ({
        title: project.name,
        image: project.image,
        href: hrefOf(project),
        target: '_blank',
    }));
    const chooseFilter = (next: Filter) => {
        setFilter(next);
        setOpenId(null);
        const first = projects.find((project) => matches(project, next));
        if (first)
            setActiveId(first.id);
        const track = trackRef.current;
        if (!track)
            return;
        const top = track.getBoundingClientRect().top + window.scrollY;
        const lenis = getLenis();
        if (lenis)
            lenis.scrollTo(top, { duration: 1.2 });
        else
            window.scrollTo({ top, behavior: 'smooth' });
    };
    const scrollToProject = (index: number) => {
        const track = trackRef.current;
        if (!track)
            return;
        const top = track.getBoundingClientRect().top + window.scrollY;
        const travel = Math.max(track.offsetHeight - window.innerHeight, 1);
        const progress = (index + 1) / Math.max(visible.length, 1);
        const target = top + progress * travel;
        const lenis = getLenis();
        if (lenis)
            lenis.scrollTo(target, { duration: 1.4 });
        else
            window.scrollTo({ top: target, behavior: 'smooth' });
    };
    return (<main className="relative min-h-screen overflow-x-clip pb-20 pt-12 sm:pt-16">
      <div className="shell">
        <Link href="/" aria-label="Back to home" className="group mb-6 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/45 transition-colors duration-300 hover:text-ink">
          <ArrowLeft size={14} aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1"/>
          Back to home
        </Link>

        <div className="flex items-center justify-between border-b border-ink/10 pb-3 sm:grid sm:grid-cols-3">
          <span className="micro text-ink/50">INDEX — WORK</span>
          <span className="micro hidden text-center text-ink/50 sm:block">
            THE ARCHIVE
          </span>
          <span className="micro text-right text-ink/50">BUILT WITH INTENT</span>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.h1 initial={isReduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} className="display-xl max-w-[15ch]">
              Things I&rsquo;ve <span className="serif-italic">shipped.</span>
            </motion.h1>
          </div>

          <div className="lg:col-span-4 lg:pt-3">
            <p className="max-w-[38ch] text-[14px] leading-[1.65] text-ink/60">
              Built end to end — schemas, APIs and the interface on top. Every
              project opens with the build behind it.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-1.5">
              {FILTERS.map((item) => (<button key={item} type="button" onClick={() => chooseFilter(item)} aria-pressed={filter === item} className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-300 ${filter === item
                ? 'border-ink bg-ink text-[var(--paper)]'
                : 'border-ink/12 text-ink/50 hover:border-ink/35 hover:text-ink'}`}>
                  {item}
                </button>))}
            </div>
          </div>
        </div>

        <div ref={trackRef} data-works-track data-hv="project" className="relative mt-6 hidden md:block" style={{ height: `${visible.length * 100}vh` }}>
          <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
            <div className="grid w-full grid-cols-12 items-stretch gap-8 xl:gap-12">
            <div className="col-span-7">
              <div className="relative h-[64vh] min-h-[30rem]">
                <WorksWheel key={filter} items={wheelItems} center={<div className="flex flex-col items-center gap-2.5 text-center">
                      <span className="display-md text-ink">
                        The <span className="serif-italic">Index</span>
                      </span>
                      <span className="max-w-[24ch] text-balance text-[13px] leading-[1.5] text-ink/50">
                        Things I&rsquo;ve imagined, designed &amp; built.
                      </span>
                    </div>} ariaLabel="Project wheel" action="Open" scrollDriven onPick={scrollToProject} onActiveChange={(index) => {
            const project = visible[index];
            if (project)
                setActiveId(project.id);
        }} className="h-full"/>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-center border-l border-ink/10 pl-8 xl:pl-12">
              <AnimatePresence mode="wait">
                {active && (<motion.div key={active.id} initial={isReduced ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={isReduced ? undefined : { opacity: 0, y: -14 }} transition={{ duration: isReduced ? 0 : 0.45, ease: EASE }}>
                    <div className="flex items-center gap-3">
                      <span className="h-px w-8 bg-ink/15"/>
                      <span className="micro-sm flex items-center gap-2 text-ink/40">
                        <span className={`h-1 w-1 rounded-full ${active.status === 'completed' ? 'bg-ink' : 'bg-ink/30'}`}/>
                        {active.status === 'completed' ? 'Live' : 'Building'}
                      </span>
                    </div>

                    <h2 className="display-lg mt-4">{active.name}</h2>
                    <p className="serif-italic mt-3 max-w-[32ch] text-xl text-ink/60 sm:text-2xl">
                      {active.description}
                    </p>
                    <p className="mt-5 max-w-[46ch] text-[14px] leading-[1.65] text-ink/60">
                      {active.longDescription ?? active.description}
                    </p>

                    {active.features && (<>
                        <p className="micro mt-7 text-ink/40">Inside the build</p>
                        <ul className="mt-3 space-y-2.5">
                          {active.features.map((feature) => (<li key={feature} className="flex gap-3 text-[13px] leading-[1.55] text-ink/60">
                              <span aria-hidden className="mt-[8px] h-px w-3 shrink-0 bg-ink/30"/>
                              <span>{feature}</span>
                            </li>))}
                        </ul>
                      </>)}

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {active.tags.map((tag) => (<span key={tag} className="rounded-full border border-ink/12 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-ink/55">
                          {tag}
                        </span>))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-ink/10 pt-5">
                      {active.link && (<a href={active.link} target="_blank" rel="noopener noreferrer" data-cursor="view" className="link-line text-[13px] font-medium">
                          View live
                          <ExternalLink size={13}/>
                        </a>)}
                      {active.github && (<a href={active.github} target="_blank" rel="noopener noreferrer" className="link-line text-[13px] font-medium text-ink/60">
                          Source
                          <Github size={13}/>
                        </a>)}
                      <span className="micro-sm text-ink/35">
                        {active.year} · {active.role}
                      </span>
                    </div>
                  </motion.div>)}
              </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 md:hidden">
          <div className="border-t border-ink/10">
            {visible.map((project, i) => {
            const open = openId === project.id;
            const href = hrefOf(project);
            const status = project.status === 'completed' ? 'Live' : 'Building';
            return (<div key={project.id} className="border-b border-ink/10">
                  <button type="button" onClick={() => setOpenId(open ? null : project.id)} data-hv="project" onMouseEnter={() => {
                    setHoverProjectId(project.id);
                    setHoverPos(null);
                }} onMouseLeave={() => setHoverProjectId(null)} onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setHoverPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
                }} aria-expanded={open} aria-controls={`project-panel-${project.id}`} className="group grid w-full grid-cols-[1.5rem_1fr_auto] items-center gap-4 py-5 text-left transition-colors duration-300 hover:bg-ink/[0.03] sm:grid-cols-[1.5rem_1fr_5rem_7rem_auto] sm:gap-6 sm:py-6 relative">
                    <span className="micro-sm self-start pt-1.5 text-ink/30">
                      {String(i + 1).padStart(2, '0')}
                    </span>

                    <span className="min-w-0">
                      <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-[clamp(1.3rem,2.8vw,2rem)] leading-none tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                          {project.name}
                        </span>
                        <span className="micro-sm text-ink/30 sm:hidden">{project.year}</span>
                      </span>
                      <span className="mt-2 block text-[12.5px] text-ink/50">
                        {project.description}
                      </span>
                    </span>

                    <span className="micro-sm hidden whitespace-nowrap text-ink/30 lg:block">
                      {project.tags.slice(0, 2).join(' · ')}
                      {project.tags.length > 2 && (<span className="text-ink/20"> +{project.tags.length - 2}</span>)}
                    </span>

                    <span className="micro-sm hidden text-ink/35 sm:block">{project.year}</span>

                    <span className="hidden items-center gap-2 sm:flex">
                      <span className={`h-1 w-1 rounded-full ${project.status === 'completed' ? 'bg-ink' : 'bg-ink/30'}`}/>
                      <span className="micro-sm text-ink/40">{status}</span>
                    </span>

                    {hoverProjectId === project.id && hoverPos && (<div className="absolute rounded-[6px] shadow-[0_20px_60px_-15px_rgba(11,11,12,0.35)] overflow-hidden pointer-events-none z-10" style={{
                        top: hoverPos.y - 16,
                        left: hoverPos.x + 14,
                        width: 176,
                        height: 132,
                        opacity: 1,
                        transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}>
                        <img src={project.image} alt={project.name} className="h-full w-full object-fill object-center" decoding="async" loading="lazy"/>
                      </div>)}

                    <span className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ${open
                    ? 'rotate-45 border-ink bg-ink text-[var(--paper)]'
                    : 'border-ink/15 text-ink group-hover:border-ink/40'}`}>
                      <Plus size={14} aria-hidden/>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (<motion.div key="panel" id={`project-panel-${project.id}`} role="region" aria-label={`${project.name} details`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: isReduced ? 0 : 0.55, ease: EASE }} className="overflow-hidden">
                        <div className="grid gap-7 pb-9 lg:grid-cols-12 lg:gap-10">
                          <div className="lg:col-span-7">
                            {href ? (<a href={href} target="_blank" rel="noopener noreferrer" data-cursor="view" aria-label={`${project.name} — open project`} className="group block">
                                <ProjectShot image={project.image} name={project.name} link={href} priority/>
                              </a>) : (<ProjectShot image={project.image} name={project.name} priority/>)}

                            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                              <span className="micro-sm text-ink/35">{project.year}</span>
                              <span className="h-3 w-px bg-ink/15"/>
                              <span className="micro-sm text-ink/35">{project.role}</span>
                              <span className="h-3 w-px bg-ink/15"/>
                              <span className="micro-sm text-ink/35">{status}</span>
                            </div>
                          </div>

                          <div className="lg:col-span-5 lg:pt-1">
                            <p className="text-[14.5px] leading-[1.7] text-ink/65">
                              {project.longDescription ?? project.description}
                            </p>

                            {project.features && (<>
                                <p className="micro mt-7 text-ink/40">Inside the build</p>
                                <ul className="mt-3 space-y-2.5">
                                  {project.features.map((feature) => (<li key={feature} className="flex gap-3 text-[13px] leading-[1.55] text-ink/60">
                                      <span aria-hidden className="mt-[8px] h-px w-3 shrink-0 bg-ink/30"/>
                                      <span>{feature}</span>
                                    </li>))}
                                </ul>
                              </>)}

                            <div className="mt-6 flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (<span key={tag} className="rounded-full border border-ink/12 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-ink/55">
                                  {tag}
                                </span>))}
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-ink/10 pt-5">
                              {project.link && (<a href={project.link} target="_blank" rel="noopener noreferrer" className="link-line text-[13px] font-medium">
                                  View live
                                  <ExternalLink size={13}/>
                                </a>)}
                              {project.github && (<a href={project.github} target="_blank" rel="noopener noreferrer" className="link-line text-[13px] font-medium text-ink/60">
                                  Source
                                  <Github size={13}/>
                                </a>)}
                              <button type="button" onClick={() => setOpenId(null)} className="micro-sm ml-auto text-ink/35 transition-colors duration-300 hover:text-ink">
                                Close
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>)}
                  </AnimatePresence>
                </div>);
        })}
          </div>
        </div>

        {visible.length === 0 && (<p className="py-16 text-center text-sm text-ink/45">
            Nothing in this filter yet.
          </p>)}

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="display-md">More experiments brewing.</p>
            <p className="micro-sm mt-2 text-ink/40">
              Prototypes, half-formed ideas and open source.
            </p>
          </div>
          <a href="https://github.com/JANVI-CHATURVEDI" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <span>Follow on GitHub</span>
            <ArrowUpRight size={14} className="btn-arrow"/>
          </a>
        </div>
      </div>
    </main>);
}
