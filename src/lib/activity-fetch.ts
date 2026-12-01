/**
 * Server-side data fetching for the portfolio activity and footer section.
 * Real data only. On any failure returns an `available: false` source so the
 * UI can show a quiet fallback grid instead of crashing.
 *
 * Configure:
 *   GITHUB_USERNAME   - GitHub login (public contributions API; no token needed)
 *   LEETCODE_USERNAME - LeetCode username (GraphQL userCalendar.submissionCalendar)
 *
 * Optional official GitHub data: set GITHUB_TOKEN (read-only) to use the GitHub
 * GraphQL API instead of the public contributions API.
 */
import {
  type ActivityDay,
  type ActivitySource,
  emptySource,
  levelOf,
  utcDayKey,
} from './activity';

const REVALIDATE = 3600;
const CONTRIB_NOUN = 'contributions';
const SUBMIT_NOUN = 'submissions';
const DEFAULT_GITHUB_USERNAME = 'JANVI-CHATURVEDI';
const DEFAULT_LEETCODE_USERNAME = 'JANVI1010';

function profileUsername(value: string | undefined, fallback: string): string {
  const configured = value?.trim();
  // Treat the sample values in .env.example as unset, too.
  if (!configured || /^your[-_]/i.test(configured)) return fallback;
  return configured;
}

interface RawDay {
  date: string;
  count: number;
}

function normalize(raw: RawDay[], noun: string): ActivitySource {
  const days: ActivityDay[] = [];
  const cutoff = new Date();
  cutoff.setUTCDate(cutoff.getUTCDate() - 371);
  const cutoffKey = utcDayKey(cutoff);

  let total = 0;
  for (const d of raw) {
    if (!d || typeof d.date !== 'string') continue;
    const count = Number.isFinite(d.count) ? Math.max(0, Math.trunc(d.count)) : 0;
    if (d.date < cutoffKey) continue; // keep roughly the last year
    total += count;
    days.push({ date: d.date, count, level: levelOf(count) });
  }
  days.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  return { available: true, days, total, noun };
}

/* -------------------------------------------------------------------------- */
/* GitHub                                                                     */
/* -------------------------------------------------------------------------- */

interface JogruberResponse {
  total?: Record<string, number>;
  contributions?: { date: string; count: number; level?: number }[];
}

async function fetchGithubViaPublicApi(user: string): Promise<RawDay[] | null> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`,
    { next: { revalidate: REVALIDATE } }
  );
  if (!res.ok) return null;
  const json = (await res.json()) as JogruberResponse;
  if (!json || !Array.isArray(json.contributions)) return null;
  return json.contributions.map((c) => ({
    date: String(c.date),
    count: Number(c.count) || 0,
  }));
}

/** Official GitHub GraphQL API with a read-only GITHUB_TOKEN. */
async function fetchGithubViaGraphql(user: string, token: string): Promise<RawDay[] | null> {
  const query = `query($login:String!){
    user(login:$login){
      contributionsCollection{
        contributionCalendar{
          weeks{ contributionDays{ date contributionCount } }
        }
      }
    }
  }`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      'User-Agent': 'janvi-portfolio',
    },
    body: JSON.stringify({ query, variables: { login: user } }),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  const json = await res.json();
  const weeks = json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  if (!Array.isArray(weeks)) return null;
  const days: RawDay[] = [];
  for (const w of weeks) {
    for (const d of w?.contributionDays ?? []) {
      days.push({ date: String(d.date), count: Number(d.contributionCount) || 0 });
    }
  }
  return days;
}

export async function fetchGithubActivity(): Promise<ActivitySource> {
  const user = profileUsername(process.env.GITHUB_USERNAME, DEFAULT_GITHUB_USERNAME);
  try {
    const token = process.env.GITHUB_TOKEN?.trim();
    let raw: RawDay[] | null = null;
    if (token) raw = await fetchGithubViaGraphql(user, token);
    if (!raw) raw = await fetchGithubViaPublicApi(user);
    if (!raw) return emptySource(CONTRIB_NOUN);
    return normalize(raw, CONTRIB_NOUN);
  } catch {
    return emptySource(CONTRIB_NOUN);
  }
}

/* -------------------------------------------------------------------------- */
/* LeetCode                                                                   */
/* -------------------------------------------------------------------------- */

const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';
const LEETCODE_QUERY = `query userCalendar($username: String!) {
  matchedUser(username: $username) { userCalendar { submissionCalendar } }
}`;

export async function fetchLeetcodeActivity(): Promise<ActivitySource> {
  const user = profileUsername(process.env.LEETCODE_USERNAME, DEFAULT_LEETCODE_USERNAME);
  try {
    const res = await fetch(LEETCODE_GRAPHQL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        Accept: 'application/json',
      },
      body: JSON.stringify({ query: LEETCODE_QUERY, variables: { username: user } }),
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return emptySource(SUBMIT_NOUN);
    const json = await res.json();
    const rawCalendar = json?.data?.matchedUser?.userCalendar?.submissionCalendar;
    if (typeof rawCalendar !== 'string') return emptySource(SUBMIT_NOUN);

    let parsed: Record<string, number>;
    try {
      parsed = JSON.parse(rawCalendar) as Record<string, number>;
    } catch {
      return emptySource(SUBMIT_NOUN);
    }

    const raw: RawDay[] = [];
    for (const [ts, n] of Object.entries(parsed)) {
      const ms = Number(ts) * 1000;
      if (!Number.isFinite(ms)) continue;
      const date = new Date(ms).toISOString().slice(0, 10);
      raw.push({ date, count: Number(n) || 0 });
    }
    // Merge any duplicate UTC days defensively.
    const merged = new Map<string, number>();
    for (const d of raw) merged.set(d.date, (merged.get(d.date) ?? 0) + d.count);
    return normalize(
      Array.from(merged, ([date, count]) => ({ date, count })),
      SUBMIT_NOUN
    );
  } catch {
    return emptySource(SUBMIT_NOUN);
  }
}
