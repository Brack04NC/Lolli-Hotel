import { droneProposal } from './proposals.mjs';

const poster = { file: '/themes/drone/arrivo-dal-mare-poster.webp' };
const film = '/themes/drone/arrivo-dal-mare-breve.mp4';
const compactFilm = '/themes/drone/arrivo-dal-mare-breve-mobile.mp4';
const stylesheet = '/themes/drone/premium-film.css';
const script = '/themes/drone/premium-player.js';

export const premiumHero = {
  poster, stylesheet, script,
  assets: [poster.file, film, compactFilm, stylesheet, script],
};

const copy = {
  it: {
    city: 'Sanremo,', view: 'vista dal Lolli.',
    welcome: 'Una villa Liberty a 50 metri dal mare. La famiglia Lolli ti accoglie dal 1938.',
    original: 'Guarda il volo completo',
  },
  en: {
    city: 'Sanremo,', view: 'from the Lolli.',
    welcome: 'An Art Nouveau villa 50 metres from the sea. The Lolli family has been welcoming guests since 1938.',
    original: 'Watch the full flight',
  },
  fr: {
    city: 'Sanremo,', view: 'vue du Lolli.',
    welcome: 'Une villa Art nouveau à 50 mètres de la mer. La famille Lolli vous accueille depuis 1938.',
    original: 'Voir le vol complet',
  },
  ru: {
    city: 'Сан-Ремо,', view: 'вид из Lolli.',
    welcome: 'Вилла в стиле модерн в 50 метрах от моря. Семья Лолли принимает гостей с 1938 года.',
    original: 'Смотреть весь полёт',
  },
};

function controlIcon(path, className = '') {
  return `<svg class="icon ${className}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
}

export function renderPremiumHero(language, m, standard) {
  const { city, view, welcome, original } = copy[language];
  const { heading = [city, view], intro = welcome, location = '', discover = '' } = standard ?? {};
  const { play, pause, replay } = droneProposal.film.controls[language];
  return `<section class="premium-hero${standard ? ' standard-drone-hero' : ''}" aria-labelledby="hero-title">
    <div class="premium-hero-media" data-premium-film>
      ${m.image(poster, {
        alt: droneProposal.hero.alt[language], eager: true, className: 'premium-hero-poster',
        sizes: '(max-width: 600px) 133vw, 100vw',
      })}
      <video id="hero-film" class="premium-hero-film" data-film-source="${m.url(film)}" data-film-compact="${m.url(compactFilm)}" muted playsinline preload="none" aria-hidden="true"></video>
      <button type="button" class="premium-film-toggle" data-film-toggle aria-controls="hero-film" aria-label="${play}" title="${play}" data-play="${play}" data-pause="${pause}" data-replay="${replay}" hidden>
        ${controlIcon('m6 3.5 7 4.5-7 4.5z', 'premium-film-play-icon')}${controlIcon('M6 4v8m4-8v8', 'premium-film-pause-icon')}
      </button>
    </div>
    <div class="wrap premium-hero-copy">
      ${location ? `<p class="eyebrow standard-drone-location">${location}</p>\n      ` : ''}<h1 id="hero-title">${heading[0]} <em>${heading[1]}</em></h1>
      <p>${intro}</p>
      <a class="premium-film-original" href="${m.url(droneProposal.film.file)}" target="_blank" rel="noopener">${original}${controlIcon('M4 12 12 4M5 4h7v7')}</a>${discover ? '\n      ' + discover : ''}
    </div>
  </section>`;
}
