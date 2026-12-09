function photo(file, it, en, fr, ru) {
  return { file: `${file}.webp`, alt: { it, en, fr, ru } };
}

export const experiencePhotos = {
  restaurant: [
    photo('restaurant-gallery-room', 'La sala apparecchiata del Liberty Restaurant', 'Set tables in the Liberty Restaurant dining room', 'La salle dressée du Liberty Restaurant', 'Сервированные столы ресторана Liberty'),
    photo('restaurant-gallery-panorama', 'La sala luminosa del ristorante con gli ospiti a tavola', 'Guests at tables in the sunlit dining room', 'Des convives dans la salle ensoleillée du restaurant', 'Гости за столиками в солнечном зале ресторана'),
    photo('restaurant-gallery-terrace', 'I tavoli della terrazza del ristorante', 'Tables on the restaurant terrace', 'Les tables sur la terrasse du restaurant', 'Столики на террасе ресторана'),
    photo('restaurant-gallery-pasta', 'La pasta fresca del ristorante', 'Fresh pasta at the restaurant', 'Les pâtes fraîches du restaurant', 'Свежая паста в ресторане'),
    photo('restaurant-gallery-dish', 'Un piatto servito al Liberty Restaurant', 'A dish served at Liberty Restaurant', 'Un plat servi au Liberty Restaurant', 'Блюдо ресторана Liberty'),
    photo('restaurant-gallery-kitchen', 'La preparazione dei piatti nella cucina del ristorante', 'Food preparation in the restaurant kitchen', 'La préparation des plats dans la cuisine du restaurant', 'Приготовление блюд на кухне ресторана'),
  ],
  breakfast: [
    photo('breakfast-buffet', 'Il buffet della colazione al Lolli Palace Hotel', 'The breakfast buffet at Lolli Palace Hotel', 'Le buffet du petit-déjeuner au Lolli Palace Hotel', 'Шведский стол на завтрак в Lolli Palace Hotel'),
    photo('breakfast-sweet', 'Le proposte dolci della colazione', 'Sweet choices at breakfast', 'La sélection sucrée du petit-déjeuner', 'Сладкие блюда на завтрак'),
    photo('breakfast-savoury', 'Le proposte salate della colazione', 'Savoury choices at breakfast', 'La sélection salée du petit-déjeuner', 'Несладкие блюда на завтрак'),
  ],
  solarium: [
    photo('solarium-terrace', 'La terrazza del solarium con vista sulla costa di Sanremo', 'The sun terrace overlooking the Sanremo coast', 'La terrasse du solarium avec vue sur le littoral de Sanremo', 'Терраса солярия с видом на побережье Санремо'),
    photo('solarium-sunbeds', 'I lettini del solarium affacciati sul mare', 'Sun loungers overlooking the sea', 'Les chaises longues du solarium face à la mer', 'Шезлонги солярия с видом на море'),
    photo('solarium-sunset', 'Il tramonto dal solarium, tra le fioriere della terrazza', 'Sunset beyond the planters on the sun terrace', 'Le coucher du soleil derrière les jardinières de la terrasse', 'Закат над цветочными горшками на террасе'),
  ],
  family: [
    photo('family-play', 'Due bambini mostrano le mani dipinte', 'Two children show their painted hands', 'Deux enfants montrent leurs mains peintes', 'Двое детей показывают ладони в краске'),
  ],
  offers: [
    photo('offer-riviera', 'Una coppia sorridente con il mare sullo sfondo', 'A couple smiling with the sea behind them', 'Un couple souriant avec la mer en arrière-plan', 'Улыбающаяся пара на фоне моря'),
  ],
};
