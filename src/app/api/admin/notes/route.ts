import { NextResponse } from 'next/server';
import { createNoteImageUrl, isNotesAdminAuthorized, notesDatabaseRequest, sameOrigin } from '../../../../lib/notes-database';
import { readJsonObject } from '../../../../lib/request-body';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function error(status: number, message: string) {
  return NextResponse.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

export async function GET(request: Request) {
  if (!isNotesAdminAuthorized(request)) return error(401, 'Sign in to manage notes.');
  try {
    const [notesResponse, settingResponse] = await Promise.all([
      notesDatabaseRequest('/rest/v1/note_submissions?select=id,sender_name,message,image_path,consent_public,status,is_featured,created_at&order=created_at.desc'),
      notesDatabaseRequest('/rest/v1/note_collection_settings?select=public_enabled&id=eq.true'),
    ]);
    if (!notesResponse.ok || !settingResponse.ok) return error(503, 'Could not load notes.');
    const notes = await notesResponse.json() as Array<Record<string, unknown> & { image_path?: string }>;
    const settingRows = await settingResponse.json() as Array<{ public_enabled: boolean }>;
    const enriched = await Promise.all(notes.map(async (note) => ({ ...note, image_url: note.image_path ? await createNoteImageUrl(note.image_path, 1800) : null })));
    return NextResponse.json({ notes: enriched, publicEnabled: settingRows[0]?.public_enabled ?? false }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return error(503, 'Could not load notes. Check the database setup.');
  }
}

export async function PATCH(request: Request) {
  if (!sameOrigin(request)) return error(403, 'Request could not be verified.');
  if (!isNotesAdminAuthorized(request)) return error(401, 'Sign in to manage notes.');
  const body = await readJsonObject(request);
  if (!body) return error(400, 'Invalid update.');

  try {
    if (typeof body.publicEnabled === 'boolean') {
      const response = await notesDatabaseRequest('/rest/v1/note_collection_settings?id=eq.true', {
        method: 'PATCH', headers: { Prefer: 'return=minimal' },
        body: JSON.stringify({ public_enabled: body.publicEnabled, updated_at: new Date().toISOString() }),
      });
      if (!response.ok) return error(503, 'Could not update the collection setting.');
      return NextResponse.json({ updated: true }, { headers: { 'Cache-Control': 'no-store' } });
    }

    if (typeof body.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(body.id)) return error(400, 'Choose a valid note.');
    const action = body.action;
    if (typeof action !== 'string' || !['approve', 'reject', 'feature', 'unfeature'].includes(action)) {
      return error(400, 'Choose a valid note action.');
    }
    const patch: Record<string, unknown> = action === 'approve'
      ? { status: 'approved', reviewed_at: new Date().toISOString() }
      : action === 'reject'
        ? { status: 'rejected', is_featured: false, reviewed_at: new Date().toISOString() }
        : { is_featured: action === 'feature' };
    const filter = action === 'feature' || action === 'unfeature'
      ? `&status=eq.approved&consent_public=eq.true`
      : '';
    const response = await notesDatabaseRequest(`/rest/v1/note_submissions?id=eq.${body.id}${filter}`, {
      method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(patch),
    });
    if (!response.ok) return error(503, 'Could not update this note.');
    return NextResponse.json({ updated: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return error(503, 'Could not update this note.');
  }
}

export async function DELETE(request: Request) {
  if (!sameOrigin(request)) return error(403, 'Request could not be verified.');
  if (!isNotesAdminAuthorized(request)) return error(401, 'Sign in to manage notes.');
  const body = await readJsonObject(request);
  if (!body) return error(400, 'Choose a note to delete.');
  if (typeof body.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(body.id)) return error(400, 'Choose a valid note.');

  try {
    const read = await notesDatabaseRequest(`/rest/v1/note_submissions?select=image_path&id=eq.${body.id}`);
    if (!read.ok) return error(503, 'Could not find this note.');
    const rows = await read.json() as Array<{ image_path: string }>;
    const remove = await notesDatabaseRequest(`/rest/v1/note_submissions?id=eq.${body.id}`, { method: 'DELETE' });
    if (!remove.ok) return error(503, 'Could not delete this note.');
    if (rows[0]?.image_path) {
      const configResponse = await notesDatabaseRequest(`/storage/v1/object/note-cards/${rows[0].image_path}`, { method: 'DELETE' });
      if (!configResponse.ok) console.error('Deleted note image could not be removed from storage.');
    }
    return NextResponse.json({ deleted: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return error(503, 'Could not delete this note.');
  }
}
