import { fetchGithubActivity, fetchLeetcodeActivity } from '../../lib/activity-fetch';
import ActivitySection from './activity-footer/ActivitySection';

export default async function HomeActivitySection() {
  const [github, leetcode] = await Promise.all([
    fetchGithubActivity(),
    fetchLeetcodeActivity(),
  ]);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section className="v2-af v2-af-section v2-af-home-activity" aria-label="Coding activity">
      <div className="v2-container">
        <ActivitySection github={github} leetcode={leetcode} today={today} />
        <hr className="v2-af-divider" role="separator" />
      </div>
    </section>
  );
}
