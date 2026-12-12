'use client';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { FileText, MapPin } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {
  GITHUB_URL,
  LEETCODE_URL,
  LINKEDIN_URL,
  RESUME_URL,
  X_URL,
} from '../../lib/socials';
import VisitorCount from '../portfolio/activity-footer/VisitorCount';
import { RuleFlowers } from './Flower';
import LocalTime from './LocalTime';

const SOCIALS = [
  { label: 'GitHub', href: GITHUB_URL, icon: FaGithub },
  { label: 'LeetCode', href: LEETCODE_URL, icon: SiLeetcode },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: FaLinkedin },
  { label: 'X', href: X_URL, icon: FaXTwitter },
  { label: 'Resume', href: RESUME_URL, icon: FileText },
];

export default function CuteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="ct-footer">
      <RuleFlowers position="top" />

      <div className="ct-footer-main">
        <div className="ct-footer-note">
          <p className="ct-footer-thanks">thanks for stopping by.</p>
          <div className="ct-footer-signature">
            <Image
              src="/images/signature.png"
              alt="Janvi"
              width={390}
              height={267}
              className="ct-footer-signature-img"
            />
          </div>
          <Link href="/#quick-note" className="ct-footer-note-link">
            send her a quick msg in seconds
          </Link>
        </div>

        <nav className="ct-footer-socials" aria-label="Social links">
          {SOCIALS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                className="ct-social-btn"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                title={item.label}
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            );
          })}
        </nav>
      </div>

      <div className="ct-footer-meta">
        <span className="ct-footer-place">
          <MapPin size={13} aria-hidden="true" />
          Kanpur, India
          <VisitorCount />
        </span>
        <span className="ct-footer-clock">
          <LocalTime withSeconds />
        </span>
      </div>

      <div className="ct-footer-bottom">
        <p className="ct-footer-copy">© {year} Janvi · all rights reserved</p>
        <span className="ct-footer-status">
          <span className="ct-status-dot" aria-hidden="true" />
          available for work
        </span>
      </div>

      <div className="ct-footer-video" aria-hidden="true">
        <video
          src="/videos/portfolio-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="ct-video"
        />
      </div>
    </footer>
  );
}
