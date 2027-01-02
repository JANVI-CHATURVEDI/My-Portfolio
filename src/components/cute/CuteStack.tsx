import type { CSSProperties } from 'react';
import { stackLayers } from '../../data/content';
import { InkMark, RuleMarks } from './InkMark';

export default function CuteStack() {
  return (
    <section id="stack" className="ct-section ct-skills" data-puff-section="skills">
      <RuleMarks position="top" />

      <div className="ct-section-head">
        <h2 className="ct-section-title">
          the stack<span>.</span>
          <InkMark
            className="ct-title-mark"
            variant="heart"
            size={15}
            rotate={10}
          />
        </h2>
        <span className="ct-section-note">tools I reach for</span>
      </div>

      <div className="ct-stack-grid">
        {stackLayers.map((layer) => (
          <div
            key={layer.title}
            className="ct-stack-card ct-host"
            style={{ '--stack-color': layer.color } as CSSProperties}
          >
            <p className="ct-stack-title">
              {layer.title}
              <span>{layer.note}</span>
            </p>
            <ul className="ct-tech-pills">
              {layer.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
