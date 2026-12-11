function photo(file, it, en, fr, ru) {
  return { file: `${file}.webp`, alt: { it, en, fr, ru } };
}

export const diningPhotos = {
  restaurant: {
    spaces: [
      photo('restaurant-gallery-sunset-table', 'Un tavolo del Liberty apparecchiato davanti alla vetrata al tramonto', 'A set table by the Liberty dining room windows at sunset', 'Une table dressée devant la baie vitrée du Liberty au coucher du soleil', 'Сервированный стол у окна ресторана Liberty на закате'),
      photo('restaurant-gallery-dining-room', 'Tavoli apparecchiati, lampadari e buffet nel salone del Liberty', 'Set tables, chandeliers and a buffet in the Liberty dining room', 'Tables dressées, lustres et buffet dans la salle du Liberty', 'Сервированные столы, люстры и буфет в зале ресторана Liberty'),
      photo('restaurant-gallery-room', 'La sala apparecchiata del Liberty Restaurant', 'Set tables in the Liberty Restaurant dining room', 'La salle dressée du Liberty Restaurant', 'Сервированные столы ресторана Liberty'),
      photo('restaurant-gallery-panorama', 'La sala luminosa del ristorante con gli ospiti a tavola', 'Guests at tables in the sunlit dining room', 'Des convives dans la salle ensoleillée du restaurant', 'Гости за столиками в солнечном зале ресторана'),
      photo('restaurant-gallery-terrace', 'I tavoli della terrazza del ristorante', 'Tables on the restaurant terrace', 'Les tables sur la terrasse du restaurant', 'Столики на террасе ресторана'),
      photo('restaurant-gallery-table-service', 'Un cameriere prepara un tavolo accanto alle vetrate della sala', 'A server sets a table beside the dining room windows', 'Un serveur dresse une table près des baies vitrées de la salle', 'Официант сервирует стол у окон обеденного зала'),
    ],
    food: [
      photo('restaurant-gallery-dish', 'Un piatto servito al Liberty Restaurant', 'A dish served at Liberty Restaurant', 'Un plat servi au Liberty Restaurant', 'Блюдо ресторана Liberty'),
      photo('restaurant-gallery-served-dish', 'Un cameriere porta un piatto con verdure e bocconcini dorati', 'A server carries a plate of vegetables and golden bites', 'Un serveur apporte une assiette de légumes et de bouchées dorées', 'Официант несёт блюдо с овощами и подрумяненными закусками'),
      photo('restaurant-gallery-plated-flans', 'Sformatini con verdure e guarnizioni su un piatto del Liberty', 'Small flans with vegetables and garnishes on a Liberty plate', 'Petits flans, légumes et garnitures dans une assiette du Liberty', 'Небольшие фланы с овощами и гарниром на тарелке ресторана Liberty'),
      photo('restaurant-gallery-vegetable-plate', 'Un piatto di verdure colorate e foglie di erbe fresche', 'A plate of colourful vegetables and fresh herbs', 'Une assiette de légumes colorés et d’herbes fraîches', 'Тарелка с разноцветными овощами и свежей зеленью'),
      photo('restaurant-gallery-dessert-jars', 'Dessert in vasetti di vetro guarniti con frutti rossi', 'Desserts in glass jars topped with berries', 'Desserts en verrines garnis de fruits rouges', 'Десерты в стеклянных баночках с красными ягодами'),
      photo('restaurant-gallery-breadsticks', 'Grissini intrecciati e pane su un tagliere', 'Twisted breadsticks and a loaf on a board', 'Gressins torsadés et pain sur une planche', 'Плетёные хлебные палочки и хлеб на доске'),
    ],
    craft: [
      photo('restaurant-gallery-fresh-pasta', 'Mani che sollevano la pasta fresca dal piano infarinato', 'Hands lifting fresh pasta from a floured worktop', 'Des mains soulèvent des pâtes fraîches sur le plan de travail fariné', 'Руки поднимают свежую пасту с присыпанной мукой поверхности'),
      photo('restaurant-gallery-ravioli', 'Ravioli chiusi a mano sul piano di lavoro', 'Ravioli being sealed by hand on the worktop', 'Des raviolis sont fermés à la main sur le plan de travail', 'Равиоли защипывают вручную на рабочей поверхности'),
      photo('restaurant-gallery-gnocchi', 'Gnocchi freschi con rametti di rosmarino', 'Fresh gnocchi with sprigs of rosemary', 'Gnocchis frais et brins de romarin', 'Свежие ньокки с веточками розмарина'),
      photo('restaurant-gallery-spinach-tagliatelle', 'Un nido di tagliatelle verdi agli spinaci', 'A nest of green spinach tagliatelle', 'Un nid de tagliatelles vertes aux épinards', 'Гнездо из зелёных тальятелле со шпинатом'),
      photo('restaurant-gallery-pasta', 'La pasta fresca del ristorante', 'Fresh pasta at the restaurant', 'Les pâtes fraîches du restaurant', 'Свежая паста в ресторане'),
      photo('restaurant-gallery-kitchen', 'La preparazione dei piatti nella cucina del ristorante', 'Food preparation in the restaurant kitchen', 'La préparation des plats dans la cuisine du restaurant', 'Приготовление блюд на кухне ресторана'),
    ],
  },
  breakfast: {
    spaces: [
      photo('breakfast-buffet-panorama', 'Il buffet della colazione con torte, frutta e succhi nella sala panoramica', 'Cakes, fruit and juices on the breakfast buffet in the panoramic dining room', 'Gâteaux, fruits et jus au buffet du petit-déjeuner dans la salle panoramique', 'Пироги, фрукты и соки на шведском столе в панорамном зале'),
      photo('breakfast-room-window-tables', 'La sala della colazione con il buffet vicino alle finestre', 'The breakfast room with the buffet set beside the windows', 'La salle du petit-déjeuner avec le buffet près des fenêtres', 'Зал для завтрака со шведским столом у окон'),
      photo('breakfast-room-buffet-display', 'L’espositore bianco della colazione al centro della sala', 'A white breakfast display in the middle of the dining room', 'Un présentoir blanc du petit-déjeuner au centre de la salle', 'Белая витрина с завтраком в центре зала'),
      photo('breakfast-buffet', 'Il buffet della colazione al Lolli Palace Hotel', 'The breakfast buffet at Lolli Palace Hotel', 'Le buffet du petit-déjeuner au Lolli Palace Hotel', 'Шведский стол на завтрак в Lolli Palace Hotel'),
      photo('breakfast-buffet-fruit-and-cakes', 'Frutta, torte e succhi disposti sul buffet della colazione', 'Fruit, cakes and juices laid out on the breakfast buffet', 'Fruits, gâteaux et jus disposés sur le buffet du petit-déjeuner', 'Фрукты, пироги и соки на шведском столе за завтраком'),
    ],
    sweets: [
      photo('breakfast-pastries-fruit-tart', 'Crostata alla frutta e pasticceria sul buffet della colazione', 'Fruit tart and pastries on the breakfast buffet', 'Tarte aux fruits et pâtisseries au buffet du petit-déjeuner', 'Фруктовый тарт и выпечка на шведском столе'),
      photo('breakfast-coffee-and-croissants', 'Due tazze e brioches servite su un vassoio', 'Two cups and croissants served on a tray', 'Deux tasses et des croissants servis sur un plateau', 'Две чашки и круассаны на подносе'),
      photo('breakfast-sweet', 'Le proposte dolci della colazione', 'Sweet choices at breakfast', 'La sélection sucrée du petit-déjeuner', 'Сладкие блюда на завтрак'),
      photo('breakfast-sweet-buns', 'Dolcetti dorati su un’alzata bianca', 'Golden pastries on a white cake stand', 'Petites viennoiseries dorées sur un présentoir blanc', 'Подрумяненная выпечка на белой подставке'),
      photo('breakfast-jam-jars', 'Vasetti di confettura sul buffet della colazione', 'Jars of preserves on the breakfast buffet', 'Pots de confiture au buffet du petit-déjeuner', 'Баночки с джемом на шведском столе'),
      photo('breakfast-coffee-cup', 'Una tazzina di caffè accanto alla lattiera', 'A cup of coffee beside a small milk jug', 'Une tasse de café à côté d’un petit pot à lait', 'Чашка кофе рядом с небольшим молочником'),
    ],
    savoury: [
      photo('breakfast-savoury', 'Le proposte salate della colazione', 'Savoury choices at breakfast', 'La sélection salée du petit-déjeuner', 'Несладкие блюда на завтрак'),
      photo('breakfast-savoury-frittata', 'Frittata tagliata a spicchi sul buffet salato', 'Sliced frittata on the savoury buffet', 'Frittata coupée en parts sur le buffet salé', 'Фриттата, нарезанная на порции, на шведском столе'),
      photo('breakfast-savoury-cured-meats', 'Salumi affettati con pomodorini sul buffet salato', 'Sliced cured meats with cherry tomatoes on the savoury buffet', 'Charcuterie tranchée et tomates cerises sur le buffet salé', 'Мясная нарезка с помидорами черри на шведском столе'),
      photo('breakfast-savoury-platter', 'Vassoio rotondo di affettati sul buffet della colazione', 'A round platter of cold cuts on the breakfast buffet', 'Un plateau rond de charcuterie au buffet du petit-déjeuner', 'Круглое блюдо с мясной нарезкой на шведском столе'),
      photo('breakfast-bread-board', 'Pagnotte su un tagliere al buffet della colazione', 'Loaves of bread on a board at the breakfast buffet', 'Pains sur une planche au buffet du petit-déjeuner', 'Хлеб на доске на шведском столе'),
    ],
  },
};

export const experiencePhotos = {
  restaurant: Object.values(diningPhotos.restaurant).flat(),
  breakfast: Object.values(diningPhotos.breakfast).flat(),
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

const [solariumTerrace, solariumSunbeds, solariumSunset] = experiencePhotos.solarium;

export const droneSolariumPhotos = [
  solariumTerrace,
  photo('solarium-seating', 'Sedute e lettini sul mare, con una panca bianca in primo piano', 'Seaside seating and loungers with a white bench in the foreground', 'Sièges et transats face à la mer, avec un banc blanc au premier plan', 'Кресла и шезлонги у моря, на переднем плане белая скамья'),
  photo('solarium-walkway', 'Il vialetto tra il prato e le sedute del solarium, con la costa sulla destra', 'The path between the lawn and the sun terrace seating, with the coast to the right', 'L’allée entre la pelouse et les sièges du solarium, avec le littoral à droite', 'Дорожка между газоном и креслами солярия, справа побережье'),
  photo('solarium-lounge', 'Il divanetto lungo il vialetto e i lettini affacciati sul mare', 'A sofa beside the path and loungers overlooking the sea', 'Un canapé le long de l’allée et des transats face à la mer', 'Диван у дорожки и шезлонги с видом на море'),
  solariumSunset,
  solariumSunbeds,
  photo('solarium-city-view', 'Fioriere di cactus e lettini con i tetti di Sanremo sullo sfondo', 'Cactus planters and loungers with the rooftops of Sanremo behind them', 'Jardinières de cactus et transats avec les toits de Sanremo en arrière-plan', 'Кадки с кактусами и шезлонги на фоне крыш Сан-Ремо'),
];
