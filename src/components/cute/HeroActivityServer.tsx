import type { ActivitySource } from '../../lib/activity';
import HeroActivity from './HeroActivity';

export default async function HeroActivityServer({
  github,
  leetcode,
  today,
}: {
  github: Promise<ActivitySource>;
  leetcode: Promise<ActivitySource>;
  today: string;
}) {
  const [githubData, leetcodeData] = await Promise.all([github, leetcode]);
  return <HeroActivity github={githubData} leetcode={leetcodeData} today={today} />;
}
