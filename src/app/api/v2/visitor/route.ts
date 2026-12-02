import { NextResponse } from 'next/server';

export const revalidate = 0;
export const dynamic = 'force-dynamic';

const VISITOR_KEY = 'janvi:visitor-count';

interface KvConfig {
  url: string;
  token: string;
}

/**
 * Vercel KV / Upstash Redis REST config (no SDK dependency).
 * Vercel KV exposes KV_REST_API_URL + KV_REST_API_TOKEN;
 * Upstash exposes UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN.
 */
function kvConfig(): KvConfig | null {
  const url =
    process.env.KV_REST_API_URL?.trim() ||
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    process.env.VERCEL_KV_REST_API_URL?.trim();
  const token =
    process.env.KV_REST_API_TOKEN?.trim() ||
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    process.env.VERCEL_KV_REST_API_TOKEN?.trim();
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ''), token };
}

/** INCR once; returns the new count. */
async function incr(cfg: KvConfig, key: string): Promise<number | null> {
  try {
    const res = await fetch(`${cfg.url}/incr/${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${cfg.token}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as { result?: unknown } | number | null;
    const result =
      payload && typeof payload === 'object' && 'result' in payload
        ? payload.result
        : payload;
    const n = Number(result);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

export async function POST() {
  const cfg = kvConfig();
  if (!cfg) return NextResponse.json({ configured: false, count: null });

  const count = await incr(cfg, VISITOR_KEY);
  if (count == null) return NextResponse.json({ configured: true, count: null });

  return NextResponse.json(
    { configured: true, count },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
