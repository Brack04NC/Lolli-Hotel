import { hotel } from './hotel.mjs';

const sources = {
  qr: hotel.site + '/info-lolli-hotel-qr/',
  welcomeIt: hotel.site + '/benvenuti-qr/',
  welcomeEn: hotel.site + '/welcome-to-the-lolli-hotel-palace-qr/?lang=en',
  safeIt: hotel.site + '/safe-it-qr/',
  safeEn: hotel.site + '/safe-en-qr/?lang=en',
  contactIt: hotel.site + '/prenota-lolli-hotel-sanremo-2/',
  contactEn: hotel.site + '/book-now-lolli-hotel-sanremo/?lang=en',
  contactFr: hotel.site + '/prenota-lolli-hotel-sanremo/?lang=fr',
  contactRu: hotel.site + '/prenota-lolli-hotel-sanremo/?lang=ru',
};

const phone = 'tel:' + hotel.tel;
const whatsApp = 'https://wa.me/393518320111';

export const guestContent = {
  it: {
    qr: {
      title: 'Guida per gli ospiti',
      description: 'Scegli la lingua della guida del Lolli Palace Hotel per consultare orari, servizi e istruzioni per la cassaforte.',
      sections: [{
        heading: 'Scegli la lingua',
        paragraphs: ['Nella guida trovi gli orari dei servizi, i numeri interni e le istruzioni per la cassaforte della tua camera.'],
      }],
      source: sources.qr,
    },
    welcomeQr: {
      title: 'Benvenuti al Lolli Palace Hotel',
      description: 'Gli orari del Lolli Palace Hotel, i numeri interni e le informazioni per il tuo soggiorno a Sanremo.',
      intro: 'La famiglia Lolli e il personale ti danno il benvenuto a Sanremo.',
      sections: [
        {
          heading: 'Reception e Wi-Fi',
          paragraphs: ['La reception è aperta 24 ore su 24. Dal telefono della camera chiama il 9 per assistenza, informazioni sulla rete Wi-Fi o consigli su cosa visitare.'],
        },
        {
          heading: 'Colazione e ristorante',
          paragraphs: [
            'La sala panoramica al secondo piano ospita la colazione a buffet dalle 07:30 alle 10:30 e la cena del ristorante Liberty dalle 19:30 alle 21:00. La tariffa indicata per il buffet è di 14 €. Per la colazione in camera, chiama il 225 dal telefono della camera.',
          ],
        },
        {
          heading: 'Solarium, bar e palestra',
          paragraphs: ['Il solarium all’ultimo piano è aperto dalle 08:00 alle 21:30. Per un ordine al bar dalla terrazza, chiama il 9. Il lounge bar e la palestra si trovano al piano della reception.'],
        },
        {
          heading: 'Servizio in camera',
          paragraphs: ['Il servizio in camera è disponibile dalle 07:30 alle 21:00. Chiama il 9 per un ordine o per chiedere che il minibar venga rifornito di bevande.'],
        },
        {
          heading: 'Spiaggia e pista ciclabile',
          paragraphs: ['Chiedi in reception della convenzione con il Lido Fontana, di fronte all’hotel, e del voucher per il noleggio bici. La reception può aiutarti a organizzare la giornata.'],
        },
        {
          heading: 'Sconto fedeltà',
          paragraphs: ['L’hotel riserva uno sconto fedeltà alle prenotazioni dirette. Chiedi alla reception le condizioni e la tariffa per il tuo prossimo soggiorno.'],
        },
      ],
      source: sources.welcomeIt,
      links: [{ label: 'Chiama la reception', href: phone }],
    },
    safeQr: {
      title: 'Istruzioni per la cassaforte',
      description: 'Come impostare, chiudere e aprire i tre modelli di cassaforte nelle camere del Lolli Palace Hotel.',
      intro: 'Segui le istruzioni del modello che trovi in camera. Prima di riporre oggetti, prova il funzionamento della cassaforte vuota.',
      sections: [
        {
          heading: 'Tipo A con tasto L',
          paragraphs: ['A sportello aperto scegli un codice di 4–6 cifre.'],
          items: ['Per chiudere, digita il codice e premi L.', 'Per aprire, digita lo stesso codice.'],
        },
        {
          heading: 'Tipo B con tasti COMB ed ENTER',
          paragraphs: ['Per impostare il codice la prima volta, tieni premuto COMB per due secondi a sportello aperto. Quando si accende la spia verde NEW CODE, digita 4–6 cifre e premi ENTER.'],
          items: ['Per chiudere, digita il codice e premi ENTER.', 'Per aprire, digita lo stesso codice e premi ENTER.'],
        },
        {
          heading: 'Tipo C con tasti A e B',
          paragraphs: ['A sportello aperto premi il pulsante sul lato interno della porta. Quando si accende la spia gialla PROCEED, digita 4–6 cifre e premi B.'],
          items: [
            'Per chiudere, digita il codice, premi A e gira la maniglia in senso antiorario con la spia verde READY accesa. Quando la spia si spegne, controlla la chiusura.',
            'Per aprire, digita lo stesso codice, premi A e gira la maniglia in senso orario con la spia verde READY accesa. Se la spia si spegne prima di girare la maniglia, ripeti il passaggio.',
          ],
        },
        {
          heading: 'Assistenza dalla reception',
          paragraphs: ['Se la cassaforte è chiusa all’arrivo o hai bisogno di aiuto, chiama il 9 dal telefono della camera.'],
        },
      ],
      source: sources.safeIt,
      links: [{ label: 'Chiama la reception', href: phone }],
    },
    cookies: {
      title: 'Informativa sui cookie',
      description: 'Informazioni sui cookie, sulla navigazione e sui servizi esterni collegati al sito del Lolli Palace Hotel.',
      sections: [
        {
          heading: 'Navigazione sul sito',
          paragraphs: ['Pagine, caratteri, stili, foto, mappa statica e video sono serviti dal sito. La lingua dipende dall’indirizzo della pagina che scegli. La navigazione e la selezione della lingua funzionano senza cookie pubblicitari, di profilazione o di analisi delle visite.'],
        },
        {
          heading: 'Prenotazione e servizi esterni',
          paragraphs: [
            'Ericsoft si apre quando selezioni un link al motore di prenotazione o invii una ricerca di disponibilità. Il modulo comunica al motore le date, il numero di ospiti e la lingua scelti.',
            'I collegamenti a WhatsApp, mappe, recensioni e altri siti si attivano quando li selezioni. Ericsoft e gli altri servizi esterni gestiscono eventuali cookie secondo le informative disponibili sui rispettivi siti.',
          ],
        },
        {
          heading: 'Preferenze del browser',
          paragraphs: ['Nelle impostazioni del browser puoi vedere, cancellare o bloccare i cookie. Il blocco può incidere sul funzionamento dei servizi esterni.'],
        },
      ],
    },
    contact: {
      title: 'Contatti e prenotazioni',
      description: 'Contatta la reception del Lolli Palace Hotel a Sanremo per informazioni sul soggiorno o verifica la disponibilità online.',
      sections: [
        {
          heading: 'Reception',
          paragraphs: [`Puoi telefonare al ${hotel.phone} o scrivere a ${hotel.email}. La reception è aperta 24 ore su 24.`],
        },
        {
          heading: 'Prenotazioni e richieste sul soggiorno',
          paragraphs: ['Per consultare le camere disponibili per le tue date, apri il motore di prenotazione. Per richieste su bambini, gruppi, accessibilità o parcheggio, contatta direttamente la reception.'],
        },
        {
          heading: 'Indirizzo',
          paragraphs: [`${hotel.address}, ${hotel.postalCode} ${hotel.city} (IM), Italia.`],
        },
      ],
      source: sources.contactIt,
      links: [
        { label: 'Scrivi su WhatsApp', href: whatsApp },
      ],
    },
  },
  en: {
    qr: {
      title: 'Guest guide',
      description: 'Choose a language for the Lolli Palace Hotel guest guide, with opening hours, hotel services and in-room safe instructions.',
      sections: [{
        heading: 'Choose your language',
        paragraphs: ['The guide has opening hours, internal phone numbers and instructions for the safe in your room.'],
      }],
      source: sources.qr,
    },
    welcomeQr: {
      title: 'Welcome to Lolli Palace Hotel',
      description: 'Opening hours, internal phone numbers and information for your stay at Lolli Palace Hotel in Sanremo.',
      intro: 'The Lolli family and our team welcome you to Sanremo.',
      sections: [
        {
          heading: 'Reception and Wi-Fi',
          paragraphs: ['Reception is open 24 hours a day. Dial 9 from your room phone for assistance, Wi-Fi access information or tips on what to see.'],
        },
        {
          heading: 'Breakfast and restaurant',
          paragraphs: ['The second-floor dining room serves buffet breakfast from 07:30 to 10:30 and Liberty Restaurant dinner from 19:30 to 21:00. The listed price for the buffet is €14. Dial 225 from your room phone to order breakfast in your room.'],
        },
        {
          heading: 'Sun terrace, bar and gym',
          paragraphs: ['The top-floor sun terrace is open from 08:00 to 21:30. Dial 9 to order a drink from the terrace. The lounge bar and gym are on the reception level.'],
        },
        {
          heading: 'Room service',
          paragraphs: ['Room service is available from 07:30 to 21:00. Dial 9 to place an order or ask for drinks to be stocked in your minibar.'],
        },
        {
          heading: 'Beach and cycle path',
          paragraphs: ['Ask reception about the arrangement with Lido Fontana beach across from the hotel and the bike hire voucher. The team can help you plan your day.'],
        },
        {
          heading: 'Loyalty discount',
          paragraphs: ['The hotel offers a loyalty discount on direct bookings. Ask reception about the terms and rate for your next stay.'],
        },
      ],
      source: sources.welcomeEn,
      links: [{ label: 'Call reception', href: phone }],
    },
    safeQr: {
      title: 'In-room safe instructions',
      description: 'How to set, lock and open each of the three in-room safe models at Lolli Palace Hotel.',
      intro: 'Follow the instructions for the safe in your room. Test it while empty before putting anything inside.',
      sections: [
        {
          heading: 'Type A with an L button',
          paragraphs: ['Choose a 4–6 digit code while the door is open.'],
          items: ['To lock the safe, enter the code and press L.', 'To open it, enter the same code.'],
        },
        {
          heading: 'Type B with COMB and ENTER buttons',
          paragraphs: ['To set your code for the first time, hold COMB for two seconds while the door is open. When the green NEW CODE light comes on, enter 4–6 digits and press ENTER.'],
          items: ['To lock the safe, enter the code and press ENTER.', 'To open it, enter the same code and press ENTER.'],
        },
        {
          heading: 'Type C with A and B buttons',
          paragraphs: ['With the door open, press the button on the inside of the door. When the yellow PROCEED light comes on, enter 4–6 digits and press B.'],
          items: [
            'To lock the safe, enter the code, press A and turn the handle anticlockwise while the green READY light is on. Check it is locked when the light goes out.',
            'To open it, enter the same code, press A and turn the handle clockwise while the green READY light is on. If the light goes out before you turn the handle, repeat the step.',
          ],
        },
        {
          heading: 'Help from reception',
          paragraphs: ['If the safe is locked when you arrive or you need help, dial 9 from your room phone.'],
        },
      ],
      source: sources.safeEn,
      links: [{ label: 'Call reception', href: phone }],
    },
    cookies: {
      title: 'Cookie notice',
      description: 'About cookies, browsing and external services linked from the Lolli Palace Hotel website.',
      sections: [
        {
          heading: 'Browsing the website',
          paragraphs: ['The website serves its pages, fonts, styles, photos, static map and videos. The address of the page you open determines its language. Browsing and language selection work without advertising, profiling or analytics cookies.'],
        },
        {
          heading: 'Booking and external services',
          paragraphs: [
            'Ericsoft opens when you select a link to the booking engine or submit an availability search. The form sends the dates, guest count and language you choose to the booking engine.',
            'Links to WhatsApp, maps, reviews and other websites open when you select them. Ericsoft and other external services manage any cookies according to their own notices.',
          ],
        },
        {
          heading: 'Browser preferences',
          paragraphs: ['You can view, delete or block cookies in your browser settings. Blocking them can affect how external services work.'],
        },
      ],
    },
    contact: {
      title: 'Contact and bookings',
      description: 'Contact Lolli Palace Hotel reception in Sanremo for help with your stay, or check availability online.',
      sections: [
        {
          heading: 'Reception',
          paragraphs: [`Call ${hotel.phone} or email ${hotel.email}. Reception is open 24 hours a day.`],
        },
        {
          heading: 'Bookings and stay enquiries',
          paragraphs: ['Open the booking engine to check which rooms are available for your dates. Contact reception directly with questions about children, groups, accessibility or parking.'],
        },
        {
          heading: 'Address',
          paragraphs: [`${hotel.address}, ${hotel.postalCode} ${hotel.city} (IM), Italy.`],
        },
      ],
      source: sources.contactEn,
      links: [
        { label: 'Message us on WhatsApp', href: whatsApp },
      ],
    },
  },
  fr: {
    qr: {
      title: 'Guide des hôtes',
      description: 'Choisissez la langue du guide du Lolli Palace Hotel pour consulter les horaires, les services et le mode d’emploi du coffre-fort.',
      sections: [{
        heading: 'Choisissez votre langue',
        paragraphs: ['Le guide réunit les horaires des services, les numéros internes et le mode d’emploi du coffre-fort de votre chambre.'],
      }],
      source: sources.qr,
    },
    welcomeQr: {
      title: 'Bienvenue au Lolli Palace Hotel',
      description: 'Horaires, numéros internes et informations pour votre séjour au Lolli Palace Hotel à Sanremo.',
      intro: 'La famille Lolli et toute l’équipe vous souhaitent la bienvenue à Sanremo.',
      sections: [
        {
          heading: 'Réception et Wi-Fi',
          paragraphs: ['La réception est ouverte 24 h sur 24. Composez le 9 depuis le téléphone de votre chambre pour obtenir de l’aide, les informations d’accès au Wi-Fi ou des conseils de visite.'],
        },
        {
          heading: 'Petit-déjeuner et restaurant',
          paragraphs: ['La salle panoramique au deuxième étage accueille le petit-déjeuner buffet de 07:30 à 10:30 et le dîner du restaurant Liberty de 19:30 à 21:00. Le tarif affiché pour le buffet est de 14 €. Composez le 225 depuis votre chambre pour y commander le petit-déjeuner.'],
        },
        {
          heading: 'Solarium, bar et salle de sport',
          paragraphs: ['Le solarium du dernier étage est ouvert de 08:00 à 21:30. Pour commander une boisson depuis la terrasse, composez le 9. Le bar-salon et la salle de sport se trouvent à l’étage de la réception.'],
        },
        {
          heading: 'Service en chambre',
          paragraphs: ['Le service en chambre est disponible de 07:30 à 21:00. Composez le 9 pour passer commande ou faire approvisionner le minibar en boissons.'],
        },
        {
          heading: 'Plage et piste cyclable',
          paragraphs: ['Renseignez-vous à la réception sur le partenariat avec la plage du Lido Fontana, face à l’hôtel, et sur le bon de réduction pour louer un vélo. L’équipe peut vous aider à organiser votre journée.'],
        },
        {
          heading: 'Réduction fidélité',
          paragraphs: ['L’hôtel réserve une réduction fidélité aux réservations directes. Demandez à la réception les conditions et le tarif de votre prochain séjour.'],
        },
      ],
      source: sources.welcomeIt,
      links: [{ label: 'Appeler la réception', href: phone }],
    },
    safeQr: {
      title: 'Mode d’emploi du coffre-fort',
      description: 'Comment programmer, verrouiller et ouvrir les trois modèles de coffre-fort du Lolli Palace Hotel.',
      intro: 'Suivez le mode d’emploi du modèle installé dans votre chambre. Faites un essai à vide avant d’y déposer des objets.',
      sections: [
        {
          heading: 'Type A avec touche L',
          paragraphs: ['Choisissez un code de 4 à 6 chiffres en laissant la porte ouverte.'],
          items: ['Pour verrouiller le coffre, saisissez le code et appuyez sur L.', 'Pour l’ouvrir, saisissez le même code.'],
        },
        {
          heading: 'Type B avec touches COMB et ENTER',
          paragraphs: ['Pour programmer le code la première fois, laissez la porte ouverte et maintenez COMB pendant deux secondes. Quand le voyant vert NEW CODE s’allume, saisissez 4 à 6 chiffres et appuyez sur ENTER.'],
          items: ['Pour verrouiller le coffre, saisissez le code et appuyez sur ENTER.', 'Pour l’ouvrir, saisissez le même code et appuyez sur ENTER.'],
        },
        {
          heading: 'Type C avec touches A et B',
          paragraphs: ['Porte ouverte, appuyez sur le bouton situé sur sa face intérieure. Quand le voyant jaune PROCEED s’allume, saisissez 4 à 6 chiffres et appuyez sur B.'],
          items: [
            'Pour verrouiller le coffre, saisissez le code, appuyez sur A et tournez la poignée dans le sens inverse des aiguilles d’une montre pendant que le voyant vert READY est allumé. Vérifiez le verrouillage une fois le voyant éteint.',
            'Pour ouvrir le coffre, saisissez le même code, appuyez sur A et tournez la poignée dans le sens des aiguilles d’une montre pendant que le voyant vert READY est allumé. Si le voyant s’éteint avant de tourner la poignée, recommencez cette étape.',
          ],
        },
        {
          heading: 'Assistance de la réception',
          paragraphs: ['Si le coffre est verrouillé à votre arrivée ou si vous avez besoin d’aide, composez le 9 depuis le téléphone de votre chambre.'],
        },
      ],
      source: sources.safeIt,
      links: [{ label: 'Appeler la réception', href: phone }],
    },
    cookies: {
      title: 'Informations sur les cookies',
      description: 'Informations sur les cookies, la navigation et les services externes accessibles depuis le site du Lolli Palace Hotel.',
      sections: [
        {
          heading: 'Navigation sur le site',
          paragraphs: ['Le site fournit directement les pages, les polices, les styles, les photos, la carte statique et les vidéos. L’adresse de la page ouverte détermine sa langue. La navigation et le choix de la langue fonctionnent sans cookies publicitaires, de profilage ou de mesure d’audience.'],
        },
        {
          heading: 'Réservations et services externes',
          paragraphs: [
            'Ericsoft s’ouvre lorsque vous sélectionnez un lien vers le moteur de réservation ou envoyez une recherche de disponibilité. Le formulaire transmet au moteur les dates, le nombre de personnes et la langue choisis.',
            'Les liens vers WhatsApp, des cartes, des avis et d’autres sites s’ouvrent lorsque vous les sélectionnez. Ericsoft et les autres services externes gèrent leurs éventuels cookies selon leurs propres politiques.',
          ],
        },
        {
          heading: 'Préférences du navigateur',
          paragraphs: ['Les paramètres de votre navigateur permettent de consulter, supprimer ou bloquer les cookies. Leur blocage peut affecter le fonctionnement des services externes.'],
        },
      ],
    },
    contact: {
      title: 'Contact et réservations',
      description: 'Contactez la réception du Lolli Palace Hotel à Sanremo pour préparer votre séjour ou consultez les disponibilités en ligne.',
      sections: [
        {
          heading: 'Réception',
          paragraphs: [`Appelez le ${hotel.phone} ou écrivez à ${hotel.email}. La réception est ouverte 24 h sur 24.`],
        },
        {
          heading: 'Réservations et questions sur votre séjour',
          paragraphs: ['Consultez le moteur de réservation pour voir les chambres disponibles à vos dates. Pour toute question sur les enfants, les groupes, l’accessibilité ou le parking, contactez directement la réception.'],
        },
        {
          heading: 'Adresse',
          paragraphs: [`${hotel.address}, ${hotel.postalCode} ${hotel.city} (IM), Italie.`],
        },
      ],
      source: sources.contactFr,
      links: [
        { label: 'Nous écrire sur WhatsApp', href: whatsApp },
      ],
    },
  },
  ru: {
    qr: {
      title: 'Памятка для гостей',
      description: 'Выберите язык памятки Lolli Palace Hotel, чтобы узнать часы работы служб и правила пользования сейфом.',
      sections: [{
        heading: 'Выберите язык',
        paragraphs: ['В памятке указаны часы работы служб, внутренние номера телефонов и инструкции к сейфу в номере.'],
      }],
      source: sources.qr,
    },
    welcomeQr: {
      title: 'Добро пожаловать в Lolli Palace Hotel',
      description: 'Часы работы, внутренние телефоны и полезная информация для гостей Lolli Palace Hotel в Сан-Ремо.',
      intro: 'Семья Лолли и команда отеля рады приветствовать вас в Сан-Ремо.',
      sections: [
        {
          heading: 'Стойка регистрации и Wi-Fi',
          paragraphs: ['Стойка регистрации работает круглосуточно. Наберите 9 с телефона в номере, если вам нужна помощь, информация о подключении к Wi-Fi или совет, куда сходить.'],
        },
        {
          heading: 'Завтрак и ресторан',
          paragraphs: ['В панорамном зале на втором этаже завтрак «шведский стол» подают с 07:30 до 10:30, а ужин в ресторане Liberty — с 19:30 до 21:00. Указанная цена завтрака — 14 €. Чтобы заказать завтрак в номер, наберите 225 с телефона в номере.'],
        },
        {
          heading: 'Солярий, бар и тренажёрный зал',
          paragraphs: ['Солярий на верхнем этаже открыт с 08:00 до 21:30. Чтобы заказать напиток на террасу, наберите 9. Лаунж-бар и тренажёрный зал находятся на этаже стойки регистрации.'],
        },
        {
          heading: 'Обслуживание в номерах',
          paragraphs: ['Обслуживание в номерах доступно с 07:30 до 21:00. Наберите 9, чтобы сделать заказ или попросить пополнить мини-бар напитками.'],
        },
        {
          heading: 'Пляж и велосипедная дорожка',
          paragraphs: ['На стойке регистрации можно уточнить условия на пляже Lido Fontana напротив отеля и получить информацию о скидке на прокат велосипедов. Команда поможет вам спланировать день.'],
        },
        {
          heading: 'Скидка за лояльность',
          paragraphs: ['При прямом бронировании отель предлагает скидку за лояльность. Уточните на стойке регистрации условия и стоимость следующего проживания.'],
        },
      ],
      source: sources.welcomeIt,
      links: [{ label: 'Позвонить в отель', href: phone }],
    },
    safeQr: {
      title: 'Как пользоваться сейфом',
      description: 'Как установить код, закрыть и открыть каждый из трёх типов сейфов в номерах Lolli Palace Hotel.',
      intro: 'Выберите инструкцию для сейфа в вашем номере. Проверьте его работу, пока он пуст.',
      sections: [
        {
          heading: 'Тип A с кнопкой L',
          paragraphs: ['Оставив дверцу открытой, выберите код из 4–6 цифр.'],
          items: ['Чтобы закрыть сейф, введите код и нажмите L.', 'Чтобы открыть сейф, введите тот же код.'],
        },
        {
          heading: 'Тип B с кнопками COMB и ENTER',
          paragraphs: ['При первой установке кода оставьте дверцу открытой и удерживайте COMB две секунды. Когда загорится зелёный индикатор NEW CODE, введите 4–6 цифр и нажмите ENTER.'],
          items: ['Чтобы закрыть сейф, введите код и нажмите ENTER.', 'Чтобы открыть сейф, введите тот же код и нажмите ENTER.'],
        },
        {
          heading: 'Тип C с кнопками A и B',
          paragraphs: ['При открытой дверце нажмите кнопку на её внутренней стороне. Когда загорится жёлтый индикатор PROCEED, введите 4–6 цифр и нажмите B.'],
          items: [
            'Чтобы закрыть сейф, введите код, нажмите A и поверните ручку против часовой стрелки, пока горит зелёный индикатор READY. Когда индикатор погаснет, проверьте, что сейф закрыт.',
            'Чтобы открыть сейф, введите тот же код, нажмите A и поверните ручку по часовой стрелке, пока горит зелёный индикатор READY. Если индикатор погаснет раньше, повторите этот шаг.',
          ],
        },
        {
          heading: 'Помощь на стойке регистрации',
          paragraphs: ['Если сейф уже закрыт при заселении или вам нужна помощь, наберите 9 с телефона в номере.'],
        },
      ],
      source: sources.safeIt,
      links: [{ label: 'Позвонить в отель', href: phone }],
    },
    cookies: {
      title: 'Информация о файлах cookie',
      description: 'Как используются файлы cookie при посещении сайта Lolli Palace Hotel и переходе к внешним сервисам.',
      sections: [
        {
          heading: 'Посещение сайта',
          paragraphs: ['Страницы, шрифты, стили, фотографии, статическая карта и видео загружаются с этого сайта. Язык определяется адресом выбранной страницы. Для просмотра сайта и выбора языка файлы cookie для рекламы, профилирования или аналитики не используются.'],
        },
        {
          heading: 'Бронирование и внешние сервисы',
          paragraphs: [
            'Ericsoft открывается при переходе по ссылке на систему бронирования или отправке запроса о наличии номеров. Форма передаёт системе выбранные даты, число гостей и язык.',
            'WhatsApp, карты, отзывы и другие сайты открываются по выбранным вами ссылкам. Ericsoft и другие внешние сервисы могут использовать файлы cookie согласно собственным правилам.',
          ],
        },
        {
          heading: 'Настройки браузера',
          paragraphs: ['В настройках браузера можно просматривать, удалять или блокировать файлы cookie. Блокировка может повлиять на работу внешних сервисов.'],
        },
      ],
    },
    contact: {
      title: 'Контакты и бронирование',
      description: 'Свяжитесь со стойкой регистрации Lolli Palace Hotel в Сан-Ремо, чтобы узнать больше о проживании, или проверьте наличие номеров онлайн.',
      sections: [
        {
          heading: 'Стойка регистрации',
          paragraphs: [`Позвоните по номеру ${hotel.phone} или напишите на ${hotel.email}. Стойка регистрации работает круглосуточно.`],
        },
        {
          heading: 'Бронирование и вопросы о проживании',
          paragraphs: ['В системе бронирования можно проверить наличие номеров на выбранные даты. По вопросам размещения с детьми, группового проживания, доступности и парковки обращайтесь на стойку регистрации.'],
        },
        {
          heading: 'Адрес',
          paragraphs: [`${hotel.address}, ${hotel.postalCode} ${hotel.city} (IM), Италия.`],
        },
      ],
      source: sources.contactRu,
      links: [
        { label: 'Написать в WhatsApp', href: whatsApp },
      ],
    },
  },
};
