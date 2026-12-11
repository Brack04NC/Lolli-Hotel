import { locales, pageText } from './content.mjs';
import { detailPages, roomPages } from './detail-content.mjs';
import { renderDroneReviews } from './drone-reviews.mjs';
import { experienceCopy } from './experiences-content.mjs';
import { experiencePhotos } from './experience-photos.mjs';
import { guidePhotos } from './guide-photos.mjs';
import { details, hotel } from './hotel.mjs';
import { solarium } from './proposals.mjs';
import { heroPhotos } from './room-photos.mjs';

const copy = {
  it: {
    history: 'Palazzo Riviera, uno dei primi alberghi di Sanremo, fu trasformato in appartamenti. Andrea e Fiorenza Lolli lo hanno riaperto ai viaggiatori e i figli hanno proseguito il loro lavoro.',
    fullHistory: 'La storia del palazzo',
    parking: 'Parcheggio su prenotazione',
    allServices: 'Tutti i servizi',
    rooms: 'Camere e suite',
    churchView: 'Vista sulla Chiesa Russa',
    terrace: 'Sanremo dalla terrazza',
    terraceLink: 'Scopri il solarium',
    family: 'Sanremo in famiglia',
    familyText: 'Due camere da letto nella suite Chiesa Russa, un menù per bambini al Liberty e la pista ciclabile di fronte all’hotel.',
    offers: 'Offerte e soggiorni',
    offersText: 'Per le tue date, chiedi alla reception quali formule sono disponibili e a quali condizioni.',
    location: 'Nel cuore di Sanremo',
    dates: 'Scegli le date',
  },
  en: {
    history: 'Palazzo Riviera housed one of Sanremo’s first hotels before it was converted into apartments. Andrea and Fiorenza Lolli reopened it to travellers, and their children carried on their work.',
    fullHistory: 'The story of the palazzo',
    parking: 'Parking by reservation',
    allServices: 'All hotel services',
    rooms: 'Rooms and suites',
    churchView: 'View of the Russian Church',
    terrace: 'Sanremo from the terrace',
    terraceLink: 'Explore the sun terrace',
    family: 'Sanremo with the family',
    familyText: 'Two bedrooms in the Chiesa Russa suite, a children’s menu at Liberty Restaurant and a cycle path just across from the hotel.',
    offers: 'Offers and stays',
    offersText: 'Ask reception which offers are available for your dates and what conditions apply.',
    location: 'In the heart of Sanremo',
    dates: 'Choose your dates',
  },
  fr: {
    history: 'Le Palazzo Riviera a abrité l’un des premiers hôtels de Sanremo avant d’être transformé en appartements. Andrea et Fiorenza Lolli l’ont rouvert aux voyageurs, puis leurs enfants ont poursuivi leur travail.',
    fullHistory: 'L’histoire du palais',
    parking: 'Parking sur réservation',
    allServices: 'Tous les services',
    rooms: 'Chambres et suites',
    churchView: 'Vue sur l’église russe',
    terrace: 'Sanremo depuis la terrasse',
    terraceLink: 'Découvrir le solarium',
    family: 'Sanremo en famille',
    familyText: 'Deux chambres dans la suite Chiesa Russa, un menu enfants au restaurant Liberty et une piste cyclable juste en face de l’hôtel.',
    offers: 'Offres et séjours',
    offersText: 'Demandez à la réception quelles offres sont disponibles à vos dates et sous quelles conditions.',
    location: 'Au cœur de Sanremo',
    dates: 'Choisir vos dates',
  },
  ru: {
    history: 'Во дворце Palazzo Riviera располагалась одна из первых гостиниц Сан-Ремо, а позже здание разделили на квартиры. Андреа и Фьоренца Лолли вновь открыли дворец для путешественников, и их дети продолжили семейное дело.',
    fullHistory: 'История дворца',
    parking: 'Парковка по предварительному бронированию',
    allServices: 'Все услуги отеля',
    rooms: 'Номера и люксы',
    churchView: 'Вид на Русскую церковь',
    terrace: 'Сан-Ремо с террасы',
    terraceLink: 'Подробнее о террасе',
    family: 'Семейный отдых в Сан-Ремо',
    familyText: 'Две спальни в люксе «Chiesa Russa», детское меню в ресторане Liberty и велосипедная дорожка напротив отеля.',
    offers: 'Предложения отеля',
    offersText: 'Уточните на стойке регистрации, какие предложения действуют на ваши даты и каковы их условия.',
    location: 'В центре Сан-Ремо',
    dates: 'Выбрать даты',
  },
};

function escape(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export function renderDronePremiumContent(language, m, routes, { roomPhoto, link }) {
  const c = copy[language];
  const t = locales[language];
  const l = pageText[language];
  const experiences = experienceCopy[language].pages;
  const [front, partial, side, economy, family] = details[language].roomFacts;
  const roomFacts = [[front[0], front[2]], partial, [side[1]], economy, [family[0], family[1], c.churchView]];
  const roomItems = t.rooms.items.map(({ name }, index) => ({ name, index, href: routes[roomPages[index]] }));
  const figure = (photo, className = 'drone-chapter-image', sizes = '(min-width: 900px) 57vw, 90vw') =>
    `<figure class="${className}">${m.image(photo, { alt: photo.alt[language], sizes })}</figure>`;

  return `<section class="drone-chapter drone-heritage" id="hotel" aria-labelledby="hotel-title">
    <div class="drone-chapter-wrap drone-heritage-layout">
      <div class="drone-chapter-copy">
        <h2 id="hotel-title">Palazzo Riviera</h2>
        <p>${escape(c.history)}</p>
        <div class="drone-chapter-links">${link(routes.history, c.fullHistory)}</div>
        <ul class="drone-chapter-links drone-heritage-services">
          <li>${escape(c.parking)}</li>
          <li>${link(routes.solarium, experiences.solarium.eyebrow)}</li>
          <li>${link(routes.services, c.allServices)}</li>
        </ul>
      </div>
      <div class="drone-heritage-photos">
        ${figure(heroPhotos, 'drone-heritage-facade', '(min-width: 900px) 46vw, 74vw')}
        ${figure(guidePhotos.history, 'drone-heritage-archive', '(min-width: 900px) 17vw, 31vw')}
      </div>
    </div>
  </section>
  <section class="drone-chapter drone-rooms" id="rooms" aria-labelledby="rooms-title">
    <div class="drone-chapter-wrap">
      <div class="drone-rooms-heading">
        <h2 id="rooms-title">${escape(c.rooms)}</h2>
        ${link(routes.rooms, t.rooms.link)}
      </div>
      <div class="drone-room-layout" data-drone-room-picker>
        <nav class="drone-room-options" aria-labelledby="rooms-title">
          <ul>${roomItems.map(({ name, index, href }) =>
            `<li><a id="drone-room-option-${index}" href="${escape(href)}">${escape(name)}</a></li>`).join('')}</ul>
        </nav>
        ${roomItems.map(({ name, index, href }) => `<article id="drone-room-panel-${index}" class="drone-room-panel"${index ? ' hidden' : ''}>
          ${roomPhoto(index)}
          <div class="drone-room-info">
            <h3>${escape(name)}</h3>
            <ul class="drone-room-facts">${roomFacts[index].map(fact => `<li>${escape(fact)}</li>`).join('')}</ul>
            ${link(href, l.roomDetails)}
          </div>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>
  <section class="drone-chapter drone-terrace" aria-labelledby="drone-terrace-title">
    <div class="drone-chapter-wrap">
      ${figure(solarium, 'drone-chapter-image', '(min-width: 1480px) 1312px, 90vw')}
      <div class="drone-terrace-caption">
        <h2 id="drone-terrace-title">${escape(c.terrace)}</h2>
        <div class="drone-chapter-copy">
          <p>${escape(experiences.solarium.lead)}</p>
          ${link(routes.solarium, c.terraceLink)}
        </div>
      </div>
    </div>
  </section>
  <section class="drone-chapter drone-dining" id="dining" aria-labelledby="dining-title">
    <div class="drone-chapter-wrap">
      <div class="drone-chapter-copy">
        <h2 id="dining-title">${escape(t.dining.eyebrow)}</h2>
        <p>${escape(experiences.restaurant.lead)}</p>
        <ul class="drone-dining-links">
          <li>${link(routes.restaurant, l.diningDetails)}</li>
          <li>${link(routes.menu, detailPages[language].menu.title)}</li>
          <li>${link(routes.breakfast, experiences.breakfast.nav)}</li>
        </ul>
      </div>
      ${figure(experiencePhotos.restaurant[0])}
    </div>
  </section>
  <section class="drone-chapter drone-stays" id="esperienze" aria-label="${escape(experienceCopy[language].directoryTitle)}">
    <div class="drone-chapter-wrap drone-stays-layout">
      <article class="drone-family">
        ${figure(guidePhotos.cycling, 'drone-chapter-image', '(min-width: 900px) 48vw, 90vw')}
        <div class="drone-chapter-copy">
          <h2>${escape(c.family)}</h2>
          <p>${escape(c.familyText)}</p>
          <div class="drone-chapter-links">${link(routes.family, experiences.family.title)}</div>
        </div>
      </article>
      <article class="drone-offers">
        <h2>${escape(c.offers)}</h2>
        <p>${escape(c.offersText)}</p>
        ${link(routes.offers, experiences.offers.title)}
      </article>
    </div>
  </section>
  ${renderDroneReviews(language, { carousel: true })}
  <section class="drone-chapter drone-location" id="location" aria-labelledby="location-title">
    <div class="drone-chapter-wrap">
      <div class="drone-chapter-copy">
        <h2 id="location-title">${escape(c.location)}</h2>
        <p>${escape(t.location.description)}</p>
        <address>${escape(hotel.address)}<br>${escape(l.city)}</address>
        <div class="drone-location-contacts">
          <a class="text-link" href="tel:${hotel.tel}">${escape(hotel.phone)}</a>
          <a class="text-link" href="mailto:${hotel.email}">${escape(hotel.email)}</a>
        </div>
        <div class="drone-chapter-links">
          ${link('#availability', c.dates, 'button')}
          ${link(routes.location, l.locationDetails)}
        </div>
      </div>
      <figure class="drone-location-map">
        ${m.image({ file: 'sanremo-map.webp' }, { alt: l.mapAlt, sizes: '(min-width: 900px) 57vw, 90vw' })}
        <figcaption>© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></figcaption>
      </figure>
    </div>
  </section>`;
}
