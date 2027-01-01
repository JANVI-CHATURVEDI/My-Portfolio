import { Flower, RuleFlowers } from './Flower';
import type { ProjectDetailContent } from '../../data/projectDetails';

export default function LearningSection({ detail }: { detail: ProjectDetailContent }) {
  const { learnings } = detail;

  return (
    <section className="ct-section ct-case-section" id="reflection" aria-labelledby="ct-learn-title">
      <RuleFlowers position="top" />
      <div className="ct-case-reflection">
        <h2 className="ct-case-title" id="ct-learn-title" data-puff-margin={detail.testing ? true : undefined}>
          What I took away
        </h2>
        <ul className="ct-case-points">
          {learnings.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <Flower className="ct-case-reflection-flower" variant="pink-layered" size={38} rotate={-16} />
      </div>
    </section>
  );
}
