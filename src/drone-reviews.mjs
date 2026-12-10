import { currentGuestReviews } from './drone-review-data.mjs';

const copy = {
  it: {
    heading: 'Le recensioni su Tripadvisor',
    all: 'Tutte le recensioni su Tripadvisor',
    selection: 'Questi estratti sono stati scelti tra le recensioni favorevoli pubblicate su Tripadvisor. La selezione si basa sui testi pubblici, senza confronto con le prenotazioni dell’hotel.',
    language: 'Lingua originale', translation: 'Traduzione automatica', original: 'Mostra l’estratto originale',
    hideOriginal: 'Nascondi l’estratto originale',
    previous: 'Recensione precedente', next: 'Recensione successiva',
    pause: 'Pausa', play: 'Riprendi', position: 'Recensione {current} di {total}',
  },
  en: {
    heading: 'Reviews on Tripadvisor',
    all: 'All reviews on Tripadvisor',
    selection: 'These excerpts were selected from positive reviews on Tripadvisor. The selection is based on the published reviews, without matching authors to hotel booking records.',
    language: 'Original language', translation: 'Machine translation', original: 'Show the original excerpt',
    hideOriginal: 'Hide the original excerpt',
    previous: 'Previous review', next: 'Next review',
    pause: 'Pause', play: 'Resume', position: 'Review {current} of {total}',
  },
  fr: {
    heading: 'Les avis sur Tripadvisor',
    all: 'Tous les avis sur Tripadvisor',
    selection: 'Ces extraits proviennent d’une sélection d’avis favorables publiés sur Tripadvisor, sans rapprochement avec les réservations de l’hôtel.',
    language: 'Langue d’origine', translation: 'Traduction automatique', original: 'Afficher l’extrait original',
    hideOriginal: 'Masquer l’extrait original',
    previous: 'Avis précédent', next: 'Avis suivant',
    pause: 'Pause', play: 'Reprendre', position: 'Avis {current} sur {total}',
  },
  ru: {
    heading: 'Отзывы на Tripadvisor',
    all: 'Все отзывы на Tripadvisor',
    selection: 'Мы выбрали отрывки из положительных отзывов на Tripadvisor по опубликованным текстам, без сверки с данными о бронированиях отеля.',
    language: 'Язык оригинала', translation: 'Автоматический перевод', original: 'Показать отрывок в оригинале',
    hideOriginal: 'Скрыть отрывок в оригинале',
    previous: 'Предыдущий отзыв', next: 'Следующий отзыв',
    pause: 'Пауза', play: 'Продолжить', position: 'Отзыв {current} из {total}',
  },
};

function escape(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function renderCard(review, language, labels, languageNames, dates) {
  const { author, original, originalLanguage, translations, source, url, date } = review;
  const translated = language !== originalLanguage;
  const quote = translated ? translations[language] : original;
  if (!quote) throw new Error(`Missing ${language} review translation for ${url}`);
  const dateMarkup = date ? ` · <time datetime="${date}">${dates.format(new Date(date))}</time>` : '';
  return `<li class="drone-review-card">
    <div class="drone-review-meta">
      <div>
        <p class="drone-review-author">${escape(author)}</p>
        <p class="drone-review-source"><a href="${escape(url)}">${escape(source)}</a>${dateMarkup}</p>
      </div>
      <p class="drone-review-language">${labels.language}<strong>${escape(languageNames.of(originalLanguage))}</strong></p>
    </div>
    ${translated ? `<p class="drone-review-translation">${labels.translation}</p>` : ''}
    <blockquote cite="${escape(url)}"><p><q>${escape(quote)}</q></p></blockquote>
    ${translated ? `<details class="drone-review-original">
      <summary><span>${labels.original}</span><span>${labels.hideOriginal}</span></summary>
      <p lang="${originalLanguage}"><q>${escape(original)}</q></p>
    </details>` : ''}
  </li>`;
}

export function renderDroneReviews(language, googleReviews, googleLabel) {
  const labels = copy[language];
  const guestReviews = currentGuestReviews();
  const sourceUrl = 'https://www.tripadvisor.it/Hotel_Review-g194900-d250480-Reviews-Lolli_Palace_Hotel-Sanremo_Italian_Riviera_Liguria.html';
  const sourceLink = `<a class="text-link" href="${escape(sourceUrl)}">${labels.all}</a>`;
  if (!guestReviews.length) {
    return `<section class="section"><div class="wrap"><h2>${labels.heading}</h2>${sourceLink}</div></section>`;
  }
  const languageNames = new Intl.DisplayNames(language, { type: 'language' });
  const dates = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  return `<section class="section drone-reviews" data-drone-reviews aria-labelledby="drone-reviews-title">
    <div class="wrap">
      <div class="drone-review-intro">
        <h2 id="drone-reviews-title">${labels.heading}</h2>
        <p>${labels.selection}</p>
        ${sourceLink}
      </div>
      <ul class="drone-review-track" id="drone-review-track" data-drone-review-track tabindex="0" role="list" aria-labelledby="drone-reviews-title">
        ${guestReviews.map(review => renderCard(review, language, labels, languageNames, dates)).join('\n      ')}
      </ul>
      <div class="drone-review-controls" data-drone-review-controls hidden>
        <button type="button" data-drone-review-prev aria-controls="drone-review-track" aria-label="${labels.previous}">←</button>
        <span data-drone-review-position>1 / ${guestReviews.length}</span>
        <button type="button" data-drone-review-next aria-controls="drone-review-track" aria-label="${labels.next}">→</button>
        <button type="button" data-drone-review-pause data-label-play="${labels.play}" data-label-pause="${labels.pause}" aria-controls="drone-review-track">${labels.pause}</button>
        <span class="visually-hidden" role="status" data-drone-review-status="${labels.position}"></span>
      </div>
      <a class="text-link drone-review-all" href="${escape(googleReviews)}">${escape(googleLabel)}</a>
    </div>
  </section>`;
}
