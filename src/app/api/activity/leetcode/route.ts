import { NextResponse } from 'next/server';

export const revalidate = 3600;

const USER = 'JANVI1010';
const LEETCODE_GRAPHQL = 'https://leetcode.com/graphql';

const query = `query userPublicProfile($username: String!) {
  matchedUser(username: $username) {
    username
    submitStatsGlobal {
      acSubmissionNum { difficulty count submissions }
    }
    profile { ranking reputation }
    userCalendar { submissionCalendar }
  }
}`;

export async function GET() {
    try {
        const res = await fetch(LEETCODE_GRAPHQL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'User-Agent': 'Mozilla/5.0', Accept: 'application/json' },
            body: JSON.stringify({ query, variables: { username: USER } }),
            next: { revalidate: 3600 },
        });
        if (!res.ok) throw new Error(`leetcode ${res.status}`);
        const json = await res.json();
        const user = json?.data?.matchedUser;
        if (!user) throw new Error('leetcode no user');

        const stats: { difficulty: string; count: number; submissions: number }[] = user.submitStatsGlobal?.acSubmissionNum ?? [];
        const byDifficulty = Object.fromEntries(stats.map((s) => [s.difficulty, { count: s.count, submissions: s.submissions }]));

        const counts: Record<string, number> = {};
        const rawCalendar = user.userCalendar?.submissionCalendar;
        if (typeof rawCalendar === 'string') {
            try {
                const parsed = JSON.parse(rawCalendar) as Record<string, number>;
                for (const [ts, n] of Object.entries(parsed)) {
                    const day = new Date(Number(ts) * 1000).toISOString().slice(0, 10);
                    counts[day] = (counts[day] ?? 0) + (Number(n) || 0);
                }
            } catch {}
        }

        return NextResponse.json({
            username: user.username ?? USER,
            solvedAll: byDifficulty.All?.count ?? null,
            solvedEasy: byDifficulty.Easy?.count ?? null,
            solvedMedium: byDifficulty.Medium?.count ?? null,
            solvedHard: byDifficulty.Hard?.count ?? null,
            submissionsAll: byDifficulty.All?.submissions ?? null,
            ranking: typeof user.profile?.ranking === 'number' ? user.profile.ranking : null,
            counts,
        }, { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' } });
    } catch {
        return NextResponse.json({ error: true }, { status: 502 });
    }
}
