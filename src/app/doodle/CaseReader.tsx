import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import PreviewImage from '../../components/PreviewImage';
import ProjectCaseStudy from '../../components/cute/ProjectCaseStudy';
import { projectDetails } from '../../data/projectDetails';
import { playSound } from '../../lib/sound';
import type { ArchiveFile } from './catalog';

export default function CaseReader({project,close}: { project: ArchiveFile; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const detail = projectDetails[project.id]!;
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  function dismiss() {
    dialog.current?.close();
    void playSound('closePanel');
    close();
  }

  return (
    <dialog className="case-reader" ref={dialog} aria-label={project.title+' case study'}
      onCancel={e => {e.preventDefault(); e.stopPropagation(); dismiss();}}
      onClick={e => {if (e.target === e.currentTarget) dismiss();}}>
      <div className="reader-bar">
        <button onClick={dismiss}><ArrowLeft/> Projects</button>
        <span>{project.short}</span>
        <a href={project.detailHref} target="_blank" rel="noreferrer">
          Full page <ArrowUpRight/>
        </a>
      </div>
      <article className="case-paper" tabIndex={0} aria-label="Case study text">
        <div className="reader-title">
          <a className="reader-print" href={project.live} target="_blank" rel="noreferrer" aria-label={'Visit '+project.title}>
            <PreviewImage src={project.image} width={480} height={270} unoptimized alt={detail.previewAlt}/>
            <span>{project.short} ↗</span>
          </a>
          <small>{detail.category}</small>
          <h1>{project.title}</h1>
          <p>{detail.headline}</p>
          {project.contribution && (
            <>
              <p>{project.summary}</p>
              <p>{project.contribution}</p>
            </>
          )}
          <div className="reader-role">
            {project.role}
            {project.contribution && ` · ${project.status} · ${project.year}`}
          </div>
          {project.contribution && <div className="project-tools">{project.tools}</div>}
          <div className="ink-links">
            <a href={project.live} target="_blank" rel="noreferrer">Live ↗</a>
            <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            {project.extra && <a href={project.extra.href} target="_blank" rel="noreferrer">{project.extra.label} ↗</a>}
          </div>
        </div>
        <ProjectCaseStudy detail={detail} github={project.github}/>
        {detail.motivation && (
          <div className="ct-case-links">
            <a href={project.live} target="_blank" rel="noreferrer">Live project ↗</a>
            <a href={project.github} target="_blank" rel="noreferrer">Source ↗</a>
            <a href={`${project.github}#readme`} target="_blank" rel="noreferrer">README ↗</a>
          </div>
        )}
        <button onClick={dismiss}><ArrowLeft/> Back to projects</button>
      </article>
    </dialog>
  );
}
