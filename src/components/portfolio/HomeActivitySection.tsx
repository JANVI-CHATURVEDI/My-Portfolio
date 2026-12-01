import { fetchGithubActivity, fetchLeetcodeActivity } from '../../lib/activity-fetch';
import ActivitySection from './activity-footer/ActivitySection';

export default async function HomeActivitySection() {
  const [github, leetcode] = await Promise.all([
    fetchGithubActivity(),
    fetchLeetcodeActivity(),
  ]);

  return (
    <section className="v2-af v2-af-section" aria-label="Coding activity">
      <div className="v2-container">
        <ActivitySection github={github} leetcode={leetcode} />
        <hr className="v2-af-divider" role="separator" />
      </div>
    </section>
  );
}
