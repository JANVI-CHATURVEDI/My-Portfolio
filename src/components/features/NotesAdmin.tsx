'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';

interface AdminNote {
  id: string;
  sender_name: string;
  message: string;
  image_url: string | null;
  consent_public: boolean;
  status: 'pending' | 'approved' | 'rejected';
  is_featured: boolean;
  created_at: string;
}

export default function NotesAdmin() {
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState<AdminNote[]>([]);
  const [publicEnabled, setPublicEnabled] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const response = await fetch('/api/admin/notes', { cache: 'no-store' });
    if (response.status === 401) { setSignedIn(false); setLoading(false); return; }
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not load notes.');
    setNotes(result.notes);
    setPublicEnabled(result.publicEnabled);
    setSignedIn(true);
    setLoading(false);
  }, []);

  useEffect(() => { load().catch((reason: unknown) => { setError(reason instanceof Error ? reason.message : 'Could not load notes.'); setLoading(false); }); }, [load]);

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/admin/notes/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not sign in.');
      setPassword('');
      await load();
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not sign in.'); }
    finally { setBusy(false); }
  };

  const update = async (body: Record<string, unknown>, method = 'PATCH') => {
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/admin/notes', { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not update notes.');
      await load();
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not update notes.'); }
    finally { setBusy(false); }
  };

  const signOut = async () => {
    await fetch('/api/admin/notes/session', { method: 'DELETE' });
    setSignedIn(false);
    setNotes([]);
  };

  if (loading) return <main className="v2-notes-admin"><div className="v2-container"><p>Loading…</p></div></main>;
  if (!signedIn) return (
    <main className="v2-notes-admin">
      <div className="v2-container">
        <section className="v2-notes-admin-login">
          <p className="v2-note-eyebrow">Private area</p>
          <h1>Notes</h1>
          <form onSubmit={signIn}>
            <label htmlFor="notes-admin-password">Admin password</label>
            <input id="notes-admin-password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            <button type="submit" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
          </form>
          {error && <p className="v2-notes-admin-error" role="alert">{error}</p>}
        </section>
      </div>
    </main>
  );

  return (
    <main className="v2-notes-admin">
      <div className="v2-container">
      <header className="v2-notes-admin-header">
        <div><p className="v2-note-eyebrow">Private area</p><h1>Notes</h1></div>
        <button type="button" onClick={signOut}>Sign out</button>
      </header>
      <section className="v2-notes-admin-setting">
        <div><strong>Notes I&apos;ve Kept</strong><span>Show approved notes on the classic portfolio</span></div>
        <label className="v2-notes-toggle"><span>{publicEnabled ? 'On' : 'Off'}</span><input type="checkbox" checked={publicEnabled} disabled={busy} onChange={(event) => update({ publicEnabled: event.target.checked })} /><i aria-hidden="true" /></label>
      </section>
      {error && <p className="v2-notes-admin-error" role="alert">{error}</p>}
      {notes.length === 0 ? <p className="v2-notes-admin-empty">No notes yet.</p> : (
        <div className="v2-notes-admin-list">
          {notes.map((note) => (
            <article key={note.id} className="v2-notes-admin-card">
              {note.image_url && <img src={note.image_url} alt={`Postcard from ${note.sender_name || 'anonymous'}`} loading="lazy" />}
              <div className="v2-notes-admin-card-body">
                <div className="v2-notes-admin-meta"><span>{note.sender_name || 'Anonymous'}</span><span>{note.status}</span><time dateTime={note.created_at}>{new Date(note.created_at).toLocaleDateString()}</time></div>
                {note.message && <p className="v2-notes-admin-message">{note.message}</p>}
                <p className="v2-notes-admin-consent">{note.consent_public ? 'Public display allowed' : 'Private'}</p>
                <div className="v2-notes-admin-actions">
                  {note.status !== 'approved' && <button type="button" disabled={busy} onClick={() => update({ id: note.id, action: 'approve' })}>Approve</button>}
                  {note.status !== 'rejected' && <button type="button" disabled={busy} onClick={() => update({ id: note.id, action: 'reject' })}>Reject</button>}
                  {note.status === 'approved' && note.consent_public && <button type="button" disabled={busy} onClick={() => update({ id: note.id, action: note.is_featured ? 'unfeature' : 'feature' })}>{note.is_featured ? 'Unfeature' : 'Feature'}</button>}
                  <button type="button" className="is-danger" disabled={busy} onClick={() => { if (window.confirm('Delete this note permanently?')) void update({ id: note.id }, 'DELETE'); }}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      </div>
    </main>
  );
}
