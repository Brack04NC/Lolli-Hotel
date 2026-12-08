import { heroPhotos, roomPhotos } from './room-photos.mjs';

const solarium = {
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
    description: 'Il mare apre il sito a tutta larghezza. Blu profondo, turchese e avorio accompagnano un ingresso panoramico e un riquadro di prenotazione luminoso.',
    palette: ['#102D46', '#176580', '#FBF9F1'],
    hero: solarium,
    heroSizes: '100vw',
  },
  {
    key: 'liberty',
    name: 'Palazzo Liberty',
    description: 'La facciata Liberty è incorniciata da un arco. Verde scuro, ottone e avorio danno risalto alla storia dell’hotel, con una rivelazione morbida della fotografia.',
    palette: ['#14251E', '#E6C794', '#F8F1E4'],
    hero: heroPhotos,
  },
  {
    key: 'brezza',
    name: 'Brezza',
    description: 'Le camere vista mare sono il punto di partenza. Tipografia senza grazie, toni salvia e accenti albicocca accompagnano un impianto a griglia e un ingresso sfalsato delle foto.',
    palette: ['#143D36', '#EFB995', '#F5FAF7'],
    hero: roomPhotos[0][0],
    heroDetail: roomPhotos[0][1],
  },
];

export function proposalPath(theme, route) {
  return `/proposte/${theme.key}${route}`;
}
