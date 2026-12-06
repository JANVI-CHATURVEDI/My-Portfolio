import { NextResponse } from 'next/server';
import { createNoteImageUrl, getNotesDatabaseConfig, notesDatabaseRequest } from '../../../lib/notes-database';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  if (!getNotesDatabaseConfig()) return NextResponse.json({ enabled: false, notes: [] }, { headers: { 'Cache-Control': 'no-store' } });
  try {
    const settingResponse = await notesDatabaseRequest('/rest/v1/note_collection_settings?select=public_enabled&id=eq.true');
    if (!settingResponse.ok) throw new Error('Could not load note collection setting.');
    const settings = await settingResponse.json() as Array<{ public_enabled: boolean }>;
    if (!settings[0]?.public_enabled) return NextResponse.json({ enabled: false, notes: [] }, { headers: { 'Cache-Control': 'no-store' } });

    const params = new URLSearchParams({
      select: 'id,sender_name,message,image_path,is_featured,created_at',
      status: 'eq.approved',
      consent_public: 'eq.true',
      order: 'is_featured.desc,created_at.desc',
      limit: '12',
    });
    const notesResponse = await notesDatabaseRequest(`/rest/v1/note_submissions?${params}`);
    if (!notesResponse.ok) throw new Error('Could not load public notes.');
    const rows = await notesResponse.json() as Array<{ id: string; sender_name: string; message: string; image_path: string; is_featured: boolean; created_at: string }>;
    const notes = await Promise.all(rows.map(async (note) => ({
      id: note.id,
      sender: note.sender_name || 'Anonymous',
      message: note.message,
      imageUrl: await createNoteImageUrl(note.image_path, 3600),
      featured: note.is_featured,
      createdAt: note.created_at,
    })));
    return NextResponse.json({ enabled: true, notes }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ enabled: false, notes: [] }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
