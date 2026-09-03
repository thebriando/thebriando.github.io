import { execFileSync } from 'node:child_process';
import { copyFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

/**
 * Vitest global setup: make `astro:content` collections available to unit tests.
 *
 * `getViteConfig()` runs Astro's Vite plugins with content sync disabled, and under
 * Vitest the plugin reads the *dev* data store at `.astro/data-store.json`. `astro sync`
 * only writes the build store under `node_modules/.astro/`, so sync once, then copy it
 * across. Both are the same single-file format.
 */
export default async function syncContent(): Promise<void> {
  const root = process.cwd();
  execFileSync(path.join(root, 'node_modules/.bin/astro'), ['sync'], {
    cwd: root,
    stdio: 'inherit',
  });

  await mkdir(path.join(root, '.astro'), { recursive: true });
  await copyFile(
    path.join(root, 'node_modules/.astro/data-store.json'),
    path.join(root, '.astro/data-store.json'),
  );
}
