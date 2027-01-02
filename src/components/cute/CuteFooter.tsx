'use client';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { FileText, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useId } from 'react';
import { motion } from 'framer-motion';
import {
  GITHUB_URL,
  LEETCODE_URL,
  LINKEDIN_URL,
  RESUME_URL,
  X_URL,
} from '../../lib/socials';
import { playEntrance } from '../../lib/sound';
import VisitorCount from '../features/activity-footer/VisitorCount';
import CoastScene from './CoastScene';
import { RuleMarks } from './InkMark';
import LocalTime from './LocalTime';

const SOCIALS = [
  { label: 'GitHub', href: GITHUB_URL, icon: FaGithub },
  { label: 'LeetCode', href: LEETCODE_URL, icon: SiLeetcode },
  { label: 'LinkedIn', href: LINKEDIN_URL, icon: FaLinkedin },
  { label: 'X', href: X_URL, icon: FaXTwitter },
  { label: 'Resume', href: RESUME_URL, icon: FileText },
];

function Signature() {
  const maskId = useId();
  return (
    <motion.svg
      viewBox="0 0 390 267"
      aria-label="Janvi"
      role="img"
      className="ct-footer-signature-img"
      viewport={{ once: true, margin: '0px 0px 12px' }}
      onViewportEnter={(entry) => {
        entry?.target.setAttribute('data-signed', '');
        playEntrance('ink');
      }}
    >
      <mask id={maskId} stroke="white" strokeWidth="29" strokeLinecap="round" fill="none">
        <path pathLength="1" d="M106 98 C98 126 45 157 50 122 S135 6 155 22 S131 112 89 174 S16 262 23 226 S86 149 115 144 Q151 134 134 159" />
        <path pathLength="1" d="M188 132 C212 99 139 145 151 157 Q162 163 184 140 C152 183 223 138 236 126 L216 161 Q285 101 251 144 C229 177 279 150 292 136 M279 126 Q301 109 287 160 Q340 100 350 110" />
        <path pathLength="1" d="M346 123 C299 182 360 151 369 141 M357 106 L365 99" />
        <rect width="390" height="267" fill="white" />
      </mask>
      <image href="/images/signature.png" width="390" height="267" mask={`url(#${maskId})`} />
    </motion.svg>
  );
}

export default function CuteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="ct-footer">
      <RuleMarks position="top" />

      <div className="ct-footer-main">
        <div className="ct-footer-note">
          <p className="ct-footer-thanks">thanks for stopping by.</p>
          <div className="ct-footer-signature">
            <Signature />
          </div>
          <Link href="/classic#quick-note" className="ct-footer-note-link">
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

      <div className="ct-footer-scene" aria-hidden="true">
        <CoastScene />
      </div>
    </footer>
  );
}
