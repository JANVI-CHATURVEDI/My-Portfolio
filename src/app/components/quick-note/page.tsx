import { readFile } from 'node:fs/promises';
import path from 'node:path';
import QuickNoteDocsPage from '../../../components/library/QuickNoteDocsPage';

export default async function QuickNoteComponentPage() {
  const root = process.cwd();
  const [composer, styles, api] = await Promise.all([
    readFile(path.join(root, 'src/components/portfolio/QuickNoteComposer.tsx'), 'utf8'),
    readFile(path.join(root, 'src/components/portfolio/quick-note.css'), 'utf8'),
    readFile(path.join(root, 'src/app/api/quick-note/route.ts'), 'utf8'),
  ]);

  return <QuickNoteDocsPage sources={{ composer, styles, api }} />;
}
