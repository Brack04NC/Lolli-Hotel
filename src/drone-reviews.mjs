const source = 'https://www.hotelscombined.com/Hotel/Lolli_Palace_Hotel.htm';

const copy = {
  it: {
    heading: 'Cosa dicono gli ospiti',
    quote: ['Posizione perfetta, proprio di fronte alla spiaggia.', 'Ottimo soggiorno, personale molto cordiale.', 'Bella camera vista mare, spaziosa e pulita.'],
    credit: 'Estratti tradotti', previous: 'Recensione precedente', next: 'Recensione successiva',
    pause: 'Pausa', play: 'Riprendi',
  },
  en: {
    heading: 'What guests say',
    quote: ['Perfect location, across the street from the beach.', 'Great accommodation, staff very friendly.', 'Lovely spacious, clean room with sea-view.'],
    credit: 'Review excerpts', previous: 'Previous review', next: 'Next review',
    pause: 'Pause', play: 'Resume',
  },
  fr: {
    heading: 'Ce que disent nos hôtes',
    quote: ['Emplacement idéal, juste en face de la plage.', 'Très bon séjour, personnel très aimable.', 'Belle chambre avec vue sur la mer, spacieuse et propre.'],
    credit: 'Extraits traduits', previous: 'Avis précédent', next: 'Avis suivant',
    pause: 'Pause', play: 'Reprendre',
  },
  ru: {
    heading: 'Что говорят гости',
    quote: ['Идеальное расположение, прямо через дорогу от пляжа.', 'Отличное размещение, очень приветливый персонал.', 'Прекрасный просторный и чистый номер с видом на море.'],
    credit: 'Перевод отрывков', previous: 'Предыдущий отзыв', next: 'Следующий отзыв',
    pause: 'Пауза', play: 'Продолжить',
  },
};

export function renderDroneReviews(language, googleReviews, googleLabel) {
  const review = copy[language];
  return `<section class="section drone-reviews" data-drone-reviews aria-labelledby="drone-reviews-title">
    <div class="wrap">
      <h2 id="drone-reviews-title">${review.heading}</h2>
      <ul class="drone-review-track" id="drone-review-track" data-drone-review-track tabindex="0" role="list" aria-labelledby="drone-reviews-title">
        ${review.quote.map(quote => `<li><blockquote><p><q>${quote}</q></p></blockquote></li>`).join('')}
      </ul>
      <div class="drone-review-controls" data-drone-review-controls hidden>
        <button type="button" data-drone-review-prev aria-controls="drone-review-track" aria-label="${review.previous}">←</button>
        <span data-drone-review-position>1 / ${review.quote.length}</span>
        <button type="button" data-drone-review-next aria-controls="drone-review-track" aria-label="${review.next}">→</button>
        <button type="button" data-drone-review-pause data-label-play="${review.play}" data-label-pause="${review.pause}" aria-controls="drone-review-track">${review.pause}</button>
      </div>
      <p class="drone-review-source">${review.credit} · <a href="${source}">HotelsCombined</a></p>
      <a class="text-link" href="${googleReviews}">${googleLabel}</a>
    </div>
  </section>`;
}
