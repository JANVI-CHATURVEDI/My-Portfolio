import { createHash, randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { CONTACT_EMAIL } from '../../../lib/socials';
import { getNotesDatabaseConfig, normalizeNoteText, notesDatabaseAuthHeaders, notesDatabaseRequest, sameOrigin } from '../../../lib/notes-database';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_REQUEST_BYTES = 2 * 1024 * 1024;
const MAX_CARD_BYTES = 1_500_000;
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function responseError(status: number, error: string) {
  return NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });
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
    if (total > maxBytes) { await reader.cancel(); return null; }
    chunks.push(value);
  }
  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  return body;
}

async function rateLimit(ipHash: string) {
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const query = new URLSearchParams({ select: 'id', ip_hash: `eq.${ipHash}`, created_at: `gte.${since}` });
  const response = await notesDatabaseRequest(`/rest/v1/note_submissions?${query}`, {
    headers: { Prefer: 'count=exact', Range: '0-0' },
  });
  if (!response.ok) throw new Error('Could not check note submission rate.');
  const count = Number(response.headers.get('content-range')?.split('/')[1]);
  if (!Number.isSafeInteger(count)) throw new Error('Could not read note submission rate.');
  return count;
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return responseError(403, 'This request could not be verified.');
  if (!getNotesDatabaseConfig()) return responseError(503, 'Notes are not available yet.');

  const contentLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_BYTES) return responseError(413, 'The postcard is too large.');

  let requestBody: Uint8Array | null;
  try { requestBody = await readLimitedBody(request, MAX_REQUEST_BYTES); }
  catch { return responseError(400, 'Please send a postcard image.'); }
  if (!requestBody) return responseError(413, 'The postcard is too large.');

  let form: FormData;
  try {
    const boundedBody = new ArrayBuffer(requestBody.byteLength);
    new Uint8Array(boundedBody).set(requestBody);
    form = await new Request(request.url, { method: 'POST', headers: request.headers, body: boundedBody }).formData();
  } catch { return responseError(400, 'Please send a postcard image.'); }

  const card = form.get('card');
  if (typeof card === 'string' || !card || typeof card.arrayBuffer !== 'function') return responseError(400, 'Please add your postcard.');
  if (card.type !== 'image/png' || card.size > MAX_CARD_BYTES) return responseError(400, 'The postcard image is too large.');

  const cardBytes = Buffer.from(await card.arrayBuffer());
  if (cardBytes.length < 24 || !cardBytes.subarray(0, 8).equals(PNG_SIGNATURE) || cardBytes.toString('ascii', 12, 16) !== 'IHDR') {
    return responseError(400, 'The postcard image could not be read.');
  }
  if (cardBytes.readUInt32BE(16) !== 900 || cardBytes.readUInt32BE(20) !== 600) return responseError(400, 'The postcard image could not be read.');

  const sender = normalizeNoteText(form.get('from'), 40);
  const message = normalizeNoteText(form.get('message'), 280);
  const honeypot = normalizeNoteText(form.get('website'), 200);
  const consentValue = form.get('consentPublic');
  if (sender === null || message === null || honeypot === null || (consentValue !== 'true' && consentValue !== 'false')) {
    return responseError(400, 'Please check the note and try again.');
  }
  if (honeypot) return responseError(400, 'This request could not be verified.');

  const clientIp = request.headers.get('x-real-ip')?.trim() || request.headers.get('x-forwarded-for')?.split(',').pop()?.trim();
  if (!clientIp) return responseError(503, 'Notes are temporarily unavailable.');
  const ipHash = createHash('sha256').update(clientIp).digest('hex');

  try {
    if (await rateLimit(ipHash) >= 4) return responseError(429, 'Please wait a little before sending another note.');
  } catch {
    return responseError(503, 'Notes are temporarily unavailable.');
  }

  const id = randomUUID();
  const imagePath = `${id}.png`;
  const config = getNotesDatabaseConfig();
  if (!config) return responseError(503, 'Notes are not available yet.');
  const imageBody = new ArrayBuffer(cardBytes.byteLength);
  new Uint8Array(imageBody).set(cardBytes);
  try {
    const uploadHeaders = notesDatabaseAuthHeaders(config);
    uploadHeaders.set('Content-Type', 'image/png');
    uploadHeaders.set('x-upsert', 'false');
    const upload = await fetch(`${config.baseUrl}/storage/v1/object/note-cards/${imagePath}`, {
      method: 'POST',
      headers: uploadHeaders,
      body: imageBody,
      cache: 'no-store',
    });
    if (!upload.ok) throw new Error('Postcard upload failed.');

    const save = await notesDatabaseRequest('/rest/v1/note_submissions', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({
        id,
        sender_name: sender,
        message,
        image_path: imagePath,
        consent_public: consentValue === 'true',
        ip_hash: ipHash,
      }),
    });
    if (!save.ok) throw new Error('Note save failed.');

    const resendKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
    if (resendKey && fromEmail) {
      try {
        const delivery = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${resendKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            from: fromEmail,
            to: [CONTACT_EMAIL],
            subject: 'A quick note from your portfolio',
            text: `Someone left a postcard in your portfolio notes.\nFrom: ${sender || 'Anonymous'}\n\n${message || 'Their postcard is attached.'}\n\nReview it at /admin/notes.`,
            attachments: [{ filename: 'quick-note.png', content: cardBytes.toString('base64') }],
          }),
          cache: 'no-store',
          signal: AbortSignal.timeout(10_000),
        });
        if (!delivery.ok) console.error(`Quick-note notification failed with status ${delivery.status}.`);
      } catch { console.error('Quick-note notification could not be sent.'); }
    }
    return NextResponse.json({ sent: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('Quick note could not be saved.', error);
    return responseError(503, 'Your note could not be saved. Please try again later.');
  }
}
