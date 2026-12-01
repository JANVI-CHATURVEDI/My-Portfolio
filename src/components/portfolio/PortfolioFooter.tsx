import { socials } from '../../data/content';
import PortfolioFooterShell from './PortfolioFooterShell';

const DEFAULT_GITHUB_USERNAME = 'JANVI-CHATURVEDI';
const DEFAULT_LEETCODE_USERNAME = 'JANVI1010';

function profileUsername(value: string | undefined, fallback: string): string {
  const configured = value?.trim();
  return configured && !/^your[-_]/i.test(configured) ? configured : fallback;
}

const socialUrl = (label: string, fallback: string) =>
  socials.find((social) => social.label === label)?.url ?? fallback;

export default function PortfolioFooter() {
  return (
    <PortfolioFooterShell
      githubUrl={`https://github.com/${profileUsername(process.env.GITHUB_USERNAME, DEFAULT_GITHUB_USERNAME)}`}
      leetcodeUrl={`https://leetcode.com/u/${profileUsername(process.env.LEETCODE_USERNAME, DEFAULT_LEETCODE_USERNAME)}`}
      linkedinUrl={socialUrl('LinkedIn', 'https://linkedin.com')}
      xUrl={socialUrl('X / Twitter', 'https://x.com')}
      resumeUrl={socialUrl('Resume', '#')}
    />
  );
}
