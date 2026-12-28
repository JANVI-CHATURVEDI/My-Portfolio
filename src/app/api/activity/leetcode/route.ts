import { NextResponse } from 'next/server';
import { leetcodeUsername } from '../../../../lib/profile';

export const revalidate = 3600;

const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';

const QUERY = `query userPublicProfile($username: String!) {
  matchedUser(username: $username) {
    username
    submitStatsGlobal {
      acSubmissionNum { difficulty count submissions }
    }
    profile { ranking reputation }
    userCalendar { submissionCalendar }
  }
}`;

interface LeetcodeStats {
  difficulty: string;
  count: number;
  submissions: number;
}

interface LeetcodeResponse {
  data?: {
    matchedUser?: {
      username?: string;
      submitStatsGlobal?: { acSubmissionNum?: LeetcodeStats[] };
      profile?: { ranking?: number; reputation?: number };
      userCalendar?: { submissionCalendar?: string };
    };
  };
}

export async function GET() {
  const username = leetcodeUsername();
  try {
    const res = await fetch(LEETCODE_GRAPHQL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0',
        Accept: 'application/json',
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`leetcode ${res.status}`);

    const json = (await res.json()) as LeetcodeResponse;
    const user = json.data?.matchedUser;
    if (!user) throw new Error('leetcode no user');

    const stats = user.submitStatsGlobal?.acSubmissionNum ?? [];
    const byDifficulty = Object.fromEntries(
      stats.map((s) => [s.difficulty, { count: s.count, submissions: s.submissions }])
    );

    const counts: Record<string, number> = {};
    const rawCalendar = user.userCalendar?.submissionCalendar;
    if (typeof rawCalendar === 'string') {
      try {
        const parsed = JSON.parse(rawCalendar) as Record<string, number>;
        for (const [ts, n] of Object.entries(parsed)) {
          const day = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
          counts[day] = (counts[day] ?? 0) + (Number(n) || 0);
        }
      } catch {
        for (const day of Object.keys(counts)) delete counts[day];
      }
    }

    return NextResponse.json(
      {
        username: user.username ?? username,
        solvedAll: byDifficulty.All?.count ?? null,
        solvedEasy: byDifficulty.Easy?.count ?? null,
        solvedMedium: byDifficulty.Medium?.count ?? null,
        solvedHard: byDifficulty.Hard?.count ?? null,
        submissionsAll: byDifficulty.All?.submissions ?? null,
        ranking: typeof user.profile?.ranking === 'number' ? user.profile.ranking : null,
        counts,
      },
      { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' } }
    );
  } catch {
    return NextResponse.json({ error: true }, { status: 502 });
  }
}
