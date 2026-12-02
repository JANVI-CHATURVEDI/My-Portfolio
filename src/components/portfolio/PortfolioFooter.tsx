import { socials } from '../../data/content';
import { githubUsername, leetcodeUsername } from '../../lib/profile';
import PortfolioFooterShell from './PortfolioFooterShell';

const socialUrl = (label: string, fallback: string) =>
  socials.find((social) => social.label === label)?.url ?? fallback;

export default function PortfolioFooter() {
  return (
    <PortfolioFooterShell
      githubUrl={`https://github.com/${githubUsername()}`}
      leetcodeUrl={`https://leetcode.com/u/${leetcodeUsername()}`}
      linkedinUrl={socialUrl('LinkedIn', 'https://linkedin.com')}
      xUrl={socialUrl('X / Twitter', 'https://x.com')}
      resumeUrl={socialUrl('Resume', '#')}
    />
  );
}
