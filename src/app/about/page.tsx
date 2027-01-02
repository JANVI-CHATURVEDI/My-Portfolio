import PreviewImage from '../../components/PreviewImage';
import { GraduationCap, MapPin, Quote } from 'lucide-react';
import { education, quote } from '../../data/content';
import CuteCertifications from '../../components/cute/CuteCertifications';
import { InkMark, PortraitMarks, RuleMarks } from '../../components/cute/InkMark';
import LocalTime from '../../components/cute/LocalTime';
import Reveal from '../../components/cute/Reveal';
import { PhotoGallery } from '../../components/ui/gallery';

const INTERESTS = ['Kho-Kho medalist', 'Music', 'Open source', 'Film'];

export default function AboutPage() {
  return (
    <main className="ct-main ct-about">
      <section className="ct-section ct-about-hero" data-puff-section="about">
        <div className="ct-about-top">
          <div className="ct-portrait-shell ct-about-portrait">
            <div className="ct-portrait">
              <PreviewImage
                src="/images/about-portrait.jpg"
                alt="Portrait of Janvi Chaturvedi"
                width={200}
                height={200}
                priority
                className="ct-portrait-img"
              />
            </div>
            <PortraitMarks set="about" />
            <span className="ct-portrait-glow" aria-hidden="true" />
          </div>

          <div className="ct-about-copy">
            <h1 className="ct-page-title">
              <mark className="ct-about-highlight">
                Most of my work is invisible. The rest is the part you can feel.
              </mark>
            </h1>
          </div>
          <p className="ct-lede ct-about-lede">
            A full-stack developer from Kanpur who likes the quiet parts of building software:
            clean APIs, thoughtful interfaces and systems that do not need to shout.
          </p>
          <p className="ct-location ct-about-loc">
            <MapPin size={13} aria-hidden="true" />
            Kanpur, India
            <span className="ct-location-sep" aria-hidden="true">
              ·
            </span>
            <LocalTime />
          </p>
        </div>

        <div className="ct-bio ct-about-bio">
          <p>
            I started with small frontend experiments and gradually found myself drawn to
            everything behind the interface. These days, I work mostly with Python, Django,
            React and PostgreSQL, building applications that bring thoughtful design and solid
            engineering together.
          </p>
          <p>
            I&apos;m drawn to the details that are easy to overlook: a well-structured database,
            an interface that feels intuitive, a loading state that doesn&apos;t leave you
            guessing, or an interaction that feels just right. I enjoy understanding how things
            work beneath the surface just as much as bringing them to life.
          </p>
        </div>
      </section>

      <section className="ct-section ct-education" data-puff-section="education">
        <RuleMarks position="top" />

        <Reveal>
          <div className="ct-section-head">
            <h2 className="ct-section-title">
              education<span>.</span>
              <InkMark
                className="ct-title-mark"
                variant="star"
                size={15}
                rotate={-8}
              />
            </h2>
          </div>
        </Reveal>

        <ul className="ct-education-list">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 0.06}>
              <li className="ct-education-card ct-host">
                <span className="ct-education-icon" aria-hidden="true">
                  <GraduationCap size={19} />
                </span>
                <span className="ct-education-copy">
                  <span className="ct-education-degree">{item.degree}</span>
                  <span className="ct-education-school">{item.institution}</span>
                  <span className="ct-education-meta">
                    {item.location} · {item.period}
                    {item.current ? <span className="ct-now-pill">now</span> : null}
                  </span>
                </span>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <CuteCertifications />

      <section id="offclock" className="ct-section ct-offclock">
        <RuleMarks position="top" />

        <Reveal>
          <div className="ct-section-head">
            <h2 className="ct-section-title">
              away from the keyboard<span>.</span>
              <InkMark
                className="ct-title-mark"
                variant="flash"
                size={15}
                rotate={-12}
              />
            </h2>
            <span className="ct-section-note">off the clock</span>
          </div>
        </Reveal>

        <div className="ct-offclock-grid">
          <Reveal>
            <figure className="ct-offclock-photo ct-host">
              <div className="ct-offclock-photo-media">
                <PreviewImage
                  unoptimized
                  loading="eager"
                  fetchPriority="low"
                  src="/images/hero-bg.jpg"
                  alt="Guitar, headphones and printed matter on the wall"
                  fill
                  sizes="(max-width: 767px) 90vw, 320px"
                />
                <figcaption className="ct-offclock-tags">
                  {INTERESTS.map((interest) => (
                    <span key={interest}>{interest}</span>
                  ))}
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="ct-offclock-copy">
              <p>
                Usually somewhere between an anime episode, a K-drama marathon and a book I
                can&apos;t put down. I recently finished Demon Slayer (I&apos;m absolutely
                fine). The Alchemist still occupies a little corner of my mind. I also play
                kho-kho, and occasionally have a medal to prove I&apos;m not just sitting
                around watching anime.
              </p>
              <p>
                Outside all that, I enjoy sketching, flowers and the occasional creative rabbit
                hole.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="ct-section ct-gallery-section" data-puff-section="gallery" aria-label="Photo gallery">
        <RuleMarks position="top" />
        <Reveal>
          <div className="ct-section-head">
            <h2 className="ct-section-title">
              gallery<span>.</span>
              <InkMark
                className="ct-title-mark"
                variant="star"
                size={15}
                rotate={-10}
              />
            </h2>
          </div>
        </Reveal>
        <PhotoGallery animationDelay={0.15} />
      </section>

      <section className="ct-section ct-quote-section">
        <RuleMarks position="top" />

        <Reveal>
          <div className="ct-section-head">
            <h2 className="ct-section-title">
              personal favourite quote<span>.</span>
              <InkMark
                className="ct-title-mark"
                variant="glint"
                size={15}
                rotate={-10}
              />
            </h2>
          </div>
        </Reveal>

        <figure className="ct-quote ct-host">
          <Quote size={18} aria-hidden="true" />
          <blockquote>
            {quote.lang ? <p className="ct-quote-lang">{quote.lang}</p> : null}
            <p>{quote.text}</p>
          </blockquote>
          <figcaption>{quote.source}</figcaption>
        </figure>
      </section>
    </main>
  );
}
