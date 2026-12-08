import { parse } from 'parse5';

const linkAttributes = new Set(['href', 'src', 'action']);

function elements(root) {
  return [root, ...[...(root.childNodes ?? []), ...(root.content ? [root.content] : [])].flatMap(elements)];
}

export async function validateSite(documents, assets, origin) {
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
