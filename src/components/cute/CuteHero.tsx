import Image from 'next/image';
import { ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { Mail } from 'lucide-react';
import { EMAIL_URL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, X_URL } from '../../lib/socials';
import type { ActivitySource } from '../../lib/activity';
import { Suspense } from 'react';
import { Flower, PortraitScatterFlowers, RuleFlowers } from './Flower';
import LocalTime from './LocalTime';
import HeroActivityServer from './HeroActivityServer';
import { HeroActivityFallback } from './HeroActivity';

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
      <RuleFlowers position="top" />

      <div className="ct-hero-top">
        <div className="ct-portrait-shell">
          <div className="ct-portrait">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Portrait of Janvi Chaturvedi"
              width={180}
              height={180}
              priority
              className="ct-portrait-img"
            />
          </div>
          <PortraitScatterFlowers />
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
          <h1 className="ct-name">Janvi Chaturvedi</h1>
          <p className="ct-role">Full-Stack Developer</p>
        </div>
      </div>

      <div className="ct-bio">
        <p>
          Hey, I&apos;m Janvi — a full-stack developer who likes turning messy problems into
          thoughtful software, with sturdy systems underneath and a little personality on the
          surface.
        </p>
        <p>
          With sturdy systems underneath and a little personality on the surface. Django, React
          and PostgreSQL are home base, but I&apos;m flexible with whatever a project needs.
          Always open to new roles, open-source collaborations and interesting work.
        </p>
      </div>

      <div className="ct-hero-actions">
        <a
          className="ct-btn ct-btn--primary"
          href={EMAIL_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="link"
        >
          get in touch
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <a
          className="ct-btn ct-btn--soft"
          href={RESUME_URL}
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
                <span className="ct-social-flower" aria-hidden="true">
                  <Flower
                    variant="sakura"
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
