import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { basename, extname, resolve, sep } from 'node:path';
import { pipeline } from 'node:stream';
import { constants, createBrotliCompress, createGzip } from 'node:zlib';
import { build, output, reviewOutput } from './build.mjs';
import { securityHeaders } from './headers.mjs';
import { handleEnquiryNode } from './enquiry-server.mjs';
import { archivePath, baselineProposal, droneProposal, droneV1Path, droneV2Path, proposalPath, proposals } from './proposals.mjs';
import { languageForRequest, legacyTarget, paths, routeFor } from './routes.mjs';

const port = Number(process.env.PORT ?? 3000);
const review = process.argv.includes('--review');
const root = resolve(review ? reviewOutput : output);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};
const fingerprinted = /-[0-9a-f]{12}\.[a-z0-9]+$/;
const page404 = /\/404\.html$/;
const reviewHomes = [
  ...[...proposals, droneProposal].map(theme => proposalPath(theme, '')),
  ...[baselineProposal, ...proposals, droneProposal].map(theme => archivePath(theme, '')),
  droneV1Path,
  droneV2Path,
].flatMap(prefix => Object.keys(paths).map(language => prefix + routeFor(language, 'home')))
  .sort((a, b) => b.length - a.length);

function isMissing(error) {
  return error.code === 'ENOENT' || error.code === 'ENOTDIR';
}

function contentEncoding(header) {
  const weights = new Map();
  for (const entry of (header ?? '').split(',')) {
    const [encoding, ...parameters] = entry.toLowerCase().trim().split(';');
    const quality = parameters.map(parameter => parameter.trim()).find(parameter => parameter.startsWith('q='));
    const weight = quality ? Number(quality.slice(2)) : 1;
    weights.set(encoding.trim(), weight >= 0 && weight <= 1 ? weight : 0);
  }
  const wildcard = weights.get('*') ?? 0;
  const brotli = weights.get('br') ?? wildcard;
  const gzip = weights.get('gzip') ?? wildcard;
  const identity = weights.get('identity') ?? 0;
  if (brotli > 0 && brotli >= gzip && brotli >= identity) return 'br';
  if (gzip > 0 && gzip >= identity) return 'gzip';
  return null;
}

function videoRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header ?? '');
  if (!match || (!match[1] && !match[2])) return undefined;

  const [, first, last] = match;
  if (!first) {
    const suffix = Number(last);
    if (suffix === 0 || size === 0) return null;
    return { start: Math.max(0, size - suffix), end: size - 1 };
  }

  const start = Number(first);
  const end = last ? Number(last) : size - 1;
  if (last && end < start) return undefined;
  if (start >= size) return null;
  return { start, end: Math.min(end, size - 1) };
}

function sendFile(request, response, file, details, status) {
  if (response.destroyed) return;
  const extension = extname(file);
  const type = mime[extension] ?? 'application/octet-stream';
  const compressible = details.size >= 512 && /^(text\/|application\/(?:xml|.*json)|image\/svg)/.test(type);
  const encoding = compressible ? contentEncoding(request.headers['accept-encoding']) : null;
  const headers = {
    'Content-Type': type,
    'Cache-Control': status === 404 ? 'no-store'
      : fingerprinted.test(basename(file)) ? 'public, max-age=31536000, immutable'
      : extension === '.html' ? 'no-cache'
      : 'public, max-age=3600',
  };
  if (compressible) headers.Vary = 'Accept-Encoding';
  if (encoding) headers['Content-Encoding'] = encoding;
  else headers['Content-Length'] = details.size;
  if (status === 404) headers['X-Robots-Tag'] = 'noindex';

  let range;
  if (status === 200 && extension === '.mp4') {
    headers['Accept-Ranges'] = 'bytes';
    // HEAD ignores Range. Without a validator, an If-Range request gets the full file.
    if (request.method === 'GET' && request.headers['if-range'] === undefined) {
      range = videoRange(request.headers.range, details.size);
      if (range === null) {
        response.writeHead(416, {
          ...headers,
          'Cache-Control': 'no-store',
          'Content-Range': `bytes */${details.size}`,
          'Content-Length': 0,
        }).end();
        return;
      }
      if (range) {
        status = 206;
        headers['Content-Range'] = `bytes ${range.start}-${range.end}/${details.size}`;
        headers['Content-Length'] = range.end - range.start + 1;
      }
    }
  }

  response.writeHead(status, headers);
  if (request.method === 'HEAD') {
    response.end();
    return;
  }

  const source = createReadStream(file, range);
  const streams = [source];
  if (encoding === 'br') streams.push(createBrotliCompress({ params: { [constants.BROTLI_PARAM_QUALITY]: 4 } }));
  if (encoding === 'gzip') streams.push(createGzip());
  pipeline(...streams, response, () => {
    // The pipeline closes the response if reading or compression fails.
  });
}

async function notFound(request, response, url) {
  const language = languageForRequest(url);
  const reviewHome = review && reviewHomes.find(home =>
    url.pathname.startsWith(home) || url.pathname === home.slice(0, -1));
  const candidates = new Set([
    ...(reviewHome ? [reviewHome + '404.html'] : []),
    routeFor(language, 'home') + '404.html',
    '/404.html',
  ]);
  for (const candidate of candidates) {
    const file = resolve(root, '.' + candidate);
    try {
      const details = await stat(file);
      if (details.isFile()) {
        sendFile(request, response, file, details, 404);
        return;
      }
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
  }
  response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' })
    .end('Page not found');
}

await build({ review });

createServer(async (request, response) => {
  for (const [name, value] of Object.entries(securityHeaders)) response.setHeader(name, value);
  if (review) response.setHeader('X-Robots-Tag', 'noindex, nofollow');

  if (request.url?.split('?')[0] === '/api/enquiry') {
    await handleEnquiryNode(request, response, review ? { ...process.env, ENQUIRY_TO: 'doppian2026@gmail.com' } : process.env);
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  try {
    if (!request.url?.startsWith('/') || request.url.startsWith('//')) throw new URIError('Invalid request path');
    const url = new URL(request.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    if (url.pathname.startsWith('//') || pathname.includes('\0')) throw new URIError('Invalid request path');

    const legacy = legacyTarget(url);
    if (legacy !== null) {
      response.writeHead(301, { Location: legacy }).end();
      return;
    }

    try {
      let file = resolve(root, '.' + pathname);
      if ((file !== root && !file.startsWith(root + sep)) || page404.test(pathname) || extname(file) === '.php') {
        await notFound(request, response, url);
        return;
      }

      let details = await stat(file);
      if (details.isDirectory()) {
        const index = resolve(file, 'index.html');
        details = await stat(index);
        file = index;
        if (details.isFile() && !url.pathname.endsWith('/')) {
          response.writeHead(301, { Location: url.pathname + '/' + url.search }).end();
          return;
        }
      }

      if (details.isFile()) {
        sendFile(request, response, file, details, 200);
        return;
      }
    } catch (error) {
      if (!isMissing(error)) throw error;
    }
    await notFound(request, response, url);
  } catch (error) {
    if (response.destroyed) return;
    if (response.headersSent) {
      response.destroy(error);
      return;
    }
    const badRequest = error instanceof URIError || error.code === 'ERR_INVALID_URL';
    response.writeHead(badRequest ? 400 : 500, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' })
      .end(badRequest ? 'Bad request' : 'Request error');
  }
}).listen(port, '0.0.0.0', () => {
  console.log(`Lolli Palace Hotel at http://localhost:${port}/`);
});
