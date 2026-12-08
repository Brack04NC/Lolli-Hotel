const navigationLabels = {
  it: { name: 'Confronto delle proposte', back: 'Tutte le proposte' },
  en: { name: 'Design proposal comparison', back: 'All proposals' },
  fr: { name: 'Comparaison des propositions', back: 'Toutes les propositions' },
  ru: { name: 'Сравнение вариантов дизайна', back: 'Все варианты' },
};

function escape(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function renderReview(m, themes) {
  const cards = themes.map(theme => `<article class="review-card" data-theme="${escape(theme.key)}">
      <div class="review-card-photo">${m.image(theme.hero, { alt: theme.hero.alt.it, sizes: '(min-width: 900px) 30vw, 92vw' })}</div>
      <div class="review-card-content">
        <h2>${escape(theme.name)}</h2>
        <p>${escape(theme.description)}</p>
        <ul class="review-palette" aria-label="Palette colori">${theme.palette.map(color => `<li><span aria-hidden="true"></span>${escape(color.toUpperCase())}</li>`).join('')}</ul>
        <a class="review-card-action" href="/proposte/${encodeURIComponent(theme.key)}/">Esplora ${escape(theme.name)} <span aria-hidden="true">→</span></a>
      </div>
    </article>`).join('\n    ');

  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <meta name="theme-color" content="#f5f2ea">
  <title>Confronto delle proposte | Lolli Palace Hotel</title>
  <link rel="icon" href="${m.url('/mark.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${m.url('/themes/review.css')}">
</head>
<body class="review-hub">
  <header class="review-top review-wrap">
    <p class="review-brand">Lolli Palace Hotel <span>Sanremo</span></p>
    <a class="review-baseline" href="/">Versione di partenza</a>
  </header>
  <main class="review-wrap">
    <div class="review-intro">
      <h1>Confronta le proposte</h1>
      <p>Apri una proposta per valutare la resa su mobile, le fotografie e il percorso di prenotazione.</p>
    </div>
    <div class="review-grid">
      ${cards}
    </div>
  </main>
</body>
</html>`;
}

export function renderReviewBar(theme, links, language) {
  const labels = navigationLabels[language] ?? navigationLabels.it;
  return `<nav class="review-bar" aria-label="${escape(labels.name)}" data-theme="${escape(theme.key)}">
  <div class="review-bar-inner">
    <a class="review-back" href="/proposte/" hreflang="it"><span aria-hidden="true">←</span> ${escape(labels.back)}</a>
    <ul class="review-bar-variants">${links.map(({ name, href, current }) => `<li><a href="${escape(href)}"${current ? ' aria-current="page"' : ''}>${escape(name)}</a></li>`).join('')}</ul>
  </div>
</nav>`;
}
