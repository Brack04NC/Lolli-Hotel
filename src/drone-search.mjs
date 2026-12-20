const copy = {
  it: {
    label: 'Cerca nel sito', submit: 'Cerca', loading: 'Ricerca in corso…',
    count: 'Risultati: {count}', empty: 'Nessun risultato. Prova con altre parole.',
    error: 'Ricerca temporaneamente non disponibile. Riprova.',
  },
  en: {
    label: 'Search the site', submit: 'Search', loading: 'Searching…',
    count: 'Results: {count}', empty: 'No results. Try different words.',
    error: 'Search is temporarily unavailable. Try again.',
  },
  fr: {
    label: 'Rechercher sur le site', submit: 'Rechercher', loading: 'Recherche en cours…',
    count: 'Résultats : {count}', empty: 'Aucun résultat. Essayez d’autres mots.',
    error: 'La recherche est temporairement indisponible. Réessayez.',
  },
  ru: {
    label: 'Поиск по сайту', submit: 'Найти', loading: 'Идёт поиск…',
    count: 'Результаты: {count}', empty: 'Ничего не найдено. Попробуйте другие слова.',
    error: 'Поиск временно недоступен. Попробуйте ещё раз.',
  },
};

export function droneSearchIndex(home) {
  return home + 'search-index.json';
}

export function droneSearchLabel(language) {
  return copy[language].label;
}

export function renderDroneSearchDisclosure(language, home) {
  const label = droneSearchLabel(language);
  return `<details class="standard-search" data-disclosure>
          <summary aria-label="${label}">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>
          </summary>
          <div class="standard-search-panel">${renderDroneSearch(language, home)}</div>
        </details>`;
}

export function renderDroneSearch(language, home) {
  const { label, submit, loading, count, empty, error } = copy[language];
  return `<div class="drone-search" data-drone-search="${droneSearchIndex(home)}" hidden>
    <form role="search" aria-label="${label}">
      <label for="drone-search-query">${label}</label>
      <div class="drone-search-controls">
        <input id="drone-search-query" type="search" enterkeyhint="search" autocomplete="off" maxlength="80">
        <button type="submit">${submit}</button>
      </div>
    </form>
    <p class="drone-search-status" role="status" data-loading="${loading}" data-count="${count}" data-empty="${empty}" data-error="${error}"></p>
    <ul class="drone-search-results" hidden></ul>
  </div>`;
}
