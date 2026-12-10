const officialSite = 'https://www.lollihotel.it';

const sources = {
  history: officialSite + '/storia-lolli-hotel-sanremo-albergo/',
  welcome: officialSite + '/laccoglienza-al-lolli-palace/',
  services: officialSite + '/servizi-del-lolli-hotel/',
  cycling: officialSite + '/lolli-palace-hotel-sanremo-direttamente-sulla-pista-ciclabile/',
  outdoor: officialSite + '/siamo-sponsor-di-sanremo-outdoor/',
  quality: officialSite + '/ospitalita-italiana-lolli-hotel-sanremo-certificato/',
};
const qualityProgram = 'https://www.isnart.it/it/ospitalita-italiana/';
const qualityCertificate = '/images/ospitalita-italiana-attestato-2016.jpg';
const liguriaCyclingGuide = 'https://lamialiguria.it/2025/03/mountain-bike-vista-mare/';

export const guideContent = {
  it: {
    history: {
      title: 'La storia del Lolli Palace Hotel',
      description: 'Dal Palazzo Riviera alla gestione della famiglia Lolli, scopri la storia del Lolli Palace Hotel di Sanremo dal 1938.',
      intro: 'La storia del Lolli Palace Hotel è legata a Palazzo Riviera, uno storico edificio Liberty, e alla famiglia Lolli, che accoglie ospiti a Sanremo dal 1938.',
      sections: [
        {
          heading: 'Palazzo Riviera',
          paragraphs: ['Il palazzo fu sede di uno dei primi alberghi di Sanremo. In seguito venne trasformato in appartamenti. Con il lavoro della famiglia Lolli, gran parte dell’edificio tornò alla sua funzione originaria di albergo.'],
        },
        {
          heading: 'La famiglia Lolli',
          paragraphs: ['Andrea e Fiorenza hanno coltivato il progetto di riportare l’ospitalità a Palazzo Riviera. Il loro lavoro è proseguito con i figli Claudia, Paola e Alberto.'],
        },
      ],
      source: sources.history,
    },
    welcome: {
      title: 'L’accoglienza al Lolli Palace',
      description: 'Dalla colazione sul mare ai consigli della reception, scopri come trascorrere una giornata al Lolli Palace Hotel a Sanremo.',
      intro: 'Una giornata al Lolli Palace può iniziare con la colazione nella sala affacciata sul mare e proseguire con una passeggiata in città o una gita nell’entroterra.',
      sections: [
        {
          heading: 'Il mattino in hotel',
          paragraphs: ['Fai colazione nella sala al secondo piano oppure chiedi del servizio in camera. La reception può aiutarti a scegliere come trascorrere la giornata, dalla costa ligure alla vicina Costa Azzurra.'],
        },
        {
          heading: 'Una giornata al mare',
          paragraphs: ['D’estate puoi informarti alla reception sulle spiagge convenzionate di fronte all’hotel. Se preferisci restare al Lolli Palace, il solarium all’ultimo piano è a disposizione degli ospiti.'],
        },
      ],
      source: sources.welcome,
    },
    services: {
      title: 'Accoglienza e servizi a Sanremo',
      description: 'Informazioni su reception, Wi-Fi, solarium, palestra, parcheggio su prenotazione e servizi su richiesta al Lolli Palace Hotel.',
      intro: 'La reception è aperta 24 ore su 24. Qui puoi chiedere informazioni sul soggiorno, prenotare il parcheggio o organizzare un servizio prima dell’arrivo.',
      sections: [
        {
          heading: 'In camera e negli spazi comuni',
          paragraphs: ['Il Wi-Fi è gratuito in tutto l’hotel. La struttura è non fumatori e dispone di ascensore, deposito bagagli e aria condizionata.'],
          items: ['Ristorante panoramico e lounge bar', 'Solarium e area fitness', 'Camere familiari, junior suite e cassaforte'],
        },
        {
          heading: 'Parcheggio e servizi su richiesta',
          paragraphs: ['Di fronte all’hotel c’è un parcheggio pubblico. Il parcheggio privato e il servizio di parcheggio con addetto sono a pagamento e su prenotazione.'],
          items: ['Servizio in camera e lavanderia su richiesta', 'Pranzo al sacco su richiesta', 'Babysitting a pagamento e noleggio bici convenzionato'],
        },
      ],
      source: sources.services,
    },
    cycling: {
      title: 'La pista ciclabile del Ponente Ligure',
      description: 'Percorri la pista ciclabile sul mare da Sanremo. Scopri il tratto tra Ospedaletti e San Lorenzo al Mare e i servizi per chi viaggia in bici.',
      intro: 'Il Lolli Palace Hotel si affaccia sulla ciclabile della Riviera. Tra Ospedaletti e San Lorenzo al Mare il percorso segue la costa per circa 24 chilometri pianeggianti.',
      sections: [
        {
          heading: 'In bici o a piedi lungo la costa',
          paragraphs: ['Da Sanremo puoi partire in entrambe le direzioni e fermarti nei paesi lungo il mare. Il tratto costiero è percorribile anche a piedi.'],
        },
        {
          heading: 'Noleggio, custodia e assistenza',
          paragraphs: ['Di fronte all’hotel c’è un noleggio convenzionato con bici da città, mountain bike e opzioni per bambini. Se porti la tua bici, chiedi alla reception della custodia in hotel e dell’assistenza per piccoli interventi. Puoi anche richiedere un pranzo al sacco.'],
        },
      ],
      source: sources.cycling,
    },
    outdoor: {
      title: 'Sanremo Outdoor e l’entroterra',
      description: 'Trekking, mountain bike e altre attività all’aperto tra Sanremo e la Riviera dei Fiori, dal mare ai sentieri dell’entroterra.',
      intro: 'Alle spalle di Sanremo, l’entroterra della Riviera dei Fiori offre percorsi per escursionisti, ciclisti e chi vuole trascorrere una giornata all’aperto.',
      sections: [
        {
          heading: 'Dalla costa ai sentieri',
          paragraphs: ['Nell’entroterra puoi praticare trekking, mountain bike, trail running ed equitazione. Alla reception puoi chiedere indicazioni per scegliere un’uscita adatta alla stagione e alla tua esperienza.'],
        },
        {
          heading: 'Il progetto Sanremo Outdoor',
          paragraphs: ['Il Lolli Palace ha sostenuto Sanremo Outdoor, una rete tra il Comune di Sanremo, enti pubblici e operatori locali nata per promuovere le attività all’aria aperta e valorizzare i percorsi del territorio.'],
        },
      ],
      source: sources.outdoor,
      links: [{ label: 'Itinerari in mountain bike in Liguria', href: liguriaCyclingGuide }],
    },
    quality: {
      title: 'Ospitalità Italiana al Lolli Palace',
      description: 'Scopri che cos’è il marchio Ospitalità Italiana e il riferimento alla certificazione nelle pagine storiche del Lolli Palace Hotel.',
      intro: 'Ospitalità Italiana è un marchio promosso dalle Camere di Commercio per valutare la qualità delle strutture ricettive e della ristorazione in Italia.',
      sections: [
        {
          heading: 'Il marchio e la struttura',
          paragraphs: ['Nell’attestato pubblicato dall’hotel nel 2016, la Camera di Commercio di Imperia riconosce al Lolli Palace Hotel di Sanremo il marchio Ospitalità Italiana. Per conoscere lo stato attuale della certificazione, contatta la reception.'],
        },
      ],
      source: sources.quality,
      links: [
        { label: 'Attestato pubblicato nel 2016 (JPG, italiano)', file: qualityCertificate },
        { label: 'Informazioni sul marchio Ospitalità Italiana', href: qualityProgram },
      ],
    },
  },
  en: {
    history: {
      title: 'The history of Lolli Palace Hotel',
      description: 'Discover the history of the Art Nouveau Palazzo Riviera and the Lolli family, who have welcomed guests to Sanremo since 1938.',
      intro: 'The story of Lolli Palace Hotel begins with the Art Nouveau Palazzo Riviera and the Lolli family, who have welcomed guests in Sanremo since 1938.',
      sections: [
        {
          heading: 'Palazzo Riviera',
          paragraphs: ['The building once housed one of Sanremo’s first hotels. It later became apartments. The Lolli family returned much of the property to its original use as a hotel.'],
        },
        {
          heading: 'The Lolli family',
          paragraphs: ['Andrea and Fiorenza worked to bring hotel guests back to Palazzo Riviera. Their children Claudia, Paola and Alberto continued the project.'],
        },
      ],
      source: sources.history,
    },
    welcome: {
      title: 'A welcome at Lolli Palace',
      description: 'From breakfast overlooking the sea to day-trip advice from reception, discover how to spend a day at Lolli Palace Hotel in Sanremo.',
      intro: 'Begin your day with breakfast overlooking the sea, then take a walk through Sanremo or set out for the hills behind the Riviera.',
      sections: [
        {
          heading: 'A morning at the hotel',
          paragraphs: ['Have breakfast in the dining room on the second floor or ask about room service. Reception can suggest ways to spend the day, from the Ligurian coast to the nearby French Riviera.'],
        },
        {
          heading: 'A day by the sea',
          paragraphs: ['Ask reception in summer about the partner beaches across from the hotel. If you feel like staying at Lolli Palace, the top-floor sun terrace is open to hotel guests.'],
        },
      ],
      source: sources.welcome,
    },
    services: {
      title: 'Reception and hotel services in Sanremo',
      description: 'Find information on reception, Wi-Fi, the sun terrace, gym, advance parking reservations and services on request at Lolli Palace Hotel.',
      intro: 'Reception is open 24 hours a day. Ask about your stay, book parking or arrange a service before you arrive.',
      sections: [
        {
          heading: 'In the rooms and around the hotel',
          paragraphs: ['Wi-Fi is free throughout the hotel. The property is non-smoking and has a lift, luggage storage and air conditioning.'],
          items: ['Sea-view restaurant and lounge bar', 'Sun terrace and gym', 'Family rooms, junior suites and safe'],
        },
        {
          heading: 'Parking and services on request',
          paragraphs: ['Public parking is available opposite the hotel. Private and valet parking are available for a fee by advance reservation.'],
          items: ['Room service and laundry on request', 'Packed lunch on request', 'Paid babysitting and partner bike hire'],
        },
      ],
      source: sources.services,
    },
    cycling: {
      title: 'The western Ligurian cycle path',
      description: 'Cycle along the coast from Sanremo. Discover the route between Ospedaletti and San Lorenzo al Mare and the hotel’s cycling services.',
      intro: 'Lolli Palace Hotel overlooks the Riviera cycle path. The section between Ospedaletti and San Lorenzo al Mare follows around 24 kilometres of flat coastline.',
      sections: [
        {
          heading: 'By bike or on foot along the shore',
          paragraphs: ['Set out from Sanremo in either direction and stop in the small towns along the coast. The seafront section is also open to walkers.'],
        },
        {
          heading: 'Bike hire, storage and assistance',
          paragraphs: ['A partner shop across from the hotel hires out city bikes, mountain bikes and options for children. If you bring your own bike, ask reception about storage and assistance with small repairs. You can also request a packed lunch.'],
        },
      ],
      source: sources.cycling,
    },
    outdoor: {
      title: 'Sanremo Outdoor and the inland hills',
      description: 'Discover hiking, mountain biking and other outdoor activities between Sanremo, the Riviera dei Fiori and its inland trails.',
      intro: 'Behind Sanremo, the Riviera dei Fiori has inland trails for walkers, cyclists and anyone looking to spend the day outdoors.',
      sections: [
        {
          heading: 'From the coast to the trails',
          paragraphs: ['Try hiking, mountain biking, trail running or horse riding in the hills. Reception can help you choose an outing to suit the season and your experience.'],
        },
        {
          heading: 'The Sanremo Outdoor project',
          paragraphs: ['Lolli Palace supported Sanremo Outdoor, a project that brought together the Municipality of Sanremo, public bodies and local businesses to promote outdoor activities and care for trails in the area.'],
        },
      ],
      source: sources.outdoor,
      links: [{ label: 'Mountain biking routes in Liguria', href: liguriaCyclingGuide }],
    },
    quality: {
      title: 'Ospitalità Italiana at Lolli Palace',
      description: 'Learn about Ospitalità Italiana, the Italian hospitality quality mark featured in the hotel’s historical pages.',
      intro: 'Ospitalità Italiana is a quality mark promoted by the Italian Chambers of Commerce to assess hotels and restaurants in Italy.',
      sections: [
        {
          heading: 'The quality mark and the hotel',
          paragraphs: ['The certificate published by the hotel in 2016 shows that the Imperia Chamber of Commerce awarded the Ospitalità Italiana mark to Lolli Palace Hotel in Sanremo. Contact reception to check the current status of the certification.'],
        },
      ],
      source: sources.quality,
      links: [
        { label: 'Certificate published in 2016 (JPG, Italian)', file: qualityCertificate },
        { label: 'About the Ospitalità Italiana quality mark', href: qualityProgram },
      ],
    },
  },
  fr: {
    history: {
      title: 'L’histoire du Lolli Palace Hotel',
      description: 'Découvrez l’histoire du Palazzo Riviera, édifice Art nouveau de Sanremo, et de la famille Lolli, qui accueille des voyageurs depuis 1938.',
      intro: 'L’histoire du Lolli Palace Hotel est liée au Palazzo Riviera, un édifice Art nouveau, et à la famille Lolli, qui reçoit des voyageurs à Sanremo depuis 1938.',
      sections: [
        {
          heading: 'Le Palazzo Riviera',
          paragraphs: ['Le bâtiment a abrité l’un des premiers hôtels de Sanremo, avant d’être transformé en appartements. La famille Lolli a rendu à une grande partie de l’édifice sa vocation hôtelière.'],
        },
        {
          heading: 'La famille Lolli',
          paragraphs: ['Andrea et Fiorenza ont porté le projet de rouvrir le Palazzo Riviera aux voyageurs. Leurs enfants Claudia, Paola et Alberto ont poursuivi leur travail.'],
        },
      ],
      source: sources.history,
    },
    welcome: {
      title: 'L’accueil au Lolli Palace',
      description: 'Du petit-déjeuner face à la mer aux conseils de la réception, découvrez comment passer une journée au Lolli Palace Hotel à Sanremo.',
      intro: 'Commencez la journée par un petit-déjeuner face à la mer, puis partez flâner dans Sanremo ou explorer les collines de l’arrière-pays.',
      sections: [
        {
          heading: 'Une matinée à l’hôtel',
          paragraphs: ['Prenez votre petit-déjeuner dans la salle au deuxième étage ou renseignez-vous sur le service en chambre. La réception peut vous conseiller sur les sorties à la journée, du littoral ligure à la Côte d’Azur toute proche.'],
        },
        {
          heading: 'Une journée au bord de la mer',
          paragraphs: ['En été, demandez à la réception des informations sur les plages partenaires face à l’hôtel. Si vous préférez rester au Lolli Palace, le solarium au dernier étage est à la disposition des clients.'],
        },
      ],
      source: sources.welcome,
    },
    services: {
      title: 'Accueil et services à Sanremo',
      description: 'Réception, Wi-Fi, solarium, salle de sport, parking sur réservation et services sur demande au Lolli Palace Hotel.',
      intro: 'La réception est ouverte 24 h sur 24. Vous pouvez vous renseigner sur votre séjour, réserver une place de parking ou organiser un service avant votre arrivée.',
      sections: [
        {
          heading: 'Dans les chambres et à l’hôtel',
          paragraphs: ['Le Wi-Fi est gratuit dans tout l’hôtel. L’établissement est non-fumeur et dispose d’un ascenseur, d’une bagagerie et de la climatisation.'],
          items: ['Restaurant panoramique et bar lounge', 'Solarium et salle de sport', 'Chambres familiales, suites junior et coffre-fort'],
        },
        {
          heading: 'Parking et services sur demande',
          paragraphs: ['Un parking public se trouve en face de l’hôtel. Le parking privé et le service de voiturier sont payants et sur réservation.'],
          items: ['Service en chambre et blanchisserie sur demande', 'Panier-repas sur demande', 'Garde d’enfants payante et location de vélos chez un partenaire'],
        },
      ],
      source: sources.services,
    },
    cycling: {
      title: 'La piste cyclable du Ponant ligure',
      description: 'Découvrez la piste cyclable qui longe la mer depuis Sanremo, le tronçon entre Ospedaletti et San Lorenzo al Mare et les services pour les cyclistes.',
      intro: 'Le Lolli Palace Hotel donne sur la piste cyclable de la Riviera. Entre Ospedaletti et San Lorenzo al Mare, elle suit le littoral sur environ 24 kilomètres de terrain plat.',
      sections: [
        {
          heading: 'Le long du littoral, à vélo ou à pied',
          paragraphs: ['Depuis Sanremo, partez dans l’une ou l’autre direction et faites halte dans les villages du littoral. Le tronçon en bord de mer est aussi accessible à pied.'],
        },
        {
          heading: 'Location, rangement et assistance',
          paragraphs: ['Un loueur partenaire en face de l’hôtel propose des vélos de ville, des VTT et des options pour les enfants. Si vous apportez votre vélo, renseignez-vous à la réception sur le rangement et l’assistance pour les petites réparations. Vous pouvez également demander un panier-repas.'],
        },
      ],
      source: sources.cycling,
    },
    outdoor: {
      title: 'Sanremo Outdoor et l’arrière-pays',
      description: 'Randonnée, VTT et autres activités en plein air autour de Sanremo, du littoral de la Riviera dei Fiori aux sentiers de l’arrière-pays.',
      intro: 'Derrière Sanremo, les collines de la Riviera dei Fiori offrent des itinéraires pour les randonneurs, les cyclistes et les amateurs de plein air.',
      sections: [
        {
          heading: 'Du littoral aux sentiers',
          paragraphs: ['L’arrière-pays se prête à la randonnée, au VTT, à la course en sentier et à l’équitation. La réception peut vous aider à choisir une sortie adaptée à la saison et à votre expérience.'],
        },
        {
          heading: 'Le projet Sanremo Outdoor',
          paragraphs: ['Le Lolli Palace a soutenu Sanremo Outdoor, un projet réunissant la ville de Sanremo, des organismes publics et des acteurs locaux pour encourager les activités en plein air et valoriser les sentiers du territoire.'],
        },
      ],
      source: sources.outdoor,
      links: [{ label: 'Itinéraires VTT en Ligurie', href: liguriaCyclingGuide }],
    },
    quality: {
      title: 'Ospitalità Italiana au Lolli Palace',
      description: 'Découvrez le label de qualité Ospitalità Italiana présenté dans les pages historiques du Lolli Palace Hotel.',
      intro: 'Ospitalità Italiana est un label promu par les Chambres de commerce pour évaluer la qualité des hébergements et des restaurants en Italie.',
      sections: [
        {
          heading: 'Le label et l’hôtel',
          paragraphs: ['L’attestation publiée par l’hôtel en 2016 indique que la Chambre de commerce d’Imperia a décerné le label Ospitalità Italiana au Lolli Palace Hotel de Sanremo. Contactez la réception pour connaître le statut actuel de la certification.'],
        },
      ],
      source: sources.quality,
      links: [
        { label: 'Attestation publiée en 2016 (JPG, en italien)', file: qualityCertificate },
        { label: 'En savoir plus sur le label Ospitalità Italiana', href: qualityProgram },
      ],
    },
  },
  ru: {
    history: {
      title: 'История отеля Lolli Palace',
      description: 'История дворца Palazzo Riviera в стиле модерн и семьи Лолли, которая принимает гостей в Сан-Ремо с 1938 года.',
      intro: 'История Lolli Palace связана с дворцом Palazzo Riviera в стиле модерн и семьёй Лолли, которая принимает гостей в Сан-Ремо с 1938 года.',
      sections: [
        {
          heading: 'Дворец Palazzo Riviera',
          paragraphs: ['В этом здании находилась одна из первых гостиниц Сан-Ремо. Позднее его переоборудовали под квартиры. Семья Лолли вернула большей части дворца его гостиничное назначение.'],
        },
        {
          heading: 'Семья Лолли',
          paragraphs: ['Андреа и Фьоренца работали над тем, чтобы Palazzo Riviera вновь стал принимать путешественников. Их дело продолжили дети Клаудия, Паола и Альберто.'],
        },
      ],
      source: sources.history,
    },
    welcome: {
      title: 'Гостеприимство Lolli Palace',
      description: 'Завтрак с видом на море и советы сотрудников отеля помогут спланировать день в Сан-Ремо и на Лигурийской Ривьере.',
      intro: 'Начните день с завтрака с видом на море, а затем прогуляйтесь по Сан-Ремо или отправьтесь в холмы Лигурийской Ривьеры.',
      sections: [
        {
          heading: 'Утро в отеле',
          paragraphs: ['Позавтракайте в зале на втором этаже или уточните, как заказать завтрак в номер. На стойке регистрации подскажут, куда съездить на день, от лигурийского побережья до соседнего Лазурного Берега.'],
        },
        {
          heading: 'День у моря',
          paragraphs: ['Летом на стойке регистрации можно узнать о пляжах-партнёрах напротив отеля. Если вы предпочитаете остаться в Lolli Palace, поднимитесь на открытую для гостей террасу на верхнем этаже.'],
        },
      ],
      source: sources.welcome,
    },
    services: {
      title: 'Стойка регистрации и услуги отеля',
      description: 'Стойка регистрации, Wi-Fi, терраса, тренажёрный зал, парковка по предварительному бронированию и услуги по запросу в Lolli Palace Hotel.',
      intro: 'Стойка регистрации работает круглосуточно. Уточните детали проживания, забронируйте парковку или закажите нужную услугу до приезда.',
      sections: [
        {
          heading: 'В номере и в отеле',
          paragraphs: ['На всей территории отеля доступен бесплатный Wi-Fi. В отеле запрещено курить. Есть лифт, камера хранения багажа и кондиционеры.'],
          items: ['Панорамный ресторан и лаунж-бар', 'Терраса для загара и тренажёрный зал', 'Семейные номера, полулюксы и сейф'],
        },
        {
          heading: 'Парковка и услуги по запросу',
          paragraphs: ['Напротив отеля есть общественная парковка. Частная парковка и услуги парковщика предоставляются за плату по предварительному бронированию.'],
          items: ['Обслуживание в номере и прачечная по запросу', 'Обед с собой по запросу', 'Платные услуги няни и прокат велосипедов у партнёра отеля'],
        },
      ],
      source: sources.services,
    },
    cycling: {
      title: 'Велодорожка западной Лигурии',
      description: 'Веломаршрут вдоль моря из Сан-Ремо, участок между Оспедалетти и Сан-Лоренцо-аль-Маре и услуги отеля для велосипедистов.',
      intro: 'Lolli Palace Hotel выходит к велодорожке Ривьеры. Между Оспедалетти и Сан-Лоренцо-аль-Маре вдоль побережья проходит около 24 километров ровной трассы.',
      sections: [
        {
          heading: 'На велосипеде или пешком вдоль моря',
          paragraphs: ['Из Сан-Ремо можно отправиться в любом направлении и остановиться в прибрежных городках. Вдоль моря также можно пройти пешком.'],
        },
        {
          heading: 'Прокат, хранение и помощь',
          paragraphs: ['В прокате напротив отеля есть городские и горные велосипеды, а также варианты для детей. Если вы привезли свой велосипед, спросите на стойке регистрации о хранении и помощи с мелким ремонтом. Можно также заказать обед с собой.'],
        },
      ],
      source: sources.cycling,
    },
    outdoor: {
      title: 'Sanremo Outdoor и окрестности',
      description: 'Пешие прогулки, горные велосипеды и другие занятия на свежем воздухе от побережья Сан-Ремо до троп Лигурийской Ривьеры.',
      intro: 'В холмах за Сан-Ремо есть маршруты для пеших прогулок, велосипедных поездок и отдыха на свежем воздухе.',
      sections: [
        {
          heading: 'От побережья к горным тропам',
          paragraphs: ['В окрестностях популярны пешие походы, горные велосипеды, бег по пересечённой местности и верховая езда. На стойке регистрации помогут выбрать маршрут с учётом сезона и вашего опыта.'],
        },
        {
          heading: 'Проект Sanremo Outdoor',
          paragraphs: ['Lolli Palace поддержал проект Sanremo Outdoor, который объединил муниципалитет Сан-Ремо, общественные организации и местные предприятия для развития отдыха на природе и ухода за тропами.'],
        },
      ],
      source: sources.outdoor,
      links: [{ label: 'Маршруты для горных велосипедов в Лигурии', href: liguriaCyclingGuide }],
    },
    quality: {
      title: 'Ospitalità Italiana в Lolli Palace',
      description: 'Что означает итальянский знак качества Ospitalità Italiana, которому посвящена страница на первоначальном сайте Lolli Palace Hotel.',
      intro: 'Ospitalità Italiana — знак качества, который продвигают торговые палаты для оценки гостиниц и ресторанов в Италии.',
      sections: [
        {
          heading: 'Знак качества и отель',
          paragraphs: ['В свидетельстве, опубликованном отелем в 2016 году, указано, что Торговая палата Империи присвоила отелю Lolli Palace Hotel в Сан-Ремо знак качества Ospitalità Italiana. Текущий статус сертификации можно уточнить на стойке регистрации.'],
        },
      ],
      source: sources.quality,
      links: [
        { label: 'Свидетельство, опубликованное в 2016 году (JPG, на итальянском)', file: qualityCertificate },
        { label: 'О знаке качества Ospitalità Italiana', href: qualityProgram },
      ],
    },
  },
};
