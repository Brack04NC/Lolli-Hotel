import { access, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';
import { securityHeaders } from './headers.mjs';
import { droneProposal } from './proposals.mjs';

const directory = fileURLToPath(new URL('../dist-pages/', import.meta.url));

// The general review can run without the drone assets, but the Pages release
// must include all five proposals.
for (const path of [droneProposal.film.file, droneProposal.hero.file]) {
  await access(new URL(`../public${path}`, import.meta.url));
}

await rm(directory, { recursive: true, force: true });
const pages = await build({ review: true, directory });
const headers = Object.entries({ ...securityHeaders, 'X-Robots-Tag': 'noindex, nofollow' });
await writeFile(join(directory, '_headers'), ['/*', ...headers.map(([key, value]) => `  ${key}: ${value}`), ''].join('\n'));

console.log(`Generated and validated ${pages} documents in dist-pages/`);
