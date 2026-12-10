import { droneDesktopPath, droneProposal, proposalPath } from './proposals.mjs';
import { hotel } from './hotel.mjs';
import { legalPages } from './legal.mjs';
import { paths, routeFor } from './routes.mjs';
import { renderSocialLinks } from './social-links.mjs';

const navigationLabels = {
  it: { name: 'Confronto delle proposte', change: 'Cambia proposta', back: 'Tutte le proposte', previous: 'Proposta precedente', next: 'Proposta successiva' },
  en: { name: 'Design proposal comparison', change: 'Switch proposal', back: 'All proposals', previous: 'Previous proposal', next: 'Next proposal' },
  fr: { name: 'Comparaison des propositions', change: 'Changer de proposition', back: 'Toutes les propositions', previous: 'Proposition précédente', next: 'Proposition suivante' },
  ru: { name: 'Сравнение вариантов дизайна', change: 'Сменить вариант', back: 'Все варианты', previous: 'Предыдущий вариант', next: 'Следующий вариант' },
};

const droneDesktopLabels = {
  it: { archive: 'Versione desktop precedente', current: 'Versione attuale di Arrivo dal mare' },
  en: { archive: 'Previous desktop version', current: 'Current From the Sea version' },
  fr: { archive: 'Version précédente pour ordinateur', current: 'Version actuelle de l’arrivée par la mer' },
  ru: { archive: 'Предыдущая версия для компьютеров', current: 'Текущая версия «С моря»' },
};

export function droneDesktopLink(language, desktopArchive) {
  const home = routeFor(language, 'home');
  return desktopArchive
    ? { href: proposalPath(droneProposal, home), label: droneDesktopLabels[language].current }
    : { href: droneDesktopPath + home, label: droneDesktopLabels[language].archive };
}

export function reviewNavigationLabel(language) {
  return (navigationLabels[language] ?? navigationLabels.it).change;
}

function escape(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function chevron(direction) {
  const points = direction === 'previous' ? '10 3 5 8 10 13' : '6 3 11 8 6 13';
  return `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="${points}"/></svg>`;
}

export function renderReview(m, themes) {
  const cards = themes.map((theme, index) => `<article class="review-card" data-theme="${escape(theme.key)}">
      <div class="review-card-photo">${m.image(theme.hero, { alt: theme.hero.alt.it, sizes: '(min-width: 1000px) 29vw, (min-width: 650px) 44vw, 83vw', eager: index === 0 })}</div>
      <div class="review-card-content">
        <h2>${escape(theme.name)}</h2>
        <p>${escape(theme.description)}</p>
        <ul class="review-palette" aria-label="Palette colori">${theme.palette.map(color => `<li><span aria-hidden="true"></span>${escape(color.toUpperCase())}</li>`).join('')}</ul>
        <div class="review-card-links">
          <a class="review-card-action" href="${escape(proposalPath(theme, '/'))}">Esplora ${escape(theme.name)} <span aria-hidden="true">→</span></a>
          ${theme === droneProposal ? `<a class="review-card-archive" href="${droneDesktopPath}/">Versione desktop precedente</a>` : ''}
        </div>
      </div>
    </article>`).join('\n    ');

  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="robots" content="noindex,nofollow">
  <meta name="theme-color" content="#f5f2ea">
  <title>Confronto delle proposte | Lolli Palace Hotel</title>
  <meta name="description" content="Confronta le cinque proposte per il sito del Lolli Palace Hotel di Sanremo e apri le anteprime in quattro lingue.">
  <link rel="icon" href="${m.url('/mark.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${m.url('/themes/review.css')}">
  <script src="${m.url('/themes/review.js')}" defer></script>
</head>
<body class="review-hub">
  <header class="review-top review-wrap">
    <p class="review-brand">Lolli Palace Hotel <span>Sanremo</span></p>
  </header>
  <main class="review-wrap">
    <div class="review-intro">
      <div>
        <h1>Confronta le proposte</h1>
        <p>Scorri le proposte e apri quella che vuoi esplorare.</p>
      </div>
      <div class="review-carousel-controls" data-carousel-controls hidden>
        <button type="button" class="review-arrow" data-carousel-step="-1" aria-controls="review-slides" aria-label="${navigationLabels.it.previous}">${chevron('previous')}</button>
        <p class="review-carousel-position" role="status" aria-atomic="true"><span class="review-visually-hidden">Proposte visibili </span><span data-carousel-position></span></p>
        <button type="button" class="review-arrow" data-carousel-step="1" aria-controls="review-slides" aria-label="${navigationLabels.it.next}">${chevron('next')}</button>
      </div>
    </div>
    <div id="review-slides" class="review-grid" data-carousel-track tabindex="0" role="region" aria-label="${navigationLabels.it.name}">
      ${cards}
    </div>
  </main>
  <footer class="review-wrap review-footer">
    <p>${escape(hotel.name)} · ${escape(hotel.legalName)} · P. IVA ${hotel.vat} · CIN ${hotel.cin} · CITR ${hotel.citr}</p>
    <nav class="review-policy-links" aria-label="Informazioni legali">
      <a href="${paths.it.legal}">${legalPages.it.title}</a>
      <a href="${paths.it.privacy}">Privacy</a>
      <a href="${paths.it.cookies}">Cookie</a>
    </nav>
    ${renderSocialLinks('it')}
  </footer>
</body>
</html>`;
}

export function renderReviewBar(theme, links, language) {
  const labels = navigationLabels[language] ?? navigationLabels.it;
  const index = Math.max(0, links.findIndex(link => link.current));
  const previous = links[(index - 1 + links.length) % links.length];
  const next = links[(index + 1) % links.length];
  const arrow = (direction, link) => `<a class="review-arrow" href="${escape(link.href)}" aria-label="${escape(`${labels[direction]} · ${link.name}`)}">${chevron(direction)}</a>`;

  return `<nav id="confronto" class="review-bar" aria-label="${escape(labels.name)}" data-theme="${escape(theme.key)}" tabindex="-1">
  <div class="review-bar-inner">
    <a class="review-back" href="/proposte/" hreflang="it" title="${escape(labels.back)}">
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><rect x="2" y="2" width="4" height="4"/><rect x="10" y="2" width="4" height="4"/><rect x="2" y="10" width="4" height="4"/><rect x="10" y="10" width="4" height="4"/></svg>
      <span>${escape(labels.back)}</span>
    </a>
    <div class="review-bar-slider">
      ${arrow('previous', previous)}
      <ul class="review-bar-variants" data-proposal-track>${links.map(({ name, href, current }) => `<li><a href="${escape(href)}"${current ? ' aria-current="page"' : ''}>${escape(name)}</a></li>`).join('')}</ul>
      ${arrow('next', next)}
    </div>
  </div>
</nav>`;
}
