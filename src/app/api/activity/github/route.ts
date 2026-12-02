import { NextResponse } from 'next/server';
import { githubUsername } from '../../../../lib/profile';

export const revalidate = 3600;

const GH_HEADERS = { 'User-Agent': 'janvi-portfolio', Accept: 'application/vnd.github+json' };

interface GhEvent {
  type: string;
  created_at: string;
}

interface GhUser {
  login?: string;
  public_repos?: number;
  followers?: number;
  created_at?: string;
}

function parseGithubContributionsHtml(html: string): { counts: Record<string, number>; total: number } | null {
  const countsById = new Map<string, number>();
  const tipRegex = /<tool-tip[^>]*for="([^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let tipMatch: RegExpExecArray | null;
  while ((tipMatch = tipRegex.exec(html)) !== null) {
    const [, id, text] = tipMatch;
    const numMatch = text.trim().match(/^(\d+)\s+contribution/i);
    countsById.set(id, numMatch ? Number(numMatch[1]) : 0);
  }

  const counts: Record<string, number> = {};
  let total = 0;
  let foundCells = 0;

  const tdRegex = /<td\b[^>]*data-date="\d{4}-\d{2}-\d{2}"[^>]*>/g;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    if (!dateMatch) continue;
    foundCells++;
    const date = dateMatch[1];
    const idMatch = tag.match(/\bid="([^"]+)"/);
    const levelMatch = tag.match(/data-level="(\d+)"/);

    let count = 0;
    if (idMatch && countsById.has(idMatch[1])) {
      count = countsById.get(idMatch[1]) ?? 0;
    } else if (levelMatch) {
      const lvl = Number(levelMatch[1]);
      count = lvl > 0 ? lvl : 0;
    }
    counts[date] = count;
    total += count;
  }

  return foundCells > 0 ? { counts, total } : null;
}

export async function GET() {
  const login = githubUsername();
  try {
    const [userRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${login}`, {
        headers: GH_HEADERS,
        next: { revalidate: 3600 },
      }),
      fetch(`https://github.com/users/${login}/contributions`, {
        headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'text/html' },
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok) throw new Error(`github user ${userRes.status}`);
    const profile = (await userRes.json()) as GhUser;

    let counts: Record<string, number> = {};
    let total = 0;

    if (contribRes.ok) {
      const html = await contribRes.text();
      const parsed = parseGithubContributionsHtml(html);
      if (parsed) {
        counts = parsed.counts;
        total = parsed.total;
      }
    }

    if (Object.keys(counts).length === 0) {
      const eventsRes = await fetch(
        `https://api.github.com/users/${login}/events/public?per_page=100`,
        { headers: GH_HEADERS, next: { revalidate: 3600 } }
      );
      if (eventsRes.ok) {
        const events: GhEvent[] = await eventsRes.json();
        if (Array.isArray(events)) {
          for (const event of events) {
            const day = String(event.created_at ?? '').slice(0, 10);
            if (!day) continue;
            counts[day] = (counts[day] ?? 0) + 1;
            total += 1;
          }
        }
      }
    }

    const dates = Object.keys(counts).sort();
    const oldest = dates[0] ?? null;

    return NextResponse.json(
      {
        login: profile.login ?? login,
        publicRepos: typeof profile.public_repos === 'number' ? profile.public_repos : null,
        followers: typeof profile.followers === 'number' ? profile.followers : null,
        since: typeof profile.created_at === 'string' ? profile.created_at : null,
        total,
        oldest,
        counts,
      },
      { headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' } }
    );
  } catch {
    return NextResponse.json({ error: true }, { status: 502 });
  }
}
