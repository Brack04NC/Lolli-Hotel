import { parse } from 'parse5';
import { archivePath, baselineProposal, droneProposal, droneVersionPaths, proposalPath, proposals } from './proposals.mjs';
import { paths } from './routes.mjs';

const linkAttributes = new Set(['href', 'src', 'action', 'poster', 'data-film-source', 'data-film-compact', 'data-drone-search', 'data-success-url']);

function elements(root) {
  return [root, ...[...(root.childNodes ?? []), ...(root.content ? [root.content] : [])].flatMap(elements)];
}

function attributes(node) {
  return Object.fromEntries((node?.attrs ?? []).map(({ name, value }) => [name, value]));
}

function textContent(node) {
  return (node.childNodes ?? []).map(child => child.value ?? '').join('').trim();
}

function visibleBreadcrumbs(nodes) {
  const nav = nodes.find(node => node.tagName === 'nav' && attributes(node).class === 'breadcrumbs');
  const list = nav?.childNodes.find(node => node.tagName === 'ol');
  return list?.childNodes.filter(node => node.tagName === 'li').map(node => {
    const item = node.childNodes.find(child => child.tagName === 'a' || attributes(child)['aria-current'] === 'page');
    const attr = attributes(item);
    return { name: item ? textContent(item) : '', href: attr.href, current: attr['aria-current'] === 'page' };
  });
}

function sitemapImages(main, photoAssets) {
  const images = new Set();

  function collect(node, galleryPhoto) {
    if (node.tagName === 'template' || node.tagName === 'dialog') return;
    const attr = attributes(node);
    if (attr['aria-hidden'] === 'true') return;

    if (node.tagName === 'img' && attr.alt?.trim()) {
      const photo = galleryPhoto ?? attr.src;
      if (photoAssets.has(photo)) images.add(photo);
    }
    // Gallery thumbnails link to the same photo at its full-size URL.
    if (attr['data-gallery-open'] && photoAssets.has(attr.href)) galleryPhoto = attr.href;
    for (const child of node.childNodes ?? []) collect(child, galleryPhoto);
  }

  collect(main);
  return [...images];
}

export async function validateSite(documents, assets, origin, { indexedPages, review, photoAssets }) {
  const failures = [];
  const pages = new Map();
  const indexMetadata = new Map();
  const imagesByPage = new Map();

  for (const [path, html] of documents) {
    const doc = parse(html, {
      onParseError: ({ code, startLine }) => failures.push(`${path}:${startLine} ${code}`),
    });
    const nodes = elements(doc).filter(node => node.tagName);
    const tags = nodes.map(node => ({ tagName: node.tagName, attr: attributes(node) }));
    const htmlNode = doc.childNodes.find(node => node.tagName === 'html');
    const { lang } = attributes(htmlNode);
    const head = htmlNode?.childNodes.find(node => node.tagName === 'head')?.childNodes ?? [];
    const headTags = head.map(node => ({ tagName: node.tagName, attr: attributes(node) }));
    const titles = head.filter(node => node.tagName === 'title').map(textContent);
    const descriptions = headTags.filter(({ tagName, attr }) => tagName === 'meta' && attr.name === 'description');
    if (!Object.hasOwn(paths, lang)) failures.push(`${path} has an unsupported HTML language`);
    if (titles.length !== 1 || !titles[0]) failures.push(`${path} must have one non-empty title`);
    if (descriptions.length !== 1 || !descriptions[0].attr.content?.trim()) {
      failures.push(`${path} must have one non-empty meta description`);
    }

    const ids = new Set();
    for (const { tagName, attr } of tags) {
      if (attr.id) {
        if (ids.has(attr.id)) failures.push(`${path} duplicate id ${attr.id}`);
        ids.add(attr.id);
      }
      if (tagName === 'img' && !Object.hasOwn(attr, 'alt')) failures.push(`${path} image without alt`);
    }
    if (tags.filter(tag => tag.tagName === 'h1').length !== 1) failures.push(`${path} must have one h1`);
    const footer = nodes.find(node => node.tagName === 'footer');
    const footerLinks = footer ? elements(footer).filter(node => node.tagName === 'a').map(node => attributes(node).href) : [];
    const theme = review && [...proposals, droneProposal].find(proposal =>
      path.startsWith(proposalPath(proposal, '/')) || path.startsWith(archivePath(proposal, '/')));
    const droneVersionPath = review && droneVersionPaths.find(prefix => path.startsWith(prefix + '/'));
    if (paths[lang]) {
      for (const page of ['legal', 'privacy', 'cookies']) {
        const target = droneVersionPath
          ? droneVersionPath + paths[lang][page]
          : proposalPath(theme || baselineProposal, paths[lang][page]);
        if (!footerLinks.includes(target)) failures.push(`${path} lacks the localized footer link to ${target}`);
      }
    }
    const canonicals = headTags.filter(({ tagName, attr }) => tagName === 'link' && attr.rel === 'canonical');
    const alternates = headTags.filter(({ tagName, attr }) => tagName === 'link' && attr.rel === 'alternate' && attr.hreflang);
    const robots = headTags.filter(({ tagName, attr }) => tagName === 'meta' && attr.name === 'robots');
    for (const { tagName, attr } of tags) {
      if (!['a', 'img', 'script', 'form', 'video', 'source'].includes(tagName)) continue;
      for (const name of linkAttributes) {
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
    const indexedInterior = Boolean(expected && path !== paths[lang]?.home);
    const breadcrumbs = visibleBreadcrumbs(nodes);
    if (breadcrumbs && (breadcrumbs.length < 2 || breadcrumbs.some(({ name, href, current }, index) => {
      const last = index === breadcrumbs.length - 1;
      return !name || current !== last || (last ? href !== undefined : !href?.startsWith('/'));
    }))) failures.push(`${path} has invalid breadcrumb navigation`);
    if (expected) {
      const main = nodes.find(node => node.tagName === 'main');
      if (main) imagesByPage.set(path, sitemapImages(main, photoAssets));
      for (const [field, value] of [['title', titles[0]], ['description', descriptions[0]?.attr.content]]) {
        if (!value) continue;
        const key = [lang, field, value.replace(/\s+/g, ' ').trim().toLowerCase()].join('\0');
        const originalPath = indexMetadata.get(key);
        if (originalPath) failures.push(`${path} duplicates the ${field} on ${originalPath}`);
        else indexMetadata.set(key, path);
      }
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
    let breadcrumbSchemas = 0;
    for (const node of nodes.filter(node => node.tagName === 'script' && attributes(node).type === 'application/ld+json')) {
      try {
        const data = JSON.parse(textContent(node));
        if (data?.['@type'] === 'Hotel' && data.url !== origin + path) {
          failures.push(`${path} Hotel JSON-LD URL does not match the page`);
        }
        if (data?.['@type'] === 'BreadcrumbList') {
          breadcrumbSchemas += 1;
          const items = data.itemListElement;
          if (data['@context'] !== 'https://schema.org' || !Array.isArray(items) || !breadcrumbs ||
            items.length !== breadcrumbs.length || items.some((item, index) => {
              const { href = path, name } = breadcrumbs[index];
              return item?.['@type'] !== 'ListItem' || item.name !== name || item.position !== index + 1 ||
                item.item !== origin + href || !indexedPages.has(href);
            })) failures.push(`${path} breadcrumb schema does not match the visible canonical trail`);
        }
      } catch {
        failures.push(`${path} has invalid JSON-LD syntax`);
      }
    }
    if (breadcrumbSchemas !== Number(indexedInterior)) {
      failures.push(`${path} must have ${Number(indexedInterior)} BreadcrumbList entries`);
    }

    pages.set(path, { tags, ids, lang });
  }

  for (const [path, alternates] of indexedPages) {
    const group = new Map(alternates);
    if (group.size !== Object.keys(paths).length + 1 || group.get('x-default') !== group.get('it') ||
      group.get(pages.get(path)?.lang) !== origin + path) {
      failures.push(`${path} has an incomplete language group or invalid self-reference`);
    }
    for (const [code, url] of group) {
      const target = url.startsWith(origin + '/') ? url.slice(origin.length) : '';
      const destination = pages.get(target);
      const reciprocal = new Map(indexedPages.get(target));
      if (!destination || destination.lang !== (code === 'x-default' ? 'it' : code) ||
        reciprocal.size !== group.size || [...group].some(([lang, href]) => reciprocal.get(lang) !== href)) {
        failures.push(`${path} has a missing or non-reciprocal alternate for ${code}: ${url}`);
      }
    }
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
  return imagesByPage;
}
