import { locales, pageText } from './content.mjs';
import { diningOfferContent } from './dining-offer-content.mjs';
import { experienceCopy } from './experiences-content.mjs';
import { guestContent } from './guest-guide-content.mjs';
import { enquiryConfirmation } from './enquiry.mjs';
import { hotel, details } from './hotel.mjs';
import { legalPages } from './legal.mjs';
import { guideContent } from './hotel-guide-content.mjs';

export const roomPages = ['roomFront', 'roomPartial', 'roomSide', 'roomEconomy', 'roomFamily'];
export const offerPages = ['offerEarly', 'offerSevenSix', 'offerPrepaid', 'offerFamily', 'offerWeekStart', 'offerBreak', 'offerFourThree'];

export const detailRelations = {
  overview: { parent: 'home', related: ['history', 'welcome', 'services', 'quality', 'location'] },
  history: { parent: 'overview', related: ['welcome', 'quality'] },
  welcome: { parent: 'overview', related: ['services', 'contact', 'qr'] },
  services: { parent: 'overview', related: ['breakfast', 'solarium', 'family', 'cycling', 'outdoor'] },
  cycling: { parent: 'location', related: ['outdoor', 'services', 'contact'] },
  outdoor: { parent: 'location', related: ['cycling', 'services'] },
  quality: { parent: 'overview', related: ['history', 'services', 'contact'] },
  rooms: { parent: 'home' },
  location: { parent: 'home' },
  offers: { parent: 'home' },
  privacy: { parent: 'home' },
  restaurant: { parent: 'home' },
  breakfast: { parent: 'home' },
  solarium: { parent: 'services' },
  family: { parent: 'services' },
  menu: { parent: 'restaurant', related: ['breakfast', 'contact'] },
  lastMinute: { parent: 'offers', related: ['rooms', 'contact'] },
  contact: { parent: 'home', related: ['location', 'services', 'privacy'] },
  enquiryThanks: { parent: 'contact', related: ['rooms', 'location', 'contact'] },
  qr: { parent: 'welcome', related: ['welcomeQr', 'safeQr'] },
  welcomeQr: { parent: 'qr', related: ['safeQr', 'services', 'contact'] },
  safeQr: { parent: 'qr', related: ['welcomeQr', 'contact'] },
  legal: { parent: 'home', related: ['contact', 'privacy', 'cookies'] },
  cookies: { parent: 'privacy', related: ['contact'] },
};

export const detailLabels = {
  it: { related: 'Scopri anche', gallery: 'Foto della camera', email: 'Scrivi alla reception', call: 'Chiama la reception', cookies: 'Cookie' },
  en: { related: 'Explore more', gallery: 'Room photos', email: 'Email reception', call: 'Call reception', cookies: 'Cookies' },
  fr: { related: 'À découvrir aussi', gallery: 'Photos de la chambre', email: 'Écrire à la réception', call: 'Appeler la réception', cookies: 'Cookies' },
  ru: { related: 'Смотрите также', gallery: 'Фотографии номера', email: 'Написать в отель', call: 'Позвонить в отель', cookies: 'Файлы cookie' },
};

export const noIndexPages = new Set(['qr', 'welcomeQr', 'safeQr', 'enquiryThanks', ...offerPages]);

export const detailPages = Object.fromEntries(Object.entries(locales).map(([lang, t]) => {
  const { hotel: introduction, rooms } = t;
  const offer = experienceCopy[lang].pages.offers;
  const sections = details[lang];
  const roomEntries = roomPages.map((key, index) => {
    const room = rooms.items[index];
    return [key, {
      title: room.name,
      description: room.description,
      sections: [
        { heading: pageText[lang].roomAmenities, items: [...sections.roomFacts[index], ...sections.roomAmenities] },
      ],
    }];
  });
  const offerEntries = offerPages.map((key, index) => {
    const { label, text } = offer.highlights[index];
    return [key, {
      title: label,
      description: text,
      sections: [{ heading: offer.heading, paragraphs: offer.body }],
    }];
  });
  return [lang, {
    ...guideContent[lang],
    ...diningOfferContent[lang],
    ...guestContent[lang],
    enquiryThanks: enquiryConfirmation[lang],
    legal: legalPages[lang],
    ...Object.fromEntries(roomEntries),
    ...Object.fromEntries(offerEntries),
    overview: {
      title: `${hotel.name} · Sanremo`,
      description: introduction.description,
      sections: [
        { heading: introduction.title, paragraphs: [t.hero.description] },
        { heading: pageText[lang].services, paragraphs: [introduction.detail] },
        { heading: t.nav.location, paragraphs: [t.location.description] },
      ],
    },
  }];
}));
