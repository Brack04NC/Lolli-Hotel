import { parse } from 'parse5';

const linkAttributes = new Set(['href', 'src', 'action']);

function elements(root) {
  return [root, ...[...(root.childNodes ?? []), ...(root.content ? [root.content] : [])].flatMap(elements)];
}

export async function validateSite(documents, assets, origin, { indexedPages, review }) {
  const failures = [];
  const pages = new Map();

  for (const [path, html] of documents) {
    const doc = parse(html, {
      onParseError: ({ code, startLine }) => failures.push(`${path}:${startLine} ${code}`),
    });
    const tags = elements(doc).filter(node => node.tagName).map(({ tagName, attrs }) => ({
      tagName, attr: Object.fromEntries(attrs.map(({ name, value }) => [name, value])),
    }));
    const ids = new Set();
    for (const { tagName, attr } of tags) {
      if (attr.id) {
        if (ids.has(attr.id)) failures.push(`${path} duplicate id ${attr.id}`);
        ids.add(attr.id);
      }
      if (tagName === 'img' && !Object.hasOwn(attr, 'alt')) failures.push(`${path} image without alt`);
    }
    if (tags.filter(tag => tag.tagName === 'h1').length !== 1) failures.push(`${path} must have one h1`);
    const canonicals = tags.filter(({ tagName, attr }) => tagName === 'link' && attr.rel === 'canonical');
    const alternates = tags.filter(({ tagName, attr }) => tagName === 'link' && attr.rel === 'alternate' && attr.hreflang);
    const robots = tags.filter(({ tagName, attr }) => tagName === 'meta' && attr.name === 'robots');
    for (const { tagName, attr } of tags) {
      if (!['a', 'img', 'script', 'form', 'video', 'source'].includes(tagName)) continue;
      for (const name of ['href', 'src', 'action', 'poster', 'data-film-source']) {
        const target = attr[name];
        if (!target) continue;
        const url = new URL(target, origin + path);
        if (/^(https?:)?\/\//i.test(target) && ['www.lollihotel.it', 'lollihotel.it'].includes(url.hostname)) {
          failures.push(`${path} depends on an absolute official-site resource: ${target}`);
        }
        if (url.pathname.includes('/wp-content/') || url.pathname.includes('/wp-admin/')) {
          failures.push(`${path} depends on a WordPress resource: ${target}`);
        }
      }
    }
    const expected = indexedPages.get(path);
    if (expected) {
      if (canonicals.length !== 1 || canonicals[0].attr.href !== origin + path || robots.length) {
        failures.push(`${path} has inconsistent indexing directives`);
      }
      if (alternates.length !== expected.length || expected.some(([lang, url]) =>
        !alternates.some(({ attr }) => attr.hreflang === lang && attr.href === url))) {
        failures.push(`${path} HTML language alternates do not match the sitemap`);
      }
    } else {
      const expectedRobots = review ? /^noindex,\s*nofollow$/ : /^noindex$/;
      if (canonicals.length || alternates.length || robots.length !== 1 || !expectedRobots.test(robots[0].attr.content)) {
        failures.push(`${path} must stay outside the index`);
      }
    }
    pages.set(path, { tags, ids });
  }

  for (const [path, { tags }] of pages) {
    for (const { attr } of tags) {
      const targets = Object.entries(attr).filter(([name]) => linkAttributes.has(name)).map(([, value]) => value);
      if (attr.srcset) {
        targets.push(...attr.srcset.split(',').map(candidate => candidate.trim().split(/\s+/)[0]));
      }

      for (const target of targets) {
        const url = new URL(target, origin + path);
        if (url.origin !== origin) continue;
        const destination = pages.get(url.pathname);
        if (!destination && !assets.has(url.pathname)) {
          failures.push(`${path} links to missing ${target}`);
        } else if (url.hash && destination && !destination.ids.has(decodeURIComponent(url.hash.slice(1)))) {
          failures.push(`${path} links to missing fragment ${target}`);
        }
      }
    }
  }

  if (failures.length) throw new Error(`HTML validation failed:\n${failures.join('\n')}`);
}
