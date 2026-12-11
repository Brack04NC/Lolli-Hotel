function searchTerms(value) {
  return value.toLowerCase().replaceAll('ё', 'е').normalize('NFD')
    .replace(/(\p{Script=Latin})\p{M}+/gu, '$1').normalize('NFC')
    .match(/[\p{L}\p{N}]+/gu) ?? [];
}

function installDroneSearch(search) {
  const form = search.querySelector('form');
  const input = form.querySelector('input');
  const status = search.querySelector('[role="status"]');
  const results = search.querySelector('ul');
  let index;
  let pending;
  let revision = 0;

  function loadIndex() {
    index ??= fetch(search.dataset.droneSearch).then(response => {
      if (!response.ok) throw new Error('Search index unavailable');
      return response.json();
    }).then(entries => entries.map(({ title, href, description, text }) => ({
      title, href,
      heading: searchTerms(title).join(' '),
      summary: searchTerms(description).join(' '),
      content: searchTerms(text).join(' '),
    }))).catch(error => {
      index = undefined;
      throw error;
    });
    return index;
  }

  async function update() {
    clearTimeout(pending);
    const request = ++revision;
    const terms = searchTerms(input.value);
    results.replaceChildren();
    results.hidden = true;
    status.textContent = '';
    if (!terms.length) return;

    status.textContent = status.dataset.loading;
    try {
      const entries = await loadIndex();
      if (request !== revision) return;
      const matches = entries.map(({ heading, summary, content, ...entry }) => {
        const weights = terms.map(term => heading.includes(term) ? 5 : summary.includes(term) ? 3 : content.includes(term) ? 1 : 0);
        const rank = weights.includes(0) ? 0
          : weights.reduce((sum, weight) => sum + weight, 0) + (heading.includes(terms.join(' ')) ? 5 : 0);
        return { ...entry, rank };
      }).filter(entry => entry.rank > 0).sort((a, b) => b.rank - a.rank);

      for (const { href, title } of matches) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = href;
        link.textContent = title;
        item.append(link);
        results.append(item);
      }
      results.hidden = !matches.length;
      status.textContent = matches.length ? status.dataset.count.replace('{count}', matches.length) : status.dataset.empty;
    } catch {
      if (request === revision) status.textContent = status.dataset.error;
    }
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
  });
  input.addEventListener('input', () => {
    revision += 1;
    clearTimeout(pending);
    if (!input.value.trim()) update();
    else pending = setTimeout(update, 160);
  });
  search.hidden = false;
}

const droneSearch = document.querySelector('[data-drone-search]');
if (droneSearch) installDroneSearch(droneSearch);
