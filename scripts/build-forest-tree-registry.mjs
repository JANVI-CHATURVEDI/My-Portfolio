import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(root, 'src', 'components', 'library', 'ForestTree.tsx');
const outputPath = path.join(root, 'public', 'registry', 'forest-tree.json');
const source = (await readFile(sourcePath, 'utf8')).replace(/\r\n/g, '\n');

const item = {
  $schema: 'https://ui.shadcn.com/schema/registry-item.json',
  name: 'forest-tree',
  type: 'registry:component',
  title: 'Forest Tree',
  description: 'A softly swaying procedural tree with shimmering leaves and optional pointer interaction.',
  files: [
    {
      path: 'registry/default/forest-tree/forest-tree.tsx',
      target: '@ui/forest-tree.tsx',
      type: 'registry:component',
      content: source,
    },
  ],
};

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(item, null, 2)}\n`, 'utf8');
