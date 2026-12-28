import { Flower, RuleFlowers } from './Flower';
import Reveal from './Reveal';
import type { ProjectDetailContent } from '../../data/projectDetails';

export default function ProjectCaseStudy({ detail }: { detail: ProjectDetailContent }) {
  const { howItWorks, underTheHood } = detail;

  return (
    <>
      <section className="ct-section ct-case-section" aria-labelledby="ct-how-title">
        <RuleFlowers position="top" />
        <Reveal>
          <p className="ct-section-kicker">01 · how it works</p>
          <h2 className="ct-detail-title" id="ct-how-title">
            what it does
            <Flower className="ct-title-flower" variant="mint" size={14} rotate={12} />
          </h2>

          <ol className="ct-flow">
            {howItWorks.map((step) => (
              <li key={step.num} className="ct-flow-step">
                <span className="ct-flow-num" aria-hidden="true">
                  {step.num}
                </span>
                <div className="ct-flow-copy">
                  <h3 className="ct-flow-title">{step.title}</h3>
                  <p className="ct-flow-body">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="ct-section ct-case-section" aria-labelledby="ct-hood-title">
        <RuleFlowers position="top" />
        <Reveal>
          <p className="ct-section-kicker">02 · built with</p>
          <h2 className="ct-detail-title" id="ct-hood-title">
            under the hood
            <Flower className="ct-title-flower" variant="sakura" size={14} rotate={-10} />
          </h2>
          <p className="ct-detail-body ct-case-intro">{underTheHood.intro}</p>

          <ol className="ct-arch-flow" aria-label="System flow">
            {underTheHood.flow.map((node, index) => (
              <li key={node} className="ct-arch-item">
                <span className="ct-arch-node">{node}</span>
                {index < underTheHood.flow.length - 1 ? (
                  <span className="ct-arch-arrow" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>

          <div className="ct-hood-grid">
            {underTheHood.parts.map((part) => (
              <article key={part.title} className="ct-hood-card">
                <h3 className="ct-hood-title">{part.title}</h3>
                <p className="ct-hood-body">{part.body}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
