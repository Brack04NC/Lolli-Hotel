import { access, readdir, rm, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';
import { securityHeaders } from './headers.mjs';
import { droneProposal } from './proposals.mjs';
import { legacyAliases } from './routes.mjs';

const directory = fileURLToPath(new URL('../dist-pages/', import.meta.url));
const fingerprinted = /-[0-9a-f]{12}\.(?:webp|jpe?g|png|avif|gif|svg|woff2?|css|js|mp4)$/;

async function immutableCachePaths(folder) {
  const entries = await readdir(join(directory, folder), { recursive: true, withFileTypes: true });
  const files = entries.filter(entry => entry.isFile());
  const hashed = files.filter(entry => fingerprinted.test(entry.name));
  if (hashed.length && hashed.length === files.length) return [`/${folder}/*`];
  return hashed.map(entry => '/' + relative(directory, join(entry.parentPath, entry.name)).split(sep).join('/')).sort();
}

// The general review can run without the drone assets, but the Pages release
// must include all five proposals.
for (const path of [droneProposal.film.file, droneProposal.hero.file]) {
  await access(new URL(`../public${path}`, import.meta.url));
}

await rm(directory, { recursive: true, force: true });
const pages = await build({ review: true, directory });
const headers = Object.entries({ ...securityHeaders, 'X-Robots-Tag': 'noindex, nofollow' });
const cachePaths = (await Promise.all(['images', 'fonts', 'themes', 'icons'].map(immutableCachePaths))).flat();
const rootAssets = (await readdir(directory, { withFileTypes: true }))
  .filter(entry => entry.isFile() && fingerprinted.test(entry.name))
  .map(entry => '/' + entry.name);
const headerRules = [
  '/*',
  ...headers.map(([key, value]) => `  ${key}: ${value}`),
  ...[...cachePaths, ...rootAssets].flatMap(path => [path, '  Cache-Control: public, max-age=31536000, immutable']),
];
await writeFile(join(directory, '_headers'), headerRules.join('\n') + '\n');

const aliases = legacyAliases();
await Promise.all([...new Set(aliases.map(({ target }) => target))]
  .map(target => access(join(directory, target, 'index.html'))));
const redirects = aliases.flatMap(({ path, target }) => {
  return [path, path.slice(0, -1)].filter(source => source !== target).map(source => `${source} ${target} 301`);
});
await writeFile(join(directory, '_redirects'), redirects.join('\n') + '\n');

console.log(`Generated and validated ${pages} documents in dist-pages/`);
