import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, readdir, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';
import sharp from 'sharp';
import { diningPhotos, experiencePhotos } from './experience-photos.mjs';
import { premiumHero } from './drone-premium-hero.mjs';
import { guidePhotos } from './guide-photos.mjs';
import { droneAutoReviews, dronePremium, droneProposal, solarium } from './proposals.mjs';
import { roomPhotos, roomSocialPath } from './room-photos.mjs';

const imageExtensions = new Set(['.webp', '.jpg', '.jpeg', '.png', '.avif', '.gif']);
const fingerprintedExtensions = new Set([
  ...imageExtensions, '.svg', '.woff', '.woff2', '.css', '.js', '.mp4',
]);
const sourceExtensions = new Set(['.css', '.js']);
const diningPages = Object.keys(diningPhotos);
const responsiveWidths = new Map([
  ...Object.values(experiencePhotos).map(([photo]) => [`/images/${photo.file}`, [640]]),
  ...Object.values(guidePhotos).map(photo => [`/images/${photo.file}`, [640]]),
  ...diningPages.flatMap(page => experiencePhotos[page].map(({ file }, index) => [
    `/images/${file}`, index === 0 ? [320, 480, 640, 768, 1024] : [320, 480, 768, 1024],
  ])),
  [droneProposal.hero.file, [768, 1200]],
  [premiumHero.poster.file, [480, 768, 1080]],
]);

async function publicFiles(root, prefix = '/') {
  const entries = await readdir(join(root, prefix.slice(1)), { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const path = prefix + entry.name;
    if (entry.isDirectory()) files.push(...await publicFiles(root, path + '/'));
    if (entry.isFile()) files.push(path);
  }
  return files;
}

function fingerprint(path, bytes) {
  const extension = extname(path);
  const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
  return `${path.slice(0, -extension.length)}-${hash}${extension}`;
}

async function writeAsset(root, path, bytes) {
  const destination = join(root, path.slice(1));
  const temporary = `${destination}.${randomUUID()}.tmp`;
  await mkdir(dirname(destination), { recursive: true });
  try {
    await writeFile(temporary, bytes);
    await rename(temporary, destination);
  } finally {
    await rm(temporary, { force: true });
  }
}

function rewriteAssetUrls(css, urls) {
  return css.replace(/url\(\s*(["']?)(\/(?!\/)[^\s"'()]+)\1\s*\)/g, (original, quote, source) => {
    const path = source.split(/[?#]/, 1)[0];
    return urls[path] ? `url("${urls[path]}${source.slice(path.length)}")` : original;
  });
}

export async function prepareAssets(publicDir, outDir, { review = false, theme } = {}) {
  const source = publicDir instanceof URL ? fileURLToPath(publicDir) : publicDir;
  const output = outDir instanceof URL ? fileURLToPath(outDir) : outDir;
  const urls = {};
  const photos = {};
  const themedFiles = new Set([
    '/themes/availability.css',
    '/themes/breadcrumbs.css',
    droneProposal.reviewsScript,
    ...(theme?.key === droneProposal.key ? [] : ['/themes/home-layout.css']),
    ...(theme?.key === droneProposal.key ? [
      ...Object.values(droneAutoReviews),
      ...Object.values(dronePremium),
      ...premiumHero.assets,
      ...solarium.sources.map(({ file }) => file),
    ] : []),
    ...(theme ? [
      theme.film?.stylesheet ?? `/themes/${theme.key}.css`,
      theme.film?.file,
      theme.film?.script,
      theme.hero.file,
      ...(theme.hero.sources ?? []).map(({ file }) => file),
    ] : []),
  ]);
  const files = (await publicFiles(source))
    .filter(path => review || !path.startsWith('/themes/') || themedFiles.has(path))
    .sort();

  async function emit(path, bytes, hashed) {
    const target = hashed ? fingerprint(path, bytes) : path;
    await writeAsset(output, target, bytes);
    urls[path] = target;
  }

  await Promise.all(files.filter(path => !sourceExtensions.has(extname(path))).map(async path => {
    const extension = extname(path);
    const bytes = await readFile(join(source, path.slice(1)));
    if (imageExtensions.has(extension)) {
      const { width, height } = await sharp(bytes).metadata();
      if (!width || !height) throw new Error(`Invalid image dimensions: ${path}`);
      photos[path] = { width, height };
    }
    await emit(path, bytes, fingerprintedExtensions.has(extension));
    const compactWidths = (responsiveWidths.get(path) ?? []).filter(width => width < photos[path].width);
    if (compactWidths.length) {
      const compactPaths = await Promise.all(compactWidths.map(async width => {
        const compactPath = path.replace(/\.webp$/, `-${width}w.webp`);
        const { data, info } = await sharp(bytes).resize({ width }).webp({ quality: 84 }).toBuffer({ resolveWithObject: true });
        photos[compactPath] = { width: info.width, height: info.height };
        await emit(compactPath, data, true);
        return compactPath;
      }));
      photos[path].sources = [...compactPaths, path].map(file => ({ file }));
    }
  }));

  await Promise.all(files.filter(path => sourceExtensions.has(extname(path))).map(async path => {
    const loader = extname(path).slice(1);
    const contents = await readFile(join(source, path.slice(1)), 'utf8');
    const input = loader === 'css' ? rewriteAssetUrls(contents, urls) : contents;
    const { code, warnings } = await transform(input, { loader, minify: true, sourcefile: path });
    for (const warning of warnings) console.warn(`${path}: ${warning.text}`);
    await emit(path, code, true);
  }));

  const socialCovers = [
    ['/social.jpg', 'hero-1536.webp'],
    ...diningPages.map(page => [`/social-${page}.jpg`, experiencePhotos[page][0].file]),
    ...roomPhotos.map(([cover]) => [roomSocialPath(cover), cover.file]),
  ];
  await Promise.all(socialCovers.map(async ([path, file]) => {
    const bytes = await sharp(join(source, 'images', file))
      .resize(1200, 630, { fit: 'cover' })
      .jpeg({ quality: 87, mozjpeg: true })
      .toBuffer();
    await emit(path, bytes, true);
    photos[path] = { width: 1200, height: 630 };
  }));

  const mark = await readFile(join(source, 'mark.svg'));
  const iconSizes = [192, 512];
  await Promise.all([180, ...iconSizes].map(async size => {
    const icon = await sharp(mark, { density: 576 })
      .resize(size, size)
      .png({ compressionLevel: 9 })
      .toBuffer();
    const path = size === 180 ? '/apple-touch-icon.png' : `/icons/icon-${size}.png`;
    await emit(path, icon, size !== 180);
  }));

  const manifest = {
    name: 'Lolli Palace Hotel',
    short_name: 'Lolli Palace',
    start_url: '/',
    scope: '/',
    display: 'browser',
    theme_color: '#1c3b32',
    background_color: '#f8f6ef',
    icons: iconSizes.map(size => ({
      src: urls[`/icons/icon-${size}.png`],
      sizes: `${size}x${size}`,
      type: 'image/png',
    })),
  };
  await emit('/site.webmanifest', JSON.stringify(manifest), false);
  return { urls, photos };
}
