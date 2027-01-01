import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { RuleFlowers } from './Flower';
import type { ProjectDetailContent } from '../../data/projectDetails';

type StudyProps = { detail: ProjectDetailContent; github?: string };

function SourceLink({ github, path, title }: { github?: string; path: string; title: string }) {
  if (!github) return null;
  return (
    <a className="ct-case-source" href={`${github}/blob/main/${path}`} target="_blank" rel="noopener noreferrer">
      {path.split('#')[0].split('/').pop()} <span className="sr-only">for {title}</span>
      <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  );
}

function TestingSection({ testing, github }: { testing: NonNullable<ProjectDetailContent['testing']>; github?: string }) {
  return (
    <section className="ct-section ct-case-section" id="testing" aria-labelledby="ct-testing-title">
      <RuleFlowers position="top" />
      <h2 className="ct-case-title" id="ct-testing-title">How I tested the full site</h2>
      <p className="ct-case-prose">{testing.intro}</p>
      <ul className="ct-case-points">
        {testing.session.map(({ title, body }) => (
          <li key={title}><strong>{title}</strong> — {body}</li>
        ))}
      </ul>
      <details className="ct-case-checks">
        <summary>My findings and regression tests <ChevronDown size={16} aria-hidden="true" /></summary>
        <dl className="ct-case-table">
          {testing.checks.map(({ title, body, pr }) => (
            <div key={title}>
              <dt>
                {title}
                {github && <a className="ct-case-source" href={`${github}/pull/${pr}`} target="_blank" rel="noopener noreferrer">
                  PR #{pr} <ArrowUpRight size={13} aria-hidden="true" />
                </a>}
              </dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
        <p className="ct-case-prose">{testing.teamResult}</p>
      </details>
      <div className="ct-case-links">
        {testing.evidence.map(({ label, href }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer">
            {label} <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

export default function ProjectCaseStudy({ detail, github }: StudyProps) {
  const { focus, problem, features, journey, steps, decisions, testing, evidence, stack } = detail;

  return (
    <>
      <section className="ct-section ct-case-section ct-case-overview" id="overview" aria-labelledby="ct-overview-title">
        <RuleFlowers position="top" />
        <p className="ct-eyebrow">Why I built it</p>
        <h2 className="ct-case-title" id="ct-overview-title">{focus}</h2>
        <p className="ct-case-prose">{problem}</p>
      </section>

      <section className="ct-section ct-case-section" id="features" aria-labelledby="ct-features-title">
        <RuleFlowers position="top" />
        <h2 className="ct-case-title" id="ct-features-title">Features</h2>
        <ul className="ct-case-features" role="list">
          {features.map(({ title, body }) => (
            <li key={title}><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ul>
      </section>

      <section className="ct-section ct-case-section" id="workflow" aria-labelledby="ct-how-title">
        <RuleFlowers position="top" />
        <p className="ct-eyebrow">How it works</p>
        <h2 className="ct-case-title" id="ct-how-title">{journey}</h2>
        <ol className="ct-case-workflow" role="list">
          {steps.map(({ title, body }, index) => (
            <li key={title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {testing && <TestingSection testing={testing} github={github} />}

      <section className="ct-section ct-case-section" id="engineering" aria-labelledby="ct-engineering-title">
        <RuleFlowers position="top" />
        <h2 className="ct-case-title" id="ct-engineering-title">Engineering decisions</h2>
        <aside className="ct-case-evidence" aria-labelledby="ct-evidence-title">
          <h3 id="ct-evidence-title">{evidence.title}</h3>
          <p>{evidence.body}</p>
          <SourceLink github={github} path={evidence.path} title={evidence.title} />
        </aside>
        <dl className="ct-case-table">
          {decisions.map(({ title, body, path }) => (
            <div key={title}>
              <dt>{title}<SourceLink github={github} path={path} title={title} /></dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="ct-section ct-case-section" id="stack" aria-labelledby="ct-stack-title">
        <RuleFlowers position="top" />
        <h2 className="ct-case-title" id="ct-stack-title">Tech stack</h2>
        <dl className="ct-case-table ct-case-stack">
          {stack.map(({ title, body }) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
        </dl>
      </section>
    </>
  );
}
