import { heroPhotos, roomPhotos } from './room-photos.mjs';

export const solarium = {
  file: '/themes/riviera/solarium-1280.webp',
  sources: [768, 1280, 1536].map(width => ({ file: `/themes/riviera/solarium-${width}.webp` })),
  alt: {
    it: 'Il solarium di Lolli Palace Hotel affacciato sul mare e sulla costa di Sanremo',
    en: 'The Lolli Palace Hotel sun terrace overlooking the sea and the Sanremo coast',
    fr: 'La terrasse du Lolli Palace Hotel donnant sur la mer et le littoral de Sanremo',
    ru: 'Солнечная терраса Lolli Palace Hotel с видом на море и побережье Сан-Ремо',
  },
};

export const proposals = [
  {
    key: 'riviera',
    name: 'Riviera Blu',
    description: 'Il mare apre il sito a tutta larghezza. Blu profondo, turchese e avorio accompagnano il panorama del solarium.',
    palette: ['#102D46', '#176580', '#FBF9F1'],
    headline: {
      it: ['Sanremo,', 'in riva al mare.'],
      en: ['Sanremo,', 'by the sea.'],
      fr: ['Sanremo,', 'face à la mer.'],
      ru: ['Санремо,', 'на берегу моря.'],
    },
    hero: solarium,
    heroSizes: '100vw',
  },
  {
    key: 'liberty',
    name: 'Palazzo Liberty',
    description: 'La facciata Liberty è incorniciata da un arco. Verde scuro, ottone e avorio danno risalto alla storia dell’hotel, con una rivelazione morbida della fotografia.',
    palette: ['#14251E', '#E6C794', '#F8F1E4'],
    headline: {
      it: ['Una villa Liberty,', 'una storia di famiglia.'],
      en: ['An Art Nouveau villa,', 'a family story.'],
      fr: ['Une villa Art nouveau,', 'une histoire de famille.'],
      ru: ['Вилла в стиле модерн,', 'семейная история.'],
    },
    hero: heroPhotos,
  },
  {
    key: 'brezza',
    name: 'Brezza',
    description: 'Le camere vista mare sono il punto di partenza. Tipografia senza grazie, toni salvia e accenti albicocca accompagnano un impianto a griglia e un ingresso sfalsato delle foto.',
    palette: ['#143D36', '#EFB995', '#F5FAF7'],
    headline: {
      it: ['Risvegli', 'sulla Riviera.'],
      en: ['Wake up', 'on the Riviera.'],
      fr: ['Réveil', 'sur la Riviera.'],
      ru: ['Утро', 'на Ривьере.'],
    },
    hero: roomPhotos[0][0],
    heroDetail: roomPhotos[0][1],
  },
];

export const droneProposal = {
  key: 'drone',
  name: 'Arrivo dal mare',
  reviewsScript: '/themes/drone/reviews.js',
  description: 'Una ripresa dal drone apre il sito e accompagna lo sguardo dal mare fino all’hotel. Il visitatore può mettere in pausa il video in ogni momento.',
  palette: ['#143B34', '#1D5B50', '#F8F6EC'],
  headline: {
    it: ['Dal mare', 'a Sanremo.'],
    en: ['From the sea', 'to Sanremo.'],
    fr: ['De la mer', 'à Sanremo.'],
    ru: ['С моря', 'в Санремо.'],
  },
  hero: {
    file: '/themes/drone/arrivo-dal-mare.webp',
    alt: {
      it: 'Lolli Palace Hotel e la costa di Sanremo visti dal mare',
      en: 'Lolli Palace Hotel and the Sanremo coast seen from the sea',
      fr: 'Le Lolli Palace Hotel et le littoral de Sanremo vus depuis la mer',
      ru: 'Отель Lolli Palace и побережье Сан-Ремо со стороны моря',
    },
  },
  heroSizes: '100vw',
  film: {
    file: '/themes/drone/arrivo-dal-mare.mp4',
    stylesheet: '/themes/drone/film.css',
    script: '/themes/drone/player.js',
    controls: {
      it: { play: 'Riproduci il video', pause: 'Metti in pausa', replay: 'Riguarda il video', original: 'Inquadratura originale' },
      en: { play: 'Play video', pause: 'Pause video', replay: 'Replay video', original: 'Original framing' },
      fr: { play: 'Lire la vidéo', pause: 'Mettre en pause', replay: 'Revoir la vidéo', original: 'Cadrage original' },
      ru: { play: 'Смотреть видео', pause: 'Пауза', replay: 'Повторить видео', original: 'Исходный кадр' },
    },
  },
};

export const baselineProposal = {
  key: 'base',
  name: 'Versione di partenza',
  description: 'La facciata dell’hotel e i colori della Riviera introducono la versione pubblicata inizialmente.',
  palette: ['#1C3B32', '#EED1A1', '#F8F6EF'],
  hero: heroPhotos,
};

export const droneDesktopPath = '/proposte/drone/desktop';
export const droneV1Path = '/proposte/drone/v1';
export const droneV2Path = '/proposte/drone/v2';
export const droneV3Path = '/proposte/drone/v3';
export const droneVersionPaths = [droneV1Path, droneV2Path, droneV3Path];

export const droneAutoReviews = {
  stylesheet: '/themes/drone/review-carousel.css',
  script: '/themes/drone/review-carousel.js',
};

export const dronePremium = {
  footerStyles: '/themes/drone/premium-footer.css',
  searchStyles: '/themes/drone/search.css',
  searchScript: '/themes/drone/search.js',
  navigationStyles: '/themes/drone/premium-navigation.css',
  bookingScript: '/themes/drone/premium-booking.js',
  chaptersStyles: '/themes/drone/chapters.css',
  chaptersScript: '/themes/drone/chapters.js',
};

export function proposalPath(theme, route) {
  return theme.key === baselineProposal.key ? route : `/proposte/${theme.key}${route}`;
}

export function archivePath(theme, route) {
  const prefix = theme.key === droneProposal.key ? droneDesktopPath : `/proposte/archivio/${theme.key}`;
  return prefix + route;
}
