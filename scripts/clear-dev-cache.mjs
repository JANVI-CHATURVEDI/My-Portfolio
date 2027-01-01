import { realpath, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

if (!process.env.NEXT_DIST_DIR || process.env.NEXT_DIST_DIR === '.next-dev') {
  const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
  const cache = join(root, '.next-dev', 'cache');
  try {
    if (await realpath(cache) !== cache) throw new Error('Unexpected development cache path');
    await rm(cache, { recursive: true, force: true, maxRetries: 3 });
    console.log('Cleared the local Next.js development cache.');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
