const menuSource = 'https://www.lollihotel.it/menu-ristorante-liberty-hotel-lolli-sanremo-3/';
const menuLink = menuSource + '#menu';
const lastMinuteSource = 'https://www.lollihotel.it/last-minute-hotel-albergo-sanremo/';

export const diningOfferContent = {
  it: {
    menu: {
      title: 'Menù e carta dei vini del Liberty',
      description: 'Scopri alcuni piatti della cucina ligure e i vini presentati dal ristorante Liberty di Sanremo.',
      intro: 'Il Liberty propone cucina ligure e mediterranea con prodotti di stagione. Consulta gli esempi dalla carta dell’hotel e chiedi al personale quali piatti sono disponibili il giorno della visita.',
      sections: [
        {
          heading: 'Dalla cucina',
          paragraphs: ['Tra i primi piatti presentati nel menù dell’hotel ci sono:'],
          items: [
            'Trenette al pesto con fagiolini e patate.',
            'Ravioli del plin con burro e salvia.',
            'Tagliolini fatti in casa con zucchine trombetta e gamberi.',
          ],
        },
        {
          heading: 'Carta dei vini',
          paragraphs: ['Nella carta pubblicata dall’hotel trovi vini liguri come il Rossese di Dolceacqua, il Pigato e il Vermentino. Chiedi al personale quali etichette sono disponibili e quali si abbinano al piatto che hai scelto.'],
        },
        {
          heading: 'Prima di ordinare',
          paragraphs: ['Chiedi al ristorante il menù del giorno e i prezzi aggiornati. Segnala al personale eventuali allergie o intolleranze prima di ordinare.'],
        },
      ],
      source: menuSource,
      links: [{ label: 'Consulta il menù e la carta dei vini pubblicati dall’hotel', href: menuLink }],
    },
    lastMinute: {
      title: 'Soggiorni last minute a Sanremo',
      description: 'Consulta la disponibilità e le tariffe per un soggiorno a breve al Lolli Palace Hotel di Sanremo.',
      intro: 'Scegli le date e il numero di ospiti per vedere le camere disponibili per il tuo prossimo soggiorno a Sanremo.',
      sections: [
        {
          heading: 'Verifica le date',
          paragraphs: ['Il motore di prenotazione mostra le camere, i prezzi e le condizioni applicabili alle date e agli ospiti selezionati. Controlla cosa include la tariffa e le condizioni di cancellazione prima di prenotare.'],
        },
        {
          heading: 'Chiedi alla reception',
          paragraphs: ['Se hai date flessibili o viaggi con bambini, la reception può aiutarti a scegliere il periodo e la camera.'],
        },
      ],
      source: lastMinuteSource,
    },
  },
  en: {
    menu: {
      title: 'Liberty menu and wine list',
      description: 'Explore examples of Ligurian dishes and wines from Liberty Restaurant in Sanremo.',
      intro: 'Liberty serves Ligurian and Mediterranean cooking with seasonal ingredients. Explore examples from the hotel’s menu and ask the team what is available on the day of your visit.',
      sections: [
        {
          heading: 'From the kitchen',
          paragraphs: ['Pasta dishes listed on the hotel’s menu include:'],
          items: [
            'Trenette with pesto, green beans and potatoes.',
            'Plin ravioli with butter and sage.',
            'Homemade tagliolini with trombetta courgettes and prawns.',
          ],
        },
        {
          heading: 'Wine list',
          paragraphs: ['The hotel’s published list features Ligurian wines such as Rossese di Dolceacqua, Pigato and Vermentino. Ask the team which wines are available and what pairs well with your chosen dish.'],
        },
        {
          heading: 'Before you order',
          paragraphs: ['Ask the restaurant for the menu of the day and current prices. Tell the team about any food allergies or intolerances before you order.'],
        },
      ],
      source: menuSource,
      links: [{ label: 'View the hotel’s published menu and wine list (Italian)', href: menuLink }],
    },
    lastMinute: {
      title: 'Last-minute stays in Sanremo',
      description: 'Check room availability and rates for a short-notice stay at Lolli Palace Hotel in Sanremo.',
      intro: 'Choose your dates and number of guests to find available rooms for your next stay in Sanremo.',
      sections: [
        {
          heading: 'Check your dates',
          paragraphs: ['The booking engine shows rooms, prices and conditions for your chosen dates and guests. Check what is included and review the cancellation terms before booking.'],
        },
        {
          heading: 'Ask reception',
          paragraphs: ['If your dates are flexible or you are travelling with children, reception can help you choose when to stay and which room to book.'],
        },
      ],
      source: lastMinuteSource,
    },
  },
  fr: {
    menu: {
      title: 'Menu et carte des vins du Liberty',
      description: 'Découvrez quelques plats ligures et vins présentés par le restaurant Liberty à Sanremo.',
      intro: 'Le Liberty propose une cuisine ligure et méditerranéenne à base de produits de saison. Découvrez des exemples tirés du menu de l’hôtel et demandez à l’équipe quels plats sont servis le jour de votre visite.',
      sections: [
        {
          heading: 'En cuisine',
          paragraphs: ['Parmi les plats de pâtes présentés sur le menu de l’hôtel figurent :'],
          items: [
            'Trenette au pesto, avec haricots verts et pommes de terre.',
            'Raviolis del plin au beurre et à la sauge.',
            'Tagliolini maison aux courgettes trombetta et aux crevettes.',
          ],
        },
        {
          heading: 'Carte des vins',
          paragraphs: ['La carte publiée par l’hôtel présente notamment le Rossese di Dolceacqua, le Pigato et le Vermentino, trois vins ligures. Demandez à l’équipe quels vins sont disponibles et lequel accompagnera votre plat.'],
        },
        {
          heading: 'Avant de commander',
          paragraphs: ['Demandez au restaurant le menu du jour et les tarifs en vigueur. Signalez vos allergies ou intolérances alimentaires à l’équipe avant de commander.'],
        },
      ],
      source: menuSource,
      links: [{ label: 'Consulter le menu et la carte des vins publiés par l’hôtel (en italien)', href: menuLink }],
    },
    lastMinute: {
      title: 'Séjours de dernière minute à Sanremo',
      description: 'Vérifiez les chambres disponibles et les tarifs pour un séjour de dernière minute au Lolli Palace Hotel de Sanremo.',
      intro: 'Choisissez vos dates et le nombre de voyageurs pour voir les chambres disponibles pour votre prochain séjour à Sanremo.',
      sections: [
        {
          heading: 'Vérifier les dates',
          paragraphs: ['Le moteur de réservation affiche les chambres, les tarifs et les conditions correspondant à vos dates et au nombre de voyageurs. Vérifiez ce qui est inclus et les conditions d’annulation avant de réserver.'],
        },
        {
          heading: 'Demander conseil à la réception',
          paragraphs: ['Si vos dates sont flexibles ou si vous voyagez avec des enfants, la réception peut vous aider à choisir votre période de séjour et votre chambre.'],
        },
      ],
      source: lastMinuteSource,
    },
  },
  ru: {
    menu: {
      title: 'Меню и винная карта ресторана Liberty',
      description: 'Примеры блюд лигурийской кухни и вин из карты ресторана Liberty в Сан-Ремо.',
      intro: 'В Liberty готовят блюда лигурийской и средиземноморской кухни из сезонных продуктов. Здесь собраны примеры из меню отеля. О блюдах, доступных в день визита, можно узнать у сотрудников ресторана.',
      sections: [
        {
          heading: 'Блюда ресторана',
          paragraphs: ['В опубликованном меню отеля встречаются такие блюда из пасты:'],
          items: [
            'Тренетте с песто, зелёной фасолью и картофелем.',
            'Равиоли дель плин со сливочным маслом и шалфеем.',
            'Домашние тальолини с кабачками тромбетта и креветками.',
          ],
        },
        {
          heading: 'Винная карта',
          paragraphs: ['В опубликованной винной карте представлены лигурийские вина Rossese di Dolceacqua, Pigato и Vermentino. Сотрудники подскажут, какие вина доступны и что подойдёт к выбранному блюду.'],
        },
        {
          heading: 'Перед заказом',
          paragraphs: ['Уточните в ресторане меню дня и действующие цены. Перед заказом сообщите сотрудникам о пищевых аллергиях или непереносимости продуктов.'],
        },
      ],
      source: menuSource,
      links: [{ label: 'Посмотреть опубликованные отелем меню и винную карту (на итальянском)', href: menuLink }],
    },
    lastMinute: {
      title: 'Бронирование в последний момент в Сан-Ремо',
      description: 'Проверьте наличие номеров и цены на ближайшие даты в Lolli Palace Hotel в Сан-Ремо.',
      intro: 'Выберите даты и число гостей, чтобы узнать, какие номера свободны для вашей ближайшей поездки в Сан-Ремо.',
      sections: [
        {
          heading: 'Проверить даты',
          paragraphs: ['Система бронирования показывает номера, цены и условия для выбранных дат и числа гостей. Перед бронированием проверьте, что входит в тариф и каковы условия отмены.'],
        },
        {
          heading: 'Спросить на стойке регистрации',
          paragraphs: ['Если вы можете менять даты или путешествуете с детьми, сотрудники стойки регистрации помогут подобрать период проживания и номер.'],
        },
      ],
      source: lastMinuteSource,
    },
  },
};
