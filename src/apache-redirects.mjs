import { legacyAliases, legacyTarget, paths } from './routes.mjs';
import { securityHeaders } from './headers.mjs';

const languages = Object.keys(paths);
const redirectOrigin = 'https://www.lollihotel.it';
const withoutParameter = name => `(?:(?!${name}(?:=|&|$))[^&]*&)*`;
const pageIdCondition = `RewriteCond %{QUERY_STRING} ^${withoutParameter('page_id')}page_id=4187(?:&|$)`;
const languageCondition = language => `RewriteCond %{QUERY_STRING} ^${withoutParameter('lang')}lang=(?i:${language})(?:&|$)`;

function routePattern(path) {
  const slug = path.slice(1, -1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return slug ? `^${slug}/?$` : '^$';
}

function target(path, query) {
  return legacyTarget(new URL(path + '?' + query, redirectOrigin));
}

function destinations(path, fallback, query = '') {
  const localized = languages.map(language =>
    `E=LOLLI_${language.toUpperCase()}:${target(path, query + 'lang=' + language)}`);
  const flags = [`E=LOLLI_TARGET:${fallback}`, ...localized];
  if (query) flags.push('E=LOLLI_OLD_PAGE:1');
  return `RewriteRule ${routePattern(path)} - [${flags.join(',')}]`;
}

function quoted(value) {
  return '"' + value.replaceAll('\\', '\\\\').replaceAll('"', '\\"') + '"';
}

export function apacheRedirects() {
  return [
    '# Lolli Palace Hotel | WordPress legacy redirects for Apache 2.4.',
    '<IfModule mod_headers.c>',
    ...Object.entries(securityHeaders).flatMap(([name, value]) => [
      `  Header onsuccess unset ${name}`,
      `  Header always set ${name} ${quoted(value)}`,
    ]),
    '</IfModule>',
    'DirectoryIndex index.html',
    'ErrorDocument 404 /404.html',
    ...languages.filter(language => language !== 'it').flatMap(language => [
      `<If "%{REQUEST_URI} =~ m#^/${language}(?:/|$)#">`,
      `  ErrorDocument 404 /${language}/404.html`,
      '</If>',
    ]),
    'RewriteEngine On',
    'RewriteRule ^api/enquiry/?$ api/enquiry.php [END]',
    'RewriteCond %{REQUEST_METHOD} !^(?:GET|HEAD)$',
    'RewriteRule ^ - [END]',
    '',
    '# Resolve a recognized legacy path, then let an explicit locale select its translated destination.',
    ...legacyAliases().map(({ path, target: destination }) => destinations(path, destination)),
    destinations('/', ''),
    pageIdCondition,
    destinations('/', target('/', 'page_id=4187'), 'page_id=4187&'),
    ...languages.flatMap(language => {
      const localized = `%{ENV:LOLLI_${language.toUpperCase()}}`;
      return [
        `RewriteCond ${localized} !^$`,
        languageCondition(language),
        `RewriteRule ^ - [E=LOLLI_TARGET:${localized}]`,
      ];
    }),
    'RewriteCond %{ENV:LOLLI_TARGET} ^$',
    'RewriteRule ^ - [END]',
    '',
    '# Remove routing parameters from legacy requests. Preserve campaign parameters.',
    'RewriteRule ^ - [E=LOLLI_QUERY:%{QUERY_STRING}]',
    'RewriteCond %{ENV:LOLLI_QUERY} ^((?:[^&]*&)*?)lang(?:=[^&]*)?(?:&|$)(.*)$',
    'RewriteRule ^ - [E=LOLLI_QUERY:%1%2]',
    'RewriteCond %{ENV:LOLLI_OLD_PAGE} =1',
    'RewriteCond %{ENV:LOLLI_QUERY} ^((?:[^&]*&)*?)page_id=4187(?:&|$)(.*)$',
    'RewriteRule ^ - [E=LOLLI_QUERY:%1%2]',
    'RewriteCond expr "%{REQUEST_URI} == reqenv(\'LOLLI_TARGET\') && %{QUERY_STRING} == reqenv(\'LOLLI_QUERY\')"',
    'RewriteRule ^ - [END]',
    'RewriteCond %{ENV:LOLLI_QUERY} ^(.*?[^&])&*$',
    'RewriteRule ^ %{ENV:LOLLI_TARGET}?%1 [R=301,END,NE]',
    'RewriteRule ^ %{ENV:LOLLI_TARGET} [R=301,END,QSD]',
    '',
  ].join('\n');
}
