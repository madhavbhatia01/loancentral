import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import manifest from './core-ai-manifest.json' with { type: 'json' };

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'images', 'core-ai');
await fs.mkdir(outDir, { recursive: true });
for (const item of manifest) {
  const dest = path.join(outDir, `${item.slug}.png`);
  await fs.copyFile(item.source, dest);
}
console.log(`Installed ${manifest.length} fresh AI photos.`);
