import type { CSSProperties } from 'react';
import { stackLayers } from '../../data/content';
import { Flower, RuleFlowers } from './Flower';
import Reveal from './Reveal';

export default function CuteStack() {
  return (
    <section className="ct-section ct-skills" data-puff-section="skills">
      <RuleFlowers position="top" />

      <Reveal>
        <div className="ct-section-head">
          <h2 className="ct-section-title">
            the stack<span>.</span>
            <Flower
              className="ct-title-flower"
              variant="pink-layered"
              size={15}
              rotate={10}
            />
          </h2>
          <span className="ct-section-note">tools I reach for</span>
        </div>
      </Reveal>

      <div className="ct-stack-grid">
        {stackLayers.map((layer, index) => (
          <Reveal key={layer.title} delay={index * 0.05}>
            <div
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
          </Reveal>
        ))}
      </div>
    </section>
  );
}
