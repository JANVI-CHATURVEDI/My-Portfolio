import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import PreviewImage from '../../components/PreviewImage';
import ProjectCaseStudy from '../../components/cute/ProjectCaseStudy';
import { projectDetails, type ProjectDetailContent } from '../../data/projectDetails';
import { playSound } from '../../lib/sound';
import type { ArchiveFile } from './catalog';

const oddspace: ProjectDetailContent = {
  category: 'Collaborative editor',
  headline: 'A photo book you can explore together.',
  previewAlt: 'An illustrated scrapbook from Oddspace.',
  focus: 'What if a ticket stub could turn the page?',
  problem: 'In a photo grid, every picture leads to the next picture. I wanted a reader to follow a clue instead. In the sample book, a ticket takes you from the photos to the trip log.',
  features: [
    {title: 'Make a spread', body: 'Use one of six photo stories or begin with a blank page. Photos land in editable frames, with extra pages for any that don’t fit.'},
    {title: 'Give objects a destination', body: 'Turn a cutout, note or ticket into a link to another page. Add handwriting, a poll or an RSVP.'},
    {title: 'Invite another editor', body: 'Friends can work on a private board, pin feedback to a picture and restore earlier versions.'},
  ],
  journey: 'From a handful of photos to a link',
  steps: [
    {title: 'Start locally', body: 'Guests can make and save a book without an account. The browser keeps photos and drafts in IndexedDB.'},
    {title: 'Edit in layers', body: 'Move frames, cut a sticker out of a photo and link it to another spread. The editor and reader share an SVG renderer.'},
    {title: 'Send a copy', body: 'Publish a snapshot or download an interactive HTML file. Later edits stay in the draft until you publish again.'},
  ],
  decisions: [
    {title: 'Save commands against the latest revision', body: 'Sending a whole stale page could undo someone else’s changes. The server applies individual edits and reports conflicting fields so the editor can retain unsynced work.', path: 'src/app/api/live-boards/route.ts'},
    {title: 'Keep the shared book stable', body: 'Readers see the published snapshot while editors keep working. A browser test checks that the two versions stay separate.', path: 'tests/browser/publish.spec.ts'},
    {title: 'Keep photos on the device during AI edits', body: 'Cutouts run locally. The assistant uses a prompt and layout details to propose edits that the creator can review before applying.', path: 'src/app/api/ai/route.ts'},
  ],
  evidence: {title: 'Two editors, one field', body: 'The two-session browser test exercises edits to different fields, then a collision on the same field. The first pair should merge. The collision should leave the second editor’s work recoverable.', path: 'tests/browser/live-editing.spec.ts'},
  stack: [
    {title: 'Editor & reader', body: 'Next.js, React, TypeScript, Zustand and SVG'},
    {title: 'Persistence', body: 'IndexedDB for guests, Supabase Auth, PostgreSQL and Supabase Storage for shared work'},
    {title: 'Creative tools', body: 'MediaPipe and Cloudflare Workers AI'},
    {title: 'Verification', body: 'Vitest, Playwright and GitHub Actions'},
  ],
};

export default function CaseReader({project,close}: { project: ArchiveFile; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const detail = project.id === 0 ? oddspace : projectDetails[project.id]!;
  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  function dismiss() {
    dialog.current?.close();
    void playSound('paper');
    close();
  }

  return (
    <dialog className="case-reader" ref={dialog} aria-label={project.title+' case study'}
      onCancel={e => {e.preventDefault(); e.stopPropagation(); dismiss();}}
      onClick={e => {if (e.target === e.currentTarget) dismiss();}}>
      <div className="reader-bar">
        <button onClick={dismiss}><ArrowLeft/> Projects</button>
        <span>{project.short}</span>
        <a href={project.detailHref ?? project.github+'#readme'} target="_blank" rel="noreferrer">
          {project.detailHref ? 'Full page' : 'README'} <ArrowUpRight/>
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
          <div className="reader-role">{project.role}</div>
          <div className="ink-links">
            <a href={project.live} target="_blank" rel="noreferrer">Live ↗</a>
            <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            {project.extra && <a href={project.extra.href} target="_blank" rel="noreferrer">{project.extra.label} ↗</a>}
          </div>
        </div>
        <ProjectCaseStudy detail={detail} github={project.github}/>
        <button onClick={dismiss}><ArrowLeft/> Back to projects</button>
      </article>
    </dialog>
  );
}
