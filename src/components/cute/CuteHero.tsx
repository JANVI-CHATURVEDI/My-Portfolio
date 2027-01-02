import PreviewImage from '../PreviewImage';
import Link from 'next/link';
import { ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Mail } from 'lucide-react';
import { EMAIL_URL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, X_URL } from '../../lib/socials';
import type { ActivitySource } from '../../lib/activity';
import { Suspense } from 'react';
import { InkMark, PortraitMarks } from './InkMark';
import LocalTime from './LocalTime';
import HeroRole from './HeroRole';
import HeroActivityServer from './HeroActivityServer';
import { HeroActivityFallback } from './HeroActivity';
import Butterfly from './Butterfly';

const SOCIALS = [
  { label: 'GitHub', href: GITHUB_URL, icon: FaGithub },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: FaLinkedin },
  { label: 'X', href: X_URL, icon: FaXTwitter },
  { label: 'Email', href: EMAIL_URL, icon: Mail },
];

export default function CuteHero({
  github,
  leetcode,
  today,
}: {
  github: Promise<ActivitySource>;
  leetcode: Promise<ActivitySource>;
  today: string;
}) {
  return (
    <section id="home" className="ct-hero ct-section">
      <div className="ct-hero-top">
        <div className="ct-portrait-shell">
          <div className="ct-portrait">
            <PreviewImage
              src="/images/hero-portrait.jpg"
              alt="Janvi’s illustrated avatar wearing sunglasses and sipping bubble tea"
              width={180}
              height={180}
              priority
              className="ct-portrait-img"
            />
          </div>
          <PortraitMarks />
          <span className="ct-portrait-glow" aria-hidden="true" />
        </div>

        <div className="ct-hero-identity">
          <p className="ct-location">
            <MapPin size={13} aria-hidden="true" />
            Kanpur, India
            <span className="ct-location-sep" aria-hidden="true">
              ·
            </span>
            <LocalTime />
          </p>
          <div className="ct-name-wrap">
            <h1 className="ct-name">
              <span>Janvi</span> <span>Chaturvedi</span>
            </h1>
            <Butterfly />
          </div>
          <HeroRole />
        </div>
      </div>

      <div className="ct-bio">
        <p>
          Hey, I&apos;m Janvi. <strong><span className="ct-ink-underline">Curious by nature</span>, developer by choice.</strong> I enjoy exploring
          ideas, solving problems and turning them into useful software.
        </p>
        <p>
          Mostly working with <strong>Django, React and PostgreSQL</strong>, I&apos;m always learning,
          experimenting and looking for what&apos;s next.
        </p>
      </div>

      <div className="ct-hero-actions">
        <Link
          className="ct-btn ct-btn--primary"
          href="/components"
          data-cursor="link"
        >
          components
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <a
          className="ct-btn ct-btn--soft"
          href={RESUME_URL}
          data-puff-control="resume"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FileText size={15} aria-hidden="true" />
          resume
        </a>

        <span className="ct-action-divider" aria-hidden="true" />

        <nav className="ct-socials" aria-label="Social links">
          {SOCIALS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                className="ct-social"
                href={item.href}
                target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                aria-label={item.label}
                title={item.label}
              >
                <Icon size={16} aria-hidden="true" />
                <span className="ct-social-mark" aria-hidden="true">
                  <InkMark
                    variant="glint"
                    size={14}
                    rotate={-8}
                  />
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      <Suspense fallback={<HeroActivityFallback />}>
        <HeroActivityServer github={github} leetcode={leetcode} today={today} />
      </Suspense>
    </section>
  );
}
