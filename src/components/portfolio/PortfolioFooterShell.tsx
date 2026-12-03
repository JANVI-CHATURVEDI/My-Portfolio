'use client';

import { usePathname } from 'next/navigation';
import FooterSection from './activity-footer/FooterSection';

interface PortfolioFooterShellProps {
  githubUrl: string;
  leetcodeUrl: string;
  linkedinUrl: string;
  xUrl: string;
  resumeUrl: string;
}

export default function PortfolioFooterShell(props: PortfolioFooterShellProps) {
  const pathname = usePathname();
  if (pathname === '/puff') return null;

  return (
    <div className="v2-af v2-af-section">
      <div className="v2-container">
        <FooterSection
          githubUrl={props.githubUrl}
          leetcodeUrl={props.leetcodeUrl}
          linkedinUrl={props.linkedinUrl}
          xUrl={props.xUrl}
          resumeUrl={props.resumeUrl}
        />
      </div>
    </div>
  );
}
