export const guestReviewSources = {
  Tripadvisor: 'https://www.tripadvisor.it/Hotel_Review-g194900-d250480-Reviews-Lolli_Palace_Hotel-Sanremo_Italian_Riviera_Liguria.html',
  Google: 'https://www.google.com/travel/hotels/entity/ChcIgrOugviU-8wiGgsvZy8xdG1taGtmcRAB/reviews',
  'Trip.com': 'https://www.trip.com/hotels/san-remo-hotel-detail-3724269/lolli-palace-hotel/#outerReviewList',
};

function tripadvisor(domain, reviewId) {
  return {
    source: 'Tripadvisor',
    url: `https://www.tripadvisor.${domain}/ShowUserReviews-g194900-d250480-r${reviewId}-Lolli_Palace_Hotel-Sanremo_Italian_Riviera_Liguria.html`,
  };
}

// Each excerpt or editorial summary records its public source and original language.
// Ratings record scores out of five confirmed by the public source.
export const guestReviews = [
  {
    ...tripadvisor('it', 1077544873),
    author: 'Davide A',
    rating: 4,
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
    source: 'Google',
    url: guestReviewSources.Google,
    author: 'Valter Ravesio',
    rating: 5,
    date: '2025-08-14',
    originalLanguage: 'it',
    summaries: {
      it: 'Ha apprezzato la tranquillità e la pulizia dell’hotel, la vicinanza al mare e al centro e la premura del personale.',
      en: 'Praised the quiet, clean hotel, its proximity to the sea and town centre, and the attentive staff.',
      fr: 'A apprécié le calme, la propreté, la proximité de la mer et du centre ainsi que l’attention du personnel.',
      ru: 'Отметил тишину, чистоту, близость к морю и центру, а также внимательность персонала.',
    },
  },
  {
    ...tripadvisor('com', 1061337472),
    author: 'Diane W',
    rating: 5,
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
    rating: 5,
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
    source: 'Google',
    url: guestReviewSources.Google,
    author: 'C Otero',
    date: '2025-07-02',
    originalLanguage: 'en',
    summaries: {
      it: 'Ha apprezzato la vista dalla camera e dalla terrazza panoramica, oltre alla comodità del letto.',
      en: 'Highlighted the views from the room and the rooftop terrace, as well as the comfortable bed.',
      fr: 'A apprécié la vue depuis la chambre et le toit-terrasse ainsi que le confort du lit.',
      ru: 'Отметил вид из номера и с террасы на крыше, а также удобную кровать.',
    },
  },
  {
    ...tripadvisor('ru', 589481709),
    author: 'Mikhail_M',
    rating: 5,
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
    rating: 5,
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
    rating: 5,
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
    source: 'Google',
    url: guestReviewSources.Google,
    author: 'JV TV',
    date: '2023-08-05',
    originalLanguage: 'en',
    summaries: {
      it: 'Ha apprezzato la pulizia e le dotazioni della camera, in particolare il balcone.',
      en: 'Praised the cleanliness and amenities of the room, especially its balcony.',
      fr: 'A apprécié la propreté et l’équipement de la chambre, en particulier le balcon.',
      ru: 'Отметил чистоту и оснащение номера, особенно наличие балкона.',
    },
  },
  {
    ...tripadvisor('se', 1056202756),
    author: 'Lina L',
    rating: 5,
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
    rating: 5,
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
    rating: 5,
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
    rating: 4,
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
    source: 'Google',
    url: guestReviewSources.Google,
    author: 'Isabella Ferro',
    rating: 5,
    date: '2023-03-14',
    originalLanguage: 'it',
    summaries: {
      it: 'Ha segnalato la cortesia del personale, la pulizia delle camere e la posizione dell’hotel.',
      en: 'Highlighted the friendly staff, clean rooms and hotel location.',
      fr: 'A souligné l’amabilité du personnel, la propreté des chambres et l’emplacement de l’hôtel.',
      ru: 'Отметила приветливый персонал, чистые номера и расположение отеля.',
    },
  },
  {
    ...tripadvisor('es', 716581704),
    author: 'MALAGA',
    rating: 5,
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
    rating: 5,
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
