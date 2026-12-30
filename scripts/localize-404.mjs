// Cloudflare serves the nearest file named 404.html for a missing page. Astro
// writes the Russian one as ru/404/index.html, so move each into place.
import { access, readdir, rename, rm } from 'node:fs/promises';

const DIST = new URL('../dist/', import.meta.url);
for (const entry of await readdir(DIST, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const page = new URL(`${entry.name}/404/index.html`, DIST);
  if (!(await access(page).then(() => true, () => false))) continue;
  await rename(page, new URL(`${entry.name}/404.html`, DIST));
  await rm(new URL(`${entry.name}/404`, DIST), { recursive: true });
  console.log(`dist/${entry.name}/404.html`);
}
