export const paths = {
  it: { home: '/', rooms: '/camere/', restaurant: '/ristorante/', location: '/come-arrivare/', privacy: '/privacy/' },
  en: { home: '/en/', rooms: '/en/rooms/', restaurant: '/en/restaurant/', location: '/en/getting-here/', privacy: '/en/privacy/' },
  fr: { home: '/fr/', rooms: '/fr/chambres/', restaurant: '/fr/restaurant/', location: '/fr/acces/', privacy: '/fr/confidentialite/' },
  ru: { home: '/ru/', rooms: '/ru/nomera/', restaurant: '/ru/restoran/', location: '/ru/kak-dobratsya/', privacy: '/ru/konfidentsialnost/' },
};

export function routeFor(language, page) {
  return paths[language][page];
}

// Old WordPress navigation and canonical page links with an equivalent destination.
const legacy = new Map([
  ['camere-hotel-lolli-sanremo', ['rooms']],
  ['camere-classic-lolli-hotel-sanremo', ['rooms', '#room-economy']],
  ['camere-superior-executive-lolli-hotel-sanremo', ['rooms', '#room-partial']],
  ['lolli-hotel-albergo-sanremo-camere-junior-suite', ['rooms', '#room-front']],
  ['lolli-hotel-albergo-sanremo-camere-vista-mare', ['rooms', '#room-side']],
  ['suite-chiesa-russa', ['rooms', '#room-family']],
  ['ristorante-hotel-lolli-sanremo', ['restaurant']],
  ['posizione-lolli-hotel-sanremo-albergo', ['location']],
  ['dove-siamo', ['location']],
  ['telefoni-lolli-hotel-sanremo', ['home', '#contact']],
  ['prenota-lolli-hotel-sanremo', ['home', '#contact']],
  ['prenota-lolli-hotel-sanremo-2', ['home', '#contact']],
  ['scopri-lolli-albergo-hotel-sanremo', ['home', '#hotel']],
  ['cookie-policy', ['privacy']],
  ['rooms-classic-lolli-hotel-sanremo', ['rooms', '#room-economy', 'en']],
  ['rooms-superior-executive-lolli-hotel-sanremo', ['rooms', '#room-partial', 'en']],
  ['lolli-hotel-sanremo-rooms-junior-suite', ['rooms', '#room-front', 'en']],
  ['lolli-hotel-sanremo-rooms-vista-mare', ['rooms', '#room-side', 'en']],
  ['flat-chiesa-russa', ['rooms', '#room-family', 'en']],
  ['the-liberty-restaurant-hotel-sanremo', ['restaurant', '', 'en']],
  ['location-lolli-hotel-sanremo-albergo', ['location', '', 'en']],
  ['book-now-lolli-hotel-sanremo', ['home', '#contact', 'en']],
  ['learn-about-lolli-palace-hotel-sanremo', ['home', '#hotel', 'en']],
]);

export function languageForRequest(url) {
  const prefix = url.pathname.split('/')[1];
  if (Object.hasOwn(paths, prefix)) return prefix;
  const query = url.searchParams.get('lang')?.toLowerCase();
  return Object.hasOwn(paths, query) ? query : 'it';
}

export function legacyTarget(url) {
  const requested = url.searchParams.get('lang')?.toLowerCase();
  const entry = url.pathname === '/' && Object.hasOwn(paths, requested)
    ? ['home']
    : legacy.get(url.pathname.slice(1).replace(/\/$/, ''));
  if (!entry) return null;

  const [page, fragment = '', fallback = 'it'] = entry;
  const language = Object.hasOwn(paths, requested) ? requested : fallback;
  const query = new URLSearchParams(url.search);
  query.delete('lang');
  return routeFor(language, page) + (query.size ? '?' + query.toString() : '') + fragment;
}
