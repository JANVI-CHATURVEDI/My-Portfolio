import type { ActivitySource } from '../../lib/activity';
import CuteHero from './CuteHero';
import CuteExperience from './CuteExperience';
import CuteCertifications from './CuteCertifications';
import CuteProjectsSection from './CuteProjectsSection';
import CuteNotesSection from './CuteNotesSection';

export default function CuteHomePage({
  github,
  leetcode,
  today,
}: {
  github: Promise<ActivitySource>;
  leetcode: Promise<ActivitySource>;
  today: string;
}) {
  return (
    <main className="ct-main" tabIndex={-1} data-daisy-focus-target>
      <CuteHero github={github} leetcode={leetcode} today={today} />
      <CuteExperience />
      <CuteCertifications />
      <CuteProjectsSection />

      <CuteNotesSection />
    </main>
  );
}
