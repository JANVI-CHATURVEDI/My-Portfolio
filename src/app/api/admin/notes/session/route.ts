import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { createNotesAdminSession, NOTES_ADMIN_COOKIE, sameOrigin } from '../../../../../lib/notes-database';
import { readJsonObject } from '../../../../../lib/request-body';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function passwordsMatch(provided: string, expected: string) {
  const left = Buffer.from(provided);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: 'Request could not be verified.' }, { status: 403 });
  const password = process.env.NOTES_ADMIN_PASSWORD?.trim();
  if (!password) return NextResponse.json({ error: 'Admin access is not configured.' }, { status: 503 });
  const body = await readJsonObject(request);
  if (!body) return NextResponse.json({ error: 'Enter your password.' }, { status: 400 });
  if (typeof body.password !== 'string' || !passwordsMatch(body.password, password)) {
    return NextResponse.json({ error: 'That password did not match.' }, { status: 401 });
  }

  const session = createNotesAdminSession();
  const response = NextResponse.json({ authenticated: true }, { headers: { 'Cache-Control': 'no-store' } });
  response.cookies.set(NOTES_ADMIN_COOKIE, session.value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: session.maxAge,
  });
  return response;
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return NextResponse.json({ error: 'Request could not be verified.' }, { status: 403 });
  const response = NextResponse.json({ authenticated: false }, { headers: { 'Cache-Control': 'no-store' } });
  response.cookies.set(NOTES_ADMIN_COOKIE, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 0 });
  return response;
}
