import CuteHomePage from '../../components/cute/CuteHomePage';
import { fetchGithubActivity, fetchLeetcodeActivity } from '../../lib/activity-fetch';

export default async function ClassicPage() {
  const github = fetchGithubActivity();
  const leetcode = fetchLeetcodeActivity();
  const today = new Date().toISOString().slice(0, 10);

  return <CuteHomePage github={github} leetcode={leetcode} today={today} />;
}
