'use client';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { FileText } from 'lucide-react';
import SignatureFade from './SignatureFade';
import LiveClock from './LiveClock';
import VisitorCount from './VisitorCount';
import ScrollToTop from './ScrollToTop';

interface FooterSectionProps {
  githubUrl: string;
  leetcodeUrl: string;
  linkedinUrl: string;
  xUrl: string;
  resumeUrl: string;
}

/**
 * FOOTER block: thanks line, signature + socials row, meta row
 * (location + live IST clock), copyright + availability row. Left-aligned in
 * the 740px column. 80px bottom padding so the floating nav never overlaps.
 */
export default function FooterSection({ githubUrl, leetcodeUrl, linkedinUrl, xUrl, resumeUrl }: FooterSectionProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="v2-af-footer" id="site-footer">
      <p className="v2-af-thanks">thanks for stopping by.</p>

      <div className="v2-af-sig-row">
        <SignatureFade />

        <nav className="v2-af-socials" aria-label="Social links">
          <a
            className="v2-af-icon-btn"
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={18} aria-hidden="true" />
          </a>
          <a
            className="v2-af-icon-btn"
            href={leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
          >
            <SiLeetcode size={18} aria-hidden="true" />
          </a>
          <a
            className="v2-af-icon-btn"
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} aria-hidden="true" />
          </a>
          <a
            className="v2-af-icon-btn"
            href={xUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
          >
            <FaXTwitter size={17} aria-hidden="true" />
          </a>
          <a
            className="v2-af-icon-btn"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
          >
            <FileText size={17} aria-hidden="true" />
          </a>
        </nav>
      </div>

      <div className="v2-af-meta">
        <p className="v2-af-location">
          Kanpur, India
          <VisitorCount />
        </p>
        <LiveClock />
      </div>

      <div className="v2-af-bottom">
        <p className="v2-af-copyright">
          © {year} Janvi · all rights reserved
        </p>
        <p className="v2-af-status">
          <span className="v2-af-dot" aria-hidden="true" />
          available for work
        </p>
      </div>

      <ScrollToTop />
    </footer>
  );
}
