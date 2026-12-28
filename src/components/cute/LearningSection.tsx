import { Flower, RuleFlowers } from './Flower';
import Reveal from './Reveal';
import type { ProjectDetailContent } from '../../data/projectDetails';

export default function LearningSection({ detail }: { detail: ProjectDetailContent }) {
  return (
    <section className="ct-section ct-case-section" aria-labelledby="ct-learn-title">
      <RuleFlowers position="top" />
      <Reveal>
        <p className="ct-section-kicker">04 · learnings</p>
        <h2 className="ct-detail-title" id="ct-learn-title">
          what i learned
          <Flower className="ct-title-flower" variant="pink-layered" size={14} rotate={-10} />
        </h2>
        <p className="ct-detail-body">{detail.learnings}</p>
      </Reveal>
    </section>
  );
}
