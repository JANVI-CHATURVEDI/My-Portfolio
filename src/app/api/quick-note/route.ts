import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { CONTACT_EMAIL } from '../../../lib/socials';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_REQUEST_BYTES = 2 * 1024 * 1024;
const MAX_CARD_BYTES = 1_500_000;
const RATE_LIMIT = 4;
const RATE_WINDOW_SECONDS = 60 * 60;
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

interface KvConfig {
  url: string;
  token: string;
}

function responseError(status: number, error: string) {
  return NextResponse.json(
    { error },
    { status, headers: { 'Cache-Control': 'no-store' } }
  );
}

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

function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const host =
    request.headers.get('x-forwarded-host')?.split(',')[0].trim() ||
    request.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

function textField(form: FormData, name: string, maxLength: number): string | null {
  const value = form.get(name);
  if (value === null) return '';
  if (typeof value !== 'string') return null;
  const normalized = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return normalized.length <= maxLength ? normalized : null;
}

async function checkRateLimit(config: KvConfig, key: string): Promise<number> {
  const response = await fetch(`${config.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify([
      ['INCR', key],
      ['EXPIRE', key, RATE_WINDOW_SECONDS],
    ]),
    cache: 'no-store',
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error('Rate-limit service returned an error.');

  const result: unknown = await response.json();
  if (!Array.isArray(result) || result.length < 2) {
    throw new Error('Rate-limit service returned an invalid response.');
  }
  const increment = result[0] as { error?: unknown; result?: unknown };
  const expiration = result[1] as { error?: unknown; result?: unknown };
  if (
    increment?.error ||
    expiration?.error ||
    Number(expiration?.result) !== 1
  ) {
    throw new Error('Rate-limit service could not apply the request window.');
  }
  const count = Number(increment?.result);
  if (!Number.isSafeInteger(count) || count < 1) {
    throw new Error('Rate-limit service returned an invalid count.');
  }
  return count;
}

async function readLimitedBody(request: Request, maxBytes: number): Promise<Uint8Array | null> {
  const reader = request.body?.getReader();
  if (!reader) return new Uint8Array();

  const chunks: Uint8Array[] = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return body;
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return responseError(403, 'This request could not be verified.');

  const contentLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) {
    return responseError(413, 'The postcard is too large to send.');
  }

  let requestBody: Uint8Array | null;
  try {
    requestBody = await readLimitedBody(request, MAX_REQUEST_BYTES);
  } catch {
    return responseError(400, 'Please send a postcard image.');
  }
  if (!requestBody) return responseError(413, 'The postcard is too large to send.');

  let form: FormData;
  try {
    const boundedBody = new ArrayBuffer(requestBody.byteLength);
    new Uint8Array(boundedBody).set(requestBody);
    const boundedRequest = new Request(request.url, {
      method: 'POST',
      headers: request.headers,
      body: boundedBody,
    });
    form = await boundedRequest.formData();
  } catch {
    return responseError(400, 'Please send a postcard image.');
  }

  const card = form.get('card');
  if (typeof card === 'string' || !card || typeof card.arrayBuffer !== 'function') {
    return responseError(400, 'Please send a postcard image.');
  }
  if (card.type !== 'image/png' || card.size > MAX_CARD_BYTES) {
    return responseError(400, 'The postcard must be a PNG smaller than 1.5 MB.');
  }

  const cardBytes = Buffer.from(await card.arrayBuffer());
  if (
    cardBytes.length < 24 ||
    !cardBytes.subarray(0, 8).equals(PNG_SIGNATURE) ||
    cardBytes.toString('ascii', 12, 16) !== 'IHDR'
  ) {
    return responseError(400, 'The postcard is not a valid PNG image.');
  }
  const width = cardBytes.readUInt32BE(16);
  const height = cardBytes.readUInt32BE(20);
  if (width !== 900 || height !== 600) {
    return responseError(400, 'The postcard image has unexpected dimensions.');
  }

  const senderValue = textField(form, 'from', 40);
  const message = textField(form, 'message', 280);
  const honeypot = textField(form, 'website', 200);
  if (senderValue === null || message === null || honeypot === null) {
    return responseError(400, 'Please check the postcard details and try again.');
  }
  if (honeypot) return responseError(400, 'This request could not be verified.');
  const sender = senderValue.replace(/[\r\n]/g, ' ');

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  if (!resendKey || !fromEmail) {
    return responseError(503, 'Email delivery is not configured yet. Please try again later.');
  }

  const config = kvConfig();
  if (!config) {
    return responseError(503, 'Postcard protection is not configured yet. Please try again later.');
  }

  const clientIp =
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',').pop()?.trim();
  if (!clientIp) {
    return responseError(503, 'This request could not be protected. Please try again later.');
  }

  const rateKey = `quick-note:${createHash('sha256').update(clientIp).digest('hex')}`;
  let requestCount: number;
  try {
    requestCount = await checkRateLimit(config, rateKey);
  } catch {
    return responseError(503, 'Postcard protection is temporarily unavailable. Please try again later.');
  }
  if (requestCount > RATE_LIMIT) {
    return responseError(429, 'You have sent a few notes already. Please try again in an hour.');
  }

  try {
    const delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [CONTACT_EMAIL],
        subject: 'A quick note from your portfolio',
        text: `Someone sent you a postcard from your portfolio.\nFrom: ${sender || 'Not provided'}\n\n${message || 'Their postcard is attached.'}`,
        attachments: [
          {
            filename: 'quick-note.png',
            content: cardBytes.toString('base64'),
          },
        ],
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });

    if (!delivery.ok) {
      console.error(`Quick-note delivery failed with status ${delivery.status}.`);
      return responseError(502, 'Your note could not be delivered. Please try again later.');
    }

    return NextResponse.json({ sent: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return responseError(502, 'Your note could not be delivered. Please try again later.');
  }
}
