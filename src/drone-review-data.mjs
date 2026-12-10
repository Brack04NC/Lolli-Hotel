function tripadvisor(domain, reviewId) {
  return {
    source: 'Tripadvisor',
    url: `https://www.tripadvisor.${domain}/ShowUserReviews-g194900-d250480-r${reviewId}-Lolli_Palace_Hotel-Sanremo_Italian_Riviera_Liguria.html`,
  };
}

// Original excerpts and machine translations kept together so each quote can be traced to its source.
export const guestReviews = [
  {
    ...tripadvisor('it', 1077544873),
    author: 'Davide A',
    date: '2026-09-13',
    originalLanguage: 'it',
    original: 'Ottima vista dal rooftop con rilassanti sedute.',
    translations: {
      en: 'Great view from the rooftop, with comfortable seating to relax in.',
      fr: 'Superbe vue depuis le toit-terrasse, avec des sièges pour se détendre.',
      ru: 'Прекрасный вид с крыши, где можно отдохнуть в удобных креслах.',
    },
  },
  {
    ...tripadvisor('com', 1061337472),
    author: 'Diane W',
    date: '2026-05-23',
    originalLanguage: 'en',
    original: 'We had a sea view room that was spacious and had a comfortable bed. The room was spotless.',
    translations: {
      it: 'Avevamo una camera spaziosa con vista mare e un letto comodo. Era pulitissima.',
      fr: 'Notre chambre avec vue sur la mer était spacieuse et le lit confortable. La chambre était impeccable.',
      ru: 'У нас был просторный номер с видом на море и удобной кроватью. В номере было безупречно чисто.',
    },
  },
  {
    ...tripadvisor('fr', 1078575575),
    author: 'Audrey b',
    date: '2026-09-20',
    originalLanguage: 'fr',
    original: 'L’emplacement est parfait, le personnel très agréable',
    translations: {
      it: 'La posizione è perfetta e il personale molto cordiale.',
      en: 'The location is perfect and the staff are very pleasant.',
      ru: 'Расположение идеальное, персонал очень приветливый.',
    },
  },
  {
    ...tripadvisor('ru', 589481709),
    author: 'Mikhail_M',
    date: '2018-06',
    originalLanguage: 'ru',
    original: 'Отличный вид на море, рядом неплохой пляж.',
    translations: {
      it: 'Splendida vista sul mare e una bella spiaggia nelle vicinanze.',
      en: 'Great sea view, with a pretty good beach nearby.',
      fr: 'Très belle vue sur la mer et une plage plutôt agréable à proximité.',
    },
  },
  {
    ...tripadvisor('de', 1062313767),
    author: 'MissFernweh',
    date: '2026-05-30',
    originalLanguage: 'de',
    original: 'Zu Fuss ist man sehr schnell in der Altstadt sowie am Strand.',
    translations: {
      it: 'A piedi si raggiungono in un attimo sia il centro storico sia la spiaggia.',
      en: 'It’s a very short walk to both the old town and the beach.',
      fr: 'On rejoint très vite à pied le centre historique et la plage.',
      ru: 'До старого города и пляжа можно очень быстро дойти пешком.',
    },
  },
  {
    ...tripadvisor('it', 1032049403),
    author: 'clelia g',
    date: '2025-09',
    originalLanguage: 'it',
    original: 'la colazione si può fare anche su un bellissimo balcone vista mare.',
    translations: {
      en: 'You can also have breakfast on a beautiful balcony overlooking the sea.',
      fr: 'On peut aussi prendre le petit-déjeuner sur un très beau balcon avec vue sur la mer.',
      ru: 'Позавтракать можно и на прекрасном балконе с видом на море.',
    },
  },
  {
    ...tripadvisor('se', 1056202756),
    author: 'Lina L',
    date: '2026-04-11',
    originalLanguage: 'sv',
    original: 'Bara att blicka ut över horisonten var ett rent nöje.',
    translations: {
      it: 'Anche solo guardare l’orizzonte era un vero piacere.',
      en: 'Just looking out over the horizon was pure pleasure.',
      fr: 'Rien que de contempler l’horizon était un pur plaisir.',
      ru: 'Даже просто смотреть на горизонт было настоящим удовольствием.',
    },
  },
  {
    ...tripadvisor('com', 978288838),
    author: 'Tyler',
    date: '2024-11',
    originalLanguage: 'en',
    original: 'Check in and check out was quick and smooth.',
    translations: {
      it: 'Il check-in e il check-out sono stati rapidi e senza intoppi.',
      fr: 'L’arrivée et le départ se sont faits rapidement et sans difficulté.',
      ru: 'Заезд и выезд прошли быстро и без затруднений.',
    },
  },
  {
    ...tripadvisor('fr', 1057842070),
    author: 'Christian Oudaille-Laneyrie',
    date: '2026-04-25',
    originalLanguage: 'fr',
    original: 'Nous reviendrons avec plaisir',
    translations: {
      it: 'Torneremo con piacere.',
      en: 'We’ll gladly come back.',
      ru: 'С удовольствием вернёмся.',
    },
  },
  {
    ...tripadvisor('it', 1052041010),
    author: 'Diego e',
    date: '2026-03',
    originalLanguage: 'it',
    original: 'ottima accoglienza e assistenza del personale alla reception al nostro arrivo',
    translations: {
      en: 'The reception staff gave us an excellent welcome and were very helpful when we arrived.',
      fr: 'Excellent accueil et très bonne assistance du personnel de la réception à notre arrivée.',
      ru: 'По прибытии сотрудники стойки регистрации прекрасно нас встретили и помогли.',
    },
  },
  {
    ...tripadvisor('es', 716581704),
    author: 'MALAGA',
    date: '2019-10',
    originalLanguage: 'es',
    original: 'En la parte de arriba tiene una terraza con vistas expectaculares.',
    translations: {
      it: 'In cima all’hotel c’è una terrazza con una vista spettacolare.',
      en: 'There’s a rooftop terrace with spectacular views.',
      fr: 'Il y a une terrasse sur le toit avec une vue spectaculaire.',
      ru: 'Наверху есть терраса с потрясающим видом.',
    },
  },
  {
    ...tripadvisor('ru', 619642251),
    author: 'Alexander',
    date: '2018-09',
    originalLanguage: 'ru',
    original: 'Очень чисто, пляж напротив',
    translations: {
      it: 'Molto pulito, con la spiaggia di fronte.',
      en: 'Very clean, with the beach right opposite.',
      fr: 'Très propre, avec la plage juste en face.',
    },
  },
];

// Art. 19 and 22, Italian Law 34/2026. Compare the original publication
// date with the day of the build in Italy. Earlier publications are transitional.
export function currentGuestReviews(asOf = new Date()) {
  const today = new Intl.DateTimeFormat('sv-SE', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Rome',
  }).format(asOf);
  return guestReviews.filter(({ date }) => {
    if (date < '2026-04-07') return true;
    const anniversary = new Date(date);
    anniversary.setUTCFullYear(anniversary.getUTCFullYear() + 2);
    return today < anniversary.toISOString().slice(0, 10);
  });
}
