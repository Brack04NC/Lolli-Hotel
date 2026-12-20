import { locales, pageText } from './content.mjs';
import { detailPages, roomPages } from './detail-content.mjs';
import { renderDroneReviews } from './drone-reviews.mjs';
import { experienceCopy } from './experiences-content.mjs';
import { experiencePhotos } from './experience-photos.mjs';
import { guidePhotos } from './guide-photos.mjs';
import { details, hotel } from './hotel.mjs';
import { solarium } from './proposals.mjs';

const copy = {
  it: {
    archive: 'Fotografia d’epoca pubblicata dal Lolli Palace Hotel',
    archiveAlt: 'Un gruppo di persone in posa all’aperto in una foto d’epoca',
    history: 'La storia del palazzo',
    terrace: 'Sanremo dalla terrazza',
    family: 'Sanremo in famiglia',
    offers: 'Chiedi alla reception quali offerte sono disponibili per le tue date.',
    offerLink: 'Esplora le offerte',
    services: 'Tutti i servizi',
    dates: 'Scegli le date',
  },
  en: {
    archive: 'Archival photograph published by Lolli Palace Hotel',
    archiveAlt: 'An archival portrait of a group posing outdoors',
    history: 'The story of the palazzo',
    terrace: 'Sanremo from the terrace',
    family: 'Sanremo with the family',
    offers: 'Ask reception which offers are available for your dates.',
    offerLink: 'Explore the offers',
    services: 'All hotel services',
    dates: 'Choose your dates',
  },
  fr: {
    archive: 'Photographie d’époque publiée par le Lolli Palace Hotel',
    archiveAlt: 'Portrait d’époque d’un groupe de personnes posant en plein air',
    history: 'L’histoire du palais',
    terrace: 'Sanremo depuis la terrasse',
    family: 'Sanremo en famille',
    offers: 'Demandez à la réception quelles offres sont disponibles à vos dates.',
    offerLink: 'Voir les offres',
    services: 'Tous les services',
    dates: 'Choisir vos dates',
  },
  ru: {
    archive: 'Архивная фотография, опубликованная отелем Lolli Palace',
    archiveAlt: 'Групповой портрет на открытом воздухе на архивной фотографии',
    history: 'История дворца',
    terrace: 'Сан-Ремо с террасы',
    family: 'Семейный отдых в Сан-Ремо',
    offers: 'Уточните на стойке регистрации, какие предложения действуют на ваши даты.',
    offerLink: 'Посмотреть предложения',
    services: 'Все услуги отеля',
    dates: 'Выбрать даты',
  },
};

function escape(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export function renderMayfairContent(language, m, routes, { roomPhoto, link }) {
  const c = copy[language];
  const t = locales[language];
  const l = pageText[language];
  const guides = detailPages[language];
  const experiences = experienceCopy[language].pages;
  const rooms = t.rooms.items.map(({ name }, index) => ({ name, index, href: routes[roomPages[index]] }));
  const [front, partial, side, economy, family] = details[language].roomFacts;
  const facts = [[front[0], front[2]], partial, [side[1]], economy, family.slice(0, 2)];
  const image = (photo, sizes) => m.image(photo, { alt: photo.alt[language], sizes });

  return `<div class="mayfair-chapters">
  <section class="mayfair-section mayfair-palazzo" id="hotel" aria-labelledby="hotel-title">
    <div class="mayfair-wrap mayfair-grid">
      <div class="mayfair-palazzo-copy mayfair-copy">
        <p class="mayfair-kicker">${escape(t.hotel.eyebrow)}</p>
        <h2 id="hotel-title">Palazzo Riviera</h2>
        <p>${escape(guides.history.sections[0].paragraphs[0])}</p>
        ${link(routes.history, c.history)}
      </div>
      <figure class="mayfair-facade">
        ${m.image({ file: 'hotel.webp' }, { alt: l.photos.hotel, sizes: '(min-width: 900px) 57vw, 90vw' })}
      </figure>
      <figure class="mayfair-archive">
        ${m.image(guidePhotos.history, { alt: c.archiveAlt, sizes: '(min-width: 900px) 17vw, 42vw' })}
        <figcaption>${escape(c.archive)}</figcaption>
      </figure>
    </div>
  </section>
  <section class="mayfair-section mayfair-rooms" id="rooms" aria-labelledby="rooms-title">
    <div class="mayfair-wrap">
      <div class="mayfair-section-head">
        <h2 id="rooms-title">${escape(t.rooms.eyebrow)}</h2>
        ${link(routes.rooms, t.rooms.link)}
      </div>
      <div class="mayfair-grid mayfair-room-picker" data-drone-room-picker>
        <nav class="drone-room-options" aria-labelledby="rooms-title">
          <ul>${rooms.map(({ name, index, href }) =>
            `<li><a id="drone-room-option-${index}" href="${escape(href)}">${escape(name)}</a></li>`).join('')}</ul>
        </nav>
        ${rooms.map(({ name, index, href }) => `<article id="drone-room-panel-${index}" class="drone-room-panel"${index ? ' hidden' : ''}>
          ${roomPhoto(index)}
          <div class="mayfair-room-detail">
            <h3>${escape(name)}</h3>
            <ul class="mayfair-room-facts">${facts[index].map(fact => `<li>${escape(fact)}</li>`).join('')}</ul>
            ${link(href, l.roomDetails)}
          </div>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>
  <section class="mayfair-section mayfair-terrace" aria-labelledby="mayfair-terrace-title">
    <div class="mayfair-wrap mayfair-grid">
      <h2 id="mayfair-terrace-title">${escape(c.terrace)}</h2>
      <div class="mayfair-terrace-copy mayfair-copy">
        <p>${escape(experiences.solarium.lead)}</p>
        ${link(routes.solarium, experiences.solarium.nav)}
      </div>
      <figure class="mayfair-terrace-image">
        ${image(solarium, '(min-width: 1480px) 1312px, 90vw')}
      </figure>
    </div>
  </section>
  <section class="mayfair-section mayfair-dining" id="dining" aria-labelledby="dining-title">
    <div class="mayfair-wrap mayfair-grid">
      <div class="mayfair-dining-copy mayfair-copy">
        <h2 id="dining-title">${escape(t.dining.eyebrow)}</h2>
        <p>${escape(experiences.restaurant.lead)}</p>
        <ul class="mayfair-dining-links">
          <li>${link(routes.restaurant, l.diningDetails)}</li>
          <li>${link(routes.menu, guides.menu.title)}</li>
          <li>${link(routes.breakfast, experiences.breakfast.nav)}</li>
        </ul>
      </div>
      <figure class="mayfair-dining-image">
        ${image(experiencePhotos.restaurant[0], '(min-width: 900px) 54vw, 90vw')}
      </figure>
    </div>
  </section>
  <section class="mayfair-section mayfair-experiences" id="esperienze" aria-label="${escape(experienceCopy[language].directoryTitle)}">
    <div class="mayfair-wrap mayfair-grid">
      <article class="mayfair-family">
        <figure>${image(guidePhotos.cycling, '(min-width: 900px) 54vw, 90vw')}</figure>
        <div class="mayfair-copy">
          <h2>${escape(c.family)}</h2>
          <p>${escape(experiences.family.lead)}</p>
          ${link(routes.family, experiences.family.title)}
        </div>
      </article>
      <div class="mayfair-experience-notes">
        <article class="mayfair-copy">
          <h2>${escape(experiences.offers.title)}</h2>
          <p>${escape(c.offers)}</p>
          ${link(routes.offers, c.offerLink)}
        </article>
        <article class="mayfair-copy">
          <h2>${escape(l.services)}</h2>
          <p>${escape(guides.services.intro)}</p>
          ${link(routes.services, c.services)}
        </article>
      </div>
    </div>
  </section>
  ${renderDroneReviews(language, { auto: true })}
  <section class="mayfair-section mayfair-location" id="location" aria-labelledby="location-title">
    <div class="mayfair-wrap mayfair-grid">
      <div class="mayfair-location-copy mayfair-copy">
        <h2 id="location-title">${escape(t.location.title)}</h2>
        <p>${escape(t.location.description)}</p>
        <address>${escape(hotel.address)}<br>${escape(l.city)}</address>
        <div class="mayfair-location-contacts">
          <a href="tel:${hotel.tel}">${escape(hotel.phone)}</a>
          <a href="mailto:${hotel.email}">${escape(hotel.email)}</a>
        </div>
        <div class="mayfair-location-actions">
          ${link('#availability', c.dates, 'button')}
          ${link(routes.location, l.locationDetails)}
        </div>
      </div>
      <figure class="mayfair-map">
        ${m.image({ file: 'sanremo-map.webp' }, { alt: l.mapAlt, sizes: '(min-width: 900px) 55vw, 90vw' })}
        <figcaption>© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></figcaption>
      </figure>
    </div>
  </section>
  </div>`;
}
