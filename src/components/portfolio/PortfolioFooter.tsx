import { githubUsername, leetcodeUsername } from '../../lib/profile';
import { LINKEDIN_URL, RESUME_URL, X_URL } from '../../lib/socials';
import PortfolioFooterShell from './PortfolioFooterShell';

export default function PortfolioFooter() {
  return (
    <PortfolioFooterShell
      githubUrl={`https://github.com/${githubUsername()}`}
      leetcodeUrl={`https://leetcode.com/u/${leetcodeUsername()}`}
      linkedinUrl={LINKEDIN_URL}
      xUrl={X_URL}
      resumeUrl={RESUME_URL}
    />
  );
}
