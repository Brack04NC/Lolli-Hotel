function roomPhoto(name, alt, width = 1536, height = 1024) {
  return { file: `${name}.webp`, width, height, alt };
}

function roomCover(name, alt, width = 1536, height = 1024) {
  const photo = roomPhoto(name, alt, width, height);
  return {
    ...photo,
    sources: [
      { file: `${name}-small.webp`, width: 756 },
      { file: photo.file, width },
    ],
  };
}

export function roomSocialPath(cover) {
  return '/social-' + cover.file.replace(/\.webp$/, '.jpg');
}

export const heroPhotos = {
  file: 'hero-1280.webp',
  width: 1280,
  height: 853,
  alt: {
    it: 'La facciata Liberty di Lolli Palace Hotel, con balconi in ferro battuto e palme',
    en: 'The Art Nouveau façade of Lolli Palace Hotel, with wrought-iron balconies and palm trees',
    fr: 'La façade Art nouveau du Lolli Palace Hotel, avec balcons en fer forgé et palmiers',
    ru: 'Фасад отеля Lolli Palace в стиле модерн с коваными балконами и пальмами',
  },
  sources: [
    { file: 'hero-768.webp', width: 768 },
    { file: 'hero-1280.webp', width: 1280 },
    { file: 'hero-1536.webp', width: 1536 },
  ],
};

export const roomPhotos = [
  [
    roomCover('room-front', {
      it: 'Letto matrimoniale e due finestre affacciate sul mare',
      en: 'Double bed and two windows looking out to sea',
      fr: 'Lit double et deux fenêtres donnant sur la mer',
      ru: 'Двуспальная кровать и два окна с видом на море',
    }),
    roomPhoto('room-front-2', {
      it: 'Letto con cuscini bianchi accanto alla finestra vista mare',
      en: 'Bed with white pillows beside the sea-facing window',
      fr: 'Lit aux oreillers blancs près de la fenêtre donnant sur la mer',
      ru: 'Кровать с белыми подушками рядом с окном с видом на море',
    }),
    roomPhoto('room-front-3', {
      it: 'Camera con letto matrimoniale, testata verde e scrittoio vicino alla finestra',
      en: 'Room with a double bed, green headboard and writing desk by the window',
      fr: 'Chambre avec lit double, tête de lit verte et bureau près de la fenêtre',
      ru: 'Номер с двуспальной кроватью, зелёным изголовьем и письменным столом у окна',
    }),
    roomPhoto('room-front-4', {
      it: 'Letto matrimoniale e divano separati da un divisorio in legno',
      en: 'Double bed and sofa divided by a wooden screen',
      fr: 'Lit double et canapé séparés par une cloison en bois',
      ru: 'Двуспальная кровать и диван, разделённые деревянной перегородкой',
    }),
  ],
  [
    roomCover('room-partial', {
      it: 'Camera luminosa con copriletto blu, scrivania e poltrone',
      en: 'Bright room with a blue bedspread, desk and armchairs',
      fr: 'Chambre lumineuse avec couvre-lit bleu, bureau et fauteuils',
      ru: 'Светлый номер с синим покрывалом, письменным столом и креслами',
    }),
    roomPhoto('room-partial-2', {
      it: 'Salottino con poltrona blu, tavolino e nicchie ad arco',
      en: 'Sitting area with a blue armchair, coffee table and arched alcoves',
      fr: 'Coin salon avec fauteuil bleu, table basse et niches en arc',
      ru: 'Зона отдыха с синим креслом, журнальным столиком и арочными нишами',
    }),
    roomPhoto('room-partial-3', {
      it: 'Letto matrimoniale con testata verde e scrivania accanto alla portafinestra',
      en: 'Double bed with a green headboard and a desk beside the French window',
      fr: 'Lit double à tête de lit verte et bureau près de la porte-fenêtre',
      ru: 'Двуспальная кровать с зелёным изголовьем и стол у балконной двери',
    }),
    roomPhoto('room-partial-4', {
      it: 'Letto con copriletto verde, parete decorata e zona lettura vicino alla finestra',
      en: 'Bed with a green cover, patterned wall and reading chair by the window',
      fr: 'Lit au couvre-lit vert, mur décoré et fauteuil de lecture près de la fenêtre',
      ru: 'Кровать с зелёным покрывалом, узорная стена и кресло для чтения у окна',
    }),
  ],
  [
    roomCover('room-side', {
      it: 'Letto matrimoniale e tende blu accanto alla finestra',
      en: 'Double bed and blue curtains beside the window',
      fr: 'Lit double et rideaux bleus près de la fenêtre',
      ru: 'Двуспальная кровать и синие шторы у окна',
    }),
    roomPhoto('room-side-2', {
      it: 'Copriletto blu e portafinestra che dà sul balcone',
      en: 'Blue bedspread and a French window looking onto the balcony',
      fr: 'Couvre-lit bleu et porte-fenêtre donnant sur le balcon',
      ru: 'Синее покрывало и стеклянная дверь на балкон',
    }),
    roomPhoto('room-side-3', {
      it: 'Letto matrimoniale accanto a una parete con foglie dipinte',
      en: 'Double bed beside a wall painted with large leaves',
      fr: 'Lit double à côté d’un mur peint de grandes feuilles',
      ru: 'Двуспальная кровать у стены с рисунком из крупных листьев',
    }),
    roomPhoto('room-side-4', {
      it: 'Letto con asciugamani piegati, decorazione botanica e armadio verde',
      en: 'Bed with folded towels, botanical wall art and a green wardrobe',
      fr: 'Lit avec serviettes pliées, décor botanique et armoire verte',
      ru: 'Кровать со сложенными полотенцами, растительный рисунок и зелёный шкаф',
    }),
  ],
  [
    roomCover('room-economy', {
      it: 'Letto matrimoniale, poltrona verde e parquet a spina di pesce',
      en: 'Double bed, green armchair and herringbone parquet',
      fr: 'Lit double, fauteuil vert et parquet en chevrons',
      ru: 'Двуспальная кровать, зелёное кресло и паркет ёлочкой',
    }),
    roomPhoto('room-economy-2', {
      it: 'Letto con copriletto a fantasia e scrittoio vicino alla finestra',
      en: 'Bed with a patterned cover and writing desk by the window',
      fr: 'Lit au couvre-lit à motifs et bureau près de la fenêtre',
      ru: 'Кровать с узорным покрывалом и письменный стол у окна',
    }),
    roomPhoto('room-economy-3', {
      it: 'Letto con testata verde scuro davanti a una parete decorata',
      en: 'Bed with a dark green headboard against a patterned wall',
      fr: 'Lit à tête de lit vert foncé devant un mur décoré',
      ru: 'Кровать с тёмно-зелёным изголовьем у узорной стены',
    }),
    roomPhoto('room-economy-4', {
      it: 'Camera con grandi finestre, divano e letto a righe chiare',
      en: 'Room with large windows, a sofa and a lightly striped bedcover',
      fr: 'Chambre avec grandes fenêtres, canapé et couvre-lit à rayures claires',
      ru: 'Номер с большими окнами, диваном и светлым полосатым покрывалом',
    }),
  ],
  [
    roomCover('room-family', {
      it: 'Camera da letto con copriletto grigio, finestra e poltrona a righe',
      en: 'Bedroom with a grey bedspread, window and striped armchair',
      fr: 'Chambre avec couvre-lit gris, fenêtre et fauteuil rayé',
      ru: 'Спальня с серым покрывалом, окном и полосатым креслом',
    }, 1024, 768),
    roomPhoto('room-family-2', {
      it: 'Seconda camera da letto con copriletto floreale e poltrona a righe gialle',
      en: 'Second bedroom with a floral bedspread and yellow striped armchair',
      fr: 'Deuxième chambre avec couvre-lit fleuri et fauteuil à rayures jaunes',
      ru: 'Вторая спальня с цветочным покрывалом и креслом в жёлтую полоску',
    }, 1024, 768),
    roomPhoto('room-family-3', {
      it: 'Salottino dell’alloggio con divano chiaro e pavimento in legno',
      en: 'Sitting area in the accommodation with a pale sofa and wooden floor',
      fr: 'Coin salon du logement avec canapé clair et parquet',
      ru: 'Зона отдыха со светлым диваном и деревянным полом',
    }, 1024, 768),
    roomPhoto('room-family-4', {
      it: 'Vista dalla finestra sulle cupole della Chiesa Russa di Sanremo',
      en: 'View from the window of the domes of Sanremo’s Russian Church',
      fr: 'Vue depuis la fenêtre sur les coupoles de l’église russe de Sanremo',
      ru: 'Вид из окна на купола Русской церкви в Сан-Ремо',
    }, 768, 1024),
  ],
];
