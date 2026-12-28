import { readFile } from 'node:fs/promises';
import path from 'node:path';
import QuickNoteDocsPage from '../../../components/library/QuickNoteDocsPage';

export default async function QuickNoteComponentPage() {
  const root = process.cwd();
  const [shelf, composer, collection, styles, api, publicApi, database, requestBody, schema, admin, adminApi, adminSession] = await Promise.all([
    readFile(path.join(root, 'src/components/features/QuickNoteShelf.tsx'), 'utf8'),
    readFile(path.join(root, 'src/components/features/QuickNoteComposer.tsx'), 'utf8'),
    readFile(path.join(root, 'src/components/features/NotesKeptCollection.tsx'), 'utf8'),
    readFile(path.join(root, 'src/components/features/quick-note.css'), 'utf8'),
    readFile(path.join(root, 'src/app/api/quick-note/route.ts'), 'utf8'),
    readFile(path.join(root, 'src/app/api/notes/route.ts'), 'utf8'),
    readFile(path.join(root, 'src/lib/notes-database.ts'), 'utf8'),
    readFile(path.join(root, 'src/lib/request-body.ts'), 'utf8'),
    readFile(path.join(root, 'supabase/notes-schema.sql'), 'utf8'),
    readFile(path.join(root, 'src/components/features/NotesAdmin.tsx'), 'utf8'),
    readFile(path.join(root, 'src/app/api/admin/notes/route.ts'), 'utf8'),
    readFile(path.join(root, 'src/app/api/admin/notes/session/route.ts'), 'utf8'),
  ]);

  return <QuickNoteDocsPage sources={{ shelf, composer, collection, styles, api, publicApi, database, requestBody, schema, admin, adminApi, adminSession }} />;
}
