import Image from 'next/image';
import type { CSSProperties } from 'react';
import { GraduationCap, MapPin, Quote } from 'lucide-react';
import { education, quote, stackLayers } from '../../data/content';
import { Flower, PortraitScatterFlowers, RuleFlowers } from '../../components/cute/Flower';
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
              <Image
                src="/images/about-portrait.jpg"
                alt="Portrait of Janvi Chaturvedi"
                width={200}
                height={200}
                priority
                className="ct-portrait-img"
              />
            </div>
            <PortraitScatterFlowers set="about" />
            <span className="ct-portrait-glow" aria-hidden="true" />
          </div>

          <div className="ct-about-copy">
            <h1 className="ct-page-title">
              Most of my work is invisible. The rest is the part you can feel<span>.</span>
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
        <RuleFlowers position="top" />

        <Reveal>
          <div className="ct-section-head">
            <h2 className="ct-section-title">
              education<span>.</span>
              <Flower
                className="ct-title-flower"
                variant="lavender"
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

      <section id="offclock" className="ct-section ct-offclock">
        <RuleFlowers position="top" />

        <Reveal>
          <div className="ct-section-head">
            <h2 className="ct-section-title">
              away from the keyboard<span>.</span>
              <Flower
                className="ct-title-flower"
                variant="mint"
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
                <Image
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
        <RuleFlowers position="top" />
        <Reveal>
          <div className="ct-section-head">
            <h2 className="ct-section-title">
              gallery<span>.</span>
              <Flower
                className="ct-title-flower"
                variant="lavender"
                size={15}
                rotate={-10}
              />
            </h2>
          </div>
        </Reveal>
        <PhotoGallery animationDelay={0.15} />
      </section>

      <section className="ct-section ct-quote-section">
        <RuleFlowers position="top" />

        <Reveal>
          <div className="ct-section-head">
            <h2 className="ct-section-title">
              personal favourite quote<span>.</span>
              <Flower
                className="ct-title-flower"
                variant="sakura"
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
