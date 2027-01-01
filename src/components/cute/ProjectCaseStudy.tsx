import { RuleFlowers } from './Flower';
import type { ProjectDetailContent } from '../../data/projectDetails';

export default function ProjectCaseStudy({ detail, github }: { detail: ProjectDetailContent; github?: string }) {
  const { howItWorks, underTheHood, testing } = detail;

  return (
    <>
      <section className="ct-section ct-case-section" id="workflow" aria-labelledby="ct-how-title">
        <RuleFlowers position="top" />
        <h2 className="ct-case-title" id="ct-how-title">How it works</h2>

        <ol className="ct-case-workflow" role="list">
          {howItWorks.map((step) => (
            <li key={step.num}>
              <span className="ct-case-step-number" aria-hidden="true">{step.num}</span>
              <div>
                <h3>{step.title}</h3>
                {step.points.length === 1 ? (
                  <p>{step.points[0]}</p>
                ) : (
                  <ul className="ct-case-points">
                    {step.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {testing && (
        <section className="ct-section ct-case-section" id="testing" aria-labelledby="ct-testing-title">
          <RuleFlowers position="top" />
          <h2 className="ct-case-title" id="ct-testing-title">How I tested the full site</h2>
          <p className="ct-case-prose">{testing.intro}</p>
          <ul className="ct-case-points ct-case-session">
            {testing.session.map(({ title, body }) => (
              <li key={title}><strong>{title}</strong> — {body}</li>
            ))}
          </ul>
          <div className="ct-case-system ct-case-testing">
            <h3>My findings and regression tests</h3>
            <dl>
              {testing.checks.map(({ title, body, pr }) => (
                <div key={title}>
                  <dt>
                    {title}
                    {github && (
                      <a href={`${github}/pull/${pr}`} target="_blank" rel="noopener noreferrer">
                        PR #{pr} ↗
                      </a>
                    )}
                  </dt>
                  <dd>{body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="ct-case-prose">{testing.teamResult}</p>
          <div className="ct-case-index">
            {testing.evidence.map(({ label, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a>
            ))}
          </div>
        </section>
      )}

      <section className="ct-section ct-case-section" id="engineering" aria-labelledby="ct-hood-title">
        <RuleFlowers position="top" />
        <h2 className="ct-case-title" id="ct-hood-title">Engineering decisions</h2>
        <p className="ct-case-prose">{underTheHood.intro}</p>

        <div className="ct-case-system">
          <h3>How the system fits together</h3>
          <dl>
            {underTheHood.layers.map((layer) => (
              <div key={layer.title}>
                <dt>{layer.title}</dt>
                <dd>{layer.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="ct-case-decisions" role="list">
          {underTheHood.parts.map((part) => (
            <li key={part.title}>
              <h3>{part.title}</h3>
              <p>{part.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
