import { currentGuestReviews, guestReviewSources } from './drone-review-data.mjs';

const copy = {
  it: {
    heading: 'Le recensioni degli ospiti',
    all: 'Tutte le recensioni su {source}',
    sources: 'Siti delle recensioni',
    selection: 'Una selezione di estratti e sintesi da recensioni favorevoli. L’hotel non ha confrontato gli autori con i propri dati di prenotazione.',
    summary: 'Sintesi della recensione',
    language: 'Lingua originale', translation: 'Traduzione automatica', original: 'Mostra l’estratto originale',
    hideOriginal: 'Nascondi l’estratto originale',
    previous: 'Recensione precedente', next: 'Recensione successiva',
    pause: 'Pausa', play: 'Riprendi', position: 'Recensione {current} di {total}', fiveStars: '5 stelle su 5',
  },
  en: {
    heading: 'Guest reviews',
    all: 'All reviews on {source}',
    sources: 'Review sites',
    selection: 'Selected excerpts and summaries of positive reviews. The hotel has not matched reviewers to its booking records.',
    summary: 'Review summary',
    language: 'Original language', translation: 'Machine translation', original: 'Show the original excerpt',
    hideOriginal: 'Hide the original excerpt',
    previous: 'Previous review', next: 'Next review',
    pause: 'Pause', play: 'Resume', position: 'Review {current} of {total}', fiveStars: '5 out of 5 stars',
  },
  fr: {
    heading: 'Les avis des clients',
    all: 'Tous les avis sur {source}',
    sources: 'Sites d’avis',
    selection: 'Une sélection d’extraits et de résumés d’avis favorables. L’hôtel n’a pas rapproché les auteurs de ses données de réservation.',
    summary: 'Résumé de l’avis',
    language: 'Langue d’origine', translation: 'Traduction automatique', original: 'Afficher l’extrait original',
    hideOriginal: 'Masquer l’extrait original',
    previous: 'Avis précédent', next: 'Avis suivant',
    pause: 'Pause', play: 'Reprendre', position: 'Avis {current} sur {total}', fiveStars: '5 étoiles sur 5',
  },
  ru: {
    heading: 'Отзывы гостей',
    all: 'Все отзывы на {source}',
    sources: 'Сайты с отзывами',
    selection: 'Подборка цитат и кратких пересказов положительных отзывов. Отель не сверял данные авторов с записями о бронировании.',
    summary: 'Краткий пересказ отзыва',
    language: 'Язык оригинала', translation: 'Автоматический перевод', original: 'Показать отрывок в оригинале',
    hideOriginal: 'Скрыть отрывок в оригинале',
    previous: 'Предыдущий отзыв', next: 'Следующий отзыв',
    pause: 'Пауза', play: 'Продолжить', position: 'Отзыв {current} из {total}', fiveStars: '5 звёзд из 5',
  },
};

function escape(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function renderCard(review, language, labels, languageNames, dates, showRating) {
  const { author, original, originalLanguage, translations, summaries, source, url, date } = review;
  const translated = !summaries && language !== originalLanguage;
  const text = summaries ? summaries[language] : translated ? translations[language] : original;
  if (!text) throw new Error(`Missing ${language} review text for ${url}`);
  const dateMarkup = date ? ` · <time datetime="${date}">${dates.format(new Date(date))}</time>` : '';
  const stars = showRating && review.rating === 5
    ? `\n    <p class="drone-review-rating" role="img" aria-label="${labels.fiveStars}"><span aria-hidden="true">★★★★★</span></p>`
    : '';
  return `<li class="drone-review-card">${stars}
    <div class="drone-review-meta">
      <div>
        <p class="drone-review-author">${escape(author)}</p>
        <p class="drone-review-source"><a href="${escape(url)}">${escape(source)}</a>${dateMarkup}</p>
      </div>
      <p class="drone-review-language">${labels.language}<strong>${escape(languageNames.of(originalLanguage))}</strong></p>
    </div>
    ${summaries ? `<p class="drone-review-translation">${labels.summary}</p>
    <p class="drone-review-summary">${escape(text)}</p>` : `${translated ? `<p class="drone-review-translation">${labels.translation}</p>` : ''}
    <blockquote cite="${escape(url)}"><p><q>${escape(text)}</q></p></blockquote>`}
    ${translated ? `<details class="drone-review-original">
      <summary><span>${labels.original}</span><span>${labels.hideOriginal}</span></summary>
      <p lang="${originalLanguage}"><q>${escape(original)}</q></p>
    </details>` : ''}
  </li>`;
}

export function renderDroneReviews(language, { auto = false } = {}) {
  const labels = copy[language];
  const guestReviews = currentGuestReviews();
  const firstFiveStarReview = auto ? guestReviews.findIndex(review => review.rating === 5) : -1;
  if (firstFiveStarReview > 0) guestReviews.unshift(guestReviews.splice(firstFiveStarReview, 1)[0]);
  const sourceLinks = `<ul class="drone-review-sources" aria-label="${labels.sources}">
    ${Object.entries(guestReviewSources).map(([source, href]) =>
      `<li><a href="${escape(href)}" aria-label="${escape(labels.all.replace('{source}', source))}">${escape(source)}</a></li>`).join('')}
  </ul>`;
  if (!guestReviews.length) {
    return `<section class="section"><div class="wrap"><h2>${labels.heading}</h2>${sourceLinks}</div></section>`;
  }
  const languageNames = new Intl.DisplayNames(language, { type: 'language' });
  const dates = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const track = `<ul class="drone-review-track" id="drone-review-track" data-drone-review-track${auto ? '' : ' tabindex="0"'} role="list" aria-labelledby="drone-reviews-title">
        ${guestReviews.map(review => renderCard(review, language, labels, languageNames, dates, auto)).join('\n      ')}
      </ul>`;
  const reviewList = auto ? `<div class="drone-review-viewport" data-drone-review-viewport role="group" aria-labelledby="drone-reviews-title">
        ${track}
      </div>` : track;
  const status = `<span class="visually-hidden" role="status" data-drone-review-status="${labels.position}"></span>`;
  const controls = auto ? status : `<div class="drone-review-controls" data-drone-review-controls hidden>
        <button type="button" data-drone-review-prev aria-controls="drone-review-track" aria-label="${labels.previous}">←</button>
        <span data-drone-review-position>1 / ${guestReviews.length}</span>
        <button type="button" data-drone-review-next aria-controls="drone-review-track" aria-label="${labels.next}">→</button>
        <button type="button" data-drone-review-pause data-label-play="${labels.play}" data-label-pause="${labels.pause}" aria-controls="drone-review-track">${labels.pause}</button>
        ${status}
      </div>`;
  return `<section class="section drone-reviews" data-drone-reviews${auto ? ' data-drone-reviews-auto' : ''} aria-labelledby="drone-reviews-title">
    <div class="wrap">
      <div class="drone-review-intro">
        <h2 id="drone-reviews-title">${labels.heading}</h2>
        <p>${labels.selection}</p>
        ${sourceLinks}
      </div>
      ${reviewList}
      ${controls}
    </div>
  </section>`;
}
