import { createHmac, timingSafeEqual } from 'node:crypto';

export const NOTES_ADMIN_COOKIE = 'notes_admin_session';
const SESSION_SECONDS = 60 * 60 * 12;

export interface NotesDatabaseConfig {
  baseUrl: string;
  serviceKey: string;
}

export function getNotesDatabaseConfig(): NotesDatabaseConfig | null {
  const baseUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '');
  const serviceKey = process.env.SUPABASE_SECRET_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  return baseUrl && serviceKey ? { baseUrl, serviceKey } : null;
}

export function notesDatabaseAuthHeaders(config: NotesDatabaseConfig) {
  const headers = new Headers({ apikey: config.serviceKey });
  // New sb_secret keys are API keys, not JWTs, so never send them as Bearer tokens.
  if (!config.serviceKey.startsWith('sb_secret_')) headers.set('Authorization', `Bearer ${config.serviceKey}`);
  return headers;
}

export async function notesDatabaseRequest(path: string, init: RequestInit = {}) {
  const config = getNotesDatabaseConfig();
  if (!config) throw new Error('Notes database is not configured.');
  const headers = new Headers(init.headers);
  const authHeaders = notesDatabaseAuthHeaders(config);
  authHeaders.forEach((value, key) => headers.set(key, value));
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  return fetch(`${config.baseUrl}${path}`, { ...init, headers, cache: 'no-store' });
}

function sessionSecret() {
  return process.env.NOTES_ADMIN_SECRET?.trim() || process.env.NOTES_ADMIN_PASSWORD?.trim() || '';
}

export function createNotesAdminSession(now = Date.now()) {
  const expiresAt = Math.floor(now / 1000) + SESSION_SECONDS;
  const signature = createHmac('sha256', sessionSecret()).update(`notes-admin:${expiresAt}`).digest('base64url');
  return { value: `${expiresAt}.${signature}`, maxAge: SESSION_SECONDS };
}

export function isNotesAdminSessionValid(value: string | undefined, now = Date.now()) {
  if (!value || !sessionSecret()) return false;
  const [expiresText, signature] = value.split('.');
  const expiresAt = Number(expiresText);
  if (!Number.isSafeInteger(expiresAt) || expiresAt <= Math.floor(now / 1000) || !signature) return false;
  const expected = createHmac('sha256', sessionSecret()).update(`notes-admin:${expiresAt}`).digest('base64url');
  const providedBytes = Buffer.from(signature);
  const expectedBytes = Buffer.from(expected);
  return providedBytes.length === expectedBytes.length && timingSafeEqual(providedBytes, expectedBytes);
}

export function isNotesAdminAuthorized(request: Request) {
  const cookieHeader = request.headers.get('cookie') ?? '';
  const cookie = cookieHeader.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${NOTES_ADMIN_COOKIE}=`));
  return isNotesAdminSessionValid(cookie?.slice(NOTES_ADMIN_COOKIE.length + 1));
}

export async function createNoteImageUrl(path: string, expiresIn = 3600) {
  const config = getNotesDatabaseConfig();
  if (!config) throw new Error('Notes database is not configured.');
  const response = await fetch(`${config.baseUrl}/storage/v1/object/sign/note-cards/${path}`, {
    method: 'POST',
    headers: { ...Object.fromEntries(notesDatabaseAuthHeaders(config)), 'Content-Type': 'application/json' },
    body: JSON.stringify({ expiresIn }),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error('Could not create a private postcard link.');
  const result = await response.json() as { signedURL?: string; signedUrl?: string };
  const signedUrl = result.signedURL ?? result.signedUrl;
  if (!signedUrl) throw new Error('Storage returned an invalid postcard link.');
  return signedUrl.startsWith('http') ? signedUrl : `${config.baseUrl}/storage/v1${signedUrl}`;
}

export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host')?.split(',')[0].trim() || request.headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export function normalizeNoteText(value: unknown, maxLength: number) {
  if (typeof value !== 'string') return null;
  const normalized = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return normalized.length <= maxLength ? normalized : null;
}
