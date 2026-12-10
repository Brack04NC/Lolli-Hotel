import { hotel } from './hotel.mjs';

const amenities = {
  'Wi-Fi gratuito': {
    glyph: '<path d="M3 9a14 14 0 0 1 18 0M6 12a9.5 9.5 0 0 1 12 0m-9 3a5 5 0 0 1 6 0"/><circle cx="12" cy="18" r=".75"/>',
    labels: { en: 'Free Wi-Fi', fr: 'Wi-Fi gratuit', ru: 'Бесплатный Wi-Fi' },
  },
  'Aria condizionata': {
    glyph: '<path d="M12 3v18M4.2 7.5l15.6 9m0-9-15.6 9M9 5l3 2 3-2m-6 14 3-2 3 2M4.5 11l3.6-1.3-.6-3.7m9 12-.6-3.7 3.6-1.3M4.5 13l3.6 1.3-.6 3.7m9-12-.6 3.7 3.6 1.3"/>',
    labels: { en: 'Air conditioning', fr: 'Climatisation', ru: 'Кондиционер' },
  },
  'Parcheggio privato su prenotazione': {
    glyph: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 17V7h3.5a3 3 0 0 1 0 6H9"/>',
    labels: { en: 'Private parking by reservation', fr: 'Parking privé sur réservation', ru: 'Частная парковка по брони' },
  },
  Ristorante: {
    glyph: '<path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18M19 3c-3 2-4 5-4 8v3h4m0-11v18"/>',
    labels: { en: 'Restaurant', fr: 'Restaurant', ru: 'Ресторан' },
  },
  Solarium: {
    glyph: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.2-6.7-1.4 1.4M6.7 17.3l-1.4 1.4m13.4 0-1.4-1.4M6.7 6.7 5.3 5.3"/>',
    labels: { en: 'Sun terrace', fr: 'Solarium', ru: 'Терраса для загара' },
  },
  Palestra: {
    glyph: '<rect x="4" y="7" width="4" height="10" rx="1"/><rect x="16" y="7" width="4" height="10" rx="1"/><path d="M8 12h8M2 10v4m20-4v4"/>',
    labels: { en: 'Gym', fr: 'Salle de sport', ru: 'Тренажёрный зал' },
  },
  'Reception 24 ore su 24': {
    glyph: '<path d="M4 17h16m-14-2a6 6 0 1 1 12 0M12 9V6m-2 0h4"/>',
    labels: { en: '24-hour reception', fr: 'Réception 24 h sur 24', ru: 'Круглосуточная стойка регистрации' },
  },
  'Deposito bagagli': {
    glyph: '<rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-6 3v7m6-7v7"/>',
    labels: { en: 'Luggage storage', fr: 'Bagagerie', ru: 'Камера хранения багажа' },
  },
};

const names = [
  ...hotel.amenities.filter(({ name, value }) => value && Object.hasOwn(amenities, name)).map(({ name }) => name),
  'Reception 24 ore su 24',
  'Deposito bagagli',
];

export function renderDroneAmenities(language) {
  const items = names.map(name => {
    const { glyph, labels } = amenities[name];
    const label = Object.hasOwn(labels, language) ? labels[language] : name;
    const icon = `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${glyph}</svg>`;
    return `<li>${icon}<span>${label}</span></li>`;
  });
  return `<ul class="drone-amenities" role="list">${items.join('')}</ul>`;
}
