import {
  ArrowUpRight,
  Award,
  GitPullRequest,
  GraduationCap,
  Medal,
  Sparkles,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import { certifications, type RecognitionKind } from '../../data/content';
import BronzeMedalReveal from './BronzeMedalReveal';
import { Flower, RuleFlowers } from './Flower';
import Reveal from './Reveal';

const KIND_ICONS: Record<RecognitionKind, LucideIcon> = {
  trophy: Trophy,
  finalist: Medal,
  bronze: Medal,
  code: GitPullRequest,
  award: Award,
  internship: GraduationCap,
};

export default function CuteCertifications() {
  return (
    <section id="certifications" className="ct-section ct-certifications">
      <RuleFlowers position="top" />

      <Reveal>
        <div className="ct-section-head">
          <h2 className="ct-section-title">
            achievements &amp; recognition<span>.</span>
            <Flower
              className="ct-title-flower"
              variant="lavender"
              size={15}
              rotate={-10}
            />
          </h2>
          <span className="ct-section-note">
            <Sparkles size={13} aria-hidden="true" />
            medals, certificates &amp; merged code
          </span>
        </div>
      </Reveal>

      <ul className="ct-cert-list">
        {certifications.map((cert, index) => {
          const kind = cert.kind ?? 'award';
          const Icon = KIND_ICONS[kind];

          const body = (
            <>
              <span className="ct-cert-icon" aria-hidden="true">
                <Icon size={20} />
              </span>
              <span className="ct-cert-copy">
                <span className="ct-cert-title-row">
                  <span className="ct-cert-title">{cert.title}</span>
                  <span className="ct-cert-issuer">{cert.issuer}</span>
                  {cert.year ? <span className="ct-cert-year">{cert.year}</span> : null}
                </span>
                <span className="ct-cert-note" title={cert.note}>{cert.note}</span>
              </span>
              {cert.href ? (
                <span className="ct-cert-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              ) : null}
            </>
          );

          return (
            <Reveal key={`${cert.title}-${cert.issuer}`} delay={index * 0.05}>
              <li>
                {cert.href ? (
                  <a
                    className="ct-cert-card ct-host"
                    data-puff-control="credential"
                    data-kind={kind}
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${cert.title}, ${cert.issuer}. ${cert.note} Opens the credential in a new tab.`}
                  >
                    {body}
                  </a>
                ) : kind === 'bronze' ? (
                  <BronzeMedalReveal>{body}</BronzeMedalReveal>
                ) : (
                  <div className="ct-cert-card ct-cert-card--static" data-kind={kind}>
                    {body}
                  </div>
                )}
              </li>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
