import { hotel } from './hotel.mjs';

const controller = `${hotel.legalName}, ${hotel.address}, ${hotel.postalCode} ${hotel.city}`;
const authority = 'https://www.garanteprivacy.it/';

export const privacyTexts = {
  it: {
    title: 'Informativa sulla privacy',
    intro: 'Come vengono trattati i dati quando visiti il sito del Lolli Palace Hotel, verifichi la disponibilità o contatti l’hotel.',
    sections: [
      {
        heading: 'Titolare e contatti',
        paragraphs: [
          `Il titolare del trattamento è ${controller}, Italia, P. IVA ${hotel.vat}. Per esercitare i tuoi diritti o chiedere informazioni sul trattamento, scrivi a ${hotel.email}.`,
        ],
      },
      {
        heading: 'Navigazione',
        paragraphs: [
          'Il servizio di hosting riceve l’indirizzo IP e le informazioni tecniche necessarie per consegnare le pagine richieste. Se sono attivi registri tecnici, questi possono contenere anche la data e l’ora, l’indirizzo della pagina e lo stato della risposta. La base giuridica è il legittimo interesse al funzionamento e alla sicurezza del sito, ai sensi dell’articolo 6, paragrafo 1, lettera f del GDPR.',
          'Le pagine, i caratteri e le fotografie vengono serviti dal sito. La lingua è determinata dall’indirizzo della pagina che scegli di aprire.',
        ],
      },
      {
        heading: 'Disponibilità e prenotazione',
        paragraphs: [
          'Quando invii la ricerca di disponibilità, il browser trasmette le date, il numero di ospiti e la lingua a Ericsoft. Queste informazioni servono a mostrare le opzioni del soggiorno e a dare seguito alla richiesta, ai sensi dell’articolo 6, paragrafo 1, lettera b del GDPR.',
          'Se prosegui, inserisci i recapiti e gli eventuali dati di pagamento nel motore di prenotazione. Consulta l’informativa presentata nel motore per i dettagli sul trattamento in quella fase.',
        ],
      },
      {
        heading: 'Contatti e collegamenti esterni',
        paragraphs: [
          'Se contatti l’hotel, i recapiti e il contenuto che condividi servono a rispondere alla richiesta. Per una richiesta relativa al soggiorno si applica l’articolo 6, paragrafo 1, lettera b del GDPR. Per le domande generali, la base è il legittimo interesse a rispondere, ai sensi della lettera f.',
          'Il modulo di richiesta preventivo raccoglie nome, e-mail, eventuale telefono, date del soggiorno, numero di adulti e bambini, lingua e messaggio. Il server del sito li trasmette al servizio di recapito configurato per consegnare la richiesta al personale dell’hotel, che usa questi dati per preparare una risposta e seguire la richiesta.',
          'I collegamenti a mappe, recensioni e altri servizi esterni si attivano quando li selezioni. I loro gestori descrivono nelle proprie informative come trattano i dati e come gestiscono eventuali trasferimenti internazionali.',
        ],
      },
      {
        heading: 'Accesso e conservazione',
        paragraphs: [
          'Possono accedere ai dati le persone autorizzate dell’hotel e i fornitori coinvolti nell’erogazione del servizio pertinente. I registri tecnici, se attivi, sono conservati per il tempo necessario al funzionamento e alla sicurezza del sito. I dati dei contatti e delle prenotazioni sono conservati per gestire le richieste e per i periodi previsti dagli obblighi applicabili.',
        ],
      },
      {
        heading: 'I tuoi diritti',
        paragraphs: [
          `Puoi chiedere accesso, rettifica, cancellazione e limitazione del trattamento, opporti al trattamento basato sul legittimo interesse e chiedere la portabilità quando applicabile. Scrivi a ${hotel.email}. Puoi anche presentare un reclamo al Garante per la protezione dei dati personali.`,
        ],
      },
    ],
    officialLabel: 'Garante per la protezione dei dati personali',
    officialUrl: authority,
  },
  en: {
    title: 'Privacy notice',
    intro: 'How data is handled when you browse the Lolli Palace Hotel website, check availability or contact the hotel.',
    sections: [
      {
        heading: 'Controller and contact details',
        paragraphs: [
          `The data controller is ${controller}, Italy, VAT No. ${hotel.vat}. To exercise your rights or ask about how your data is handled, email ${hotel.email}.`,
        ],
      },
      {
        heading: 'Visiting the site',
        paragraphs: [
          'The hosting service receives the IP address and technical information needed to deliver the pages your browser requests. If technical logs are enabled, they may also include the date and time, the page address and the response status. The legal basis is the legitimate interest in operating and securing the website under Article 6(1)(f) of the GDPR.',
          'The website serves its pages, fonts and photographs. The address of the page you open determines the language.',
        ],
      },
      {
        heading: 'Availability and booking',
        paragraphs: [
          'When you submit an availability search, your browser sends the dates, guest count and language to Ericsoft. This information is used to show stay options and respond to your request under Article 6(1)(b) of the GDPR.',
          'If you go ahead, you enter contact and any payment details in the booking engine. Read the notice provided in the booking engine for details of processing at that stage.',
        ],
      },
      {
        heading: 'Contact and external links',
        paragraphs: [
          'If you contact the hotel, it uses the contact details and information you share to respond. Requests about a stay fall under Article 6(1)(b) of the GDPR. For general enquiries, the legal basis is the legitimate interest in responding under Article 6(1)(f).',
          'The quotation request form collects your name, email, optional telephone number, stay dates, numbers of adults and children, language and message. The website server sends these details to the configured delivery provider so hotel staff can receive the enquiry, prepare a reply and follow up on your request.',
          'Links to maps, reviews and other external services open when you select them. Their providers explain how they handle data and any international transfers in their own notices.',
        ],
      },
      {
        heading: 'Access and retention',
        paragraphs: [
          'Authorised hotel staff and service providers involved in delivering the relevant service may access the data. Where technical logs are enabled, they are kept for the time needed to operate and secure the website. Enquiry and booking data is kept to handle requests and for the periods required by applicable obligations.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          `You can request access, rectification, erasure or restriction of processing, object to processing based on legitimate interests and request portability where applicable. Email ${hotel.email}. You may also file a complaint with the Italian Data Protection Authority.`,
        ],
      },
    ],
    officialLabel: 'Italian Data Protection Authority',
    officialUrl: authority,
  },
  fr: {
    title: 'Politique de confidentialité',
    intro: 'Comment vos données sont traitées lorsque vous consultez le site du Lolli Palace Hotel, vérifiez les disponibilités ou contactez l’hôtel.',
    sections: [
      {
        heading: 'Responsable du traitement et coordonnées',
        paragraphs: [
          `Le responsable du traitement est ${controller}, Italie, TVA n° ${hotel.vat}. Pour exercer vos droits ou poser une question sur le traitement de vos données, écrivez à ${hotel.email}.`,
        ],
      },
      {
        heading: 'Consultation du site',
        paragraphs: [
          'Le service d’hébergement reçoit l’adresse IP et les informations techniques nécessaires pour afficher les pages demandées par votre navigateur. Si des journaux techniques sont activés, ils peuvent aussi contenir la date, l’heure, l’adresse de la page et le code de réponse. Le traitement repose sur l’intérêt légitime à assurer le fonctionnement et la sécurité du site, conformément à l’article 6, paragraphe 1, point f du RGPD.',
          'Les pages, les polices et les photos sont fournies par le site. L’adresse de la page que vous ouvrez détermine la langue.',
        ],
      },
      {
        heading: 'Disponibilités et réservation',
        paragraphs: [
          'Quand vous lancez une recherche de disponibilités, votre navigateur transmet les dates, le nombre de personnes et la langue à Ericsoft. Ces données servent à afficher les options de séjour et à traiter votre demande, conformément à l’article 6, paragraphe 1, point b du RGPD.',
          'Si vous poursuivez, vous saisissez vos coordonnées et, le cas échéant, vos informations de paiement dans le moteur de réservation. Consultez l’information fournie dans ce moteur pour en savoir plus sur le traitement à cette étape.',
        ],
      },
      {
        heading: 'Contact et liens externes',
        paragraphs: [
          'Si vous contactez l’hôtel, il utilise les coordonnées et le contenu que vous partagez pour vous répondre. L’article 6, paragraphe 1, point b du RGPD s’applique aux demandes concernant un séjour. Pour les questions générales, l’hôtel répond sur la base de son intérêt légitime, selon le point f.',
          'Le formulaire de demande de devis recueille votre nom, votre e-mail, un numéro de téléphone facultatif, les dates de séjour, le nombre d’adultes et d’enfants, la langue et le message. Le serveur du site transmet ces informations au prestataire d’envoi configuré pour que le personnel de l’hôtel reçoive la demande, prépare une réponse et en assure le suivi.',
          'Les liens vers les cartes, les avis et les autres services externes s’ouvrent lorsque vous les sélectionnez. Chaque prestataire décrit dans sa propre politique le traitement des données et les éventuels transferts internationaux.',
        ],
      },
      {
        heading: 'Accès et conservation',
        paragraphs: [
          'Le personnel habilité de l’hôtel et les prestataires qui fournissent le service concerné peuvent accéder aux données. Les journaux techniques, lorsqu’ils sont activés, sont conservés le temps nécessaire au fonctionnement et à la sécurité du site. Les données de contact et de réservation sont conservées pour traiter les demandes et pendant la durée imposée par les obligations applicables.',
        ],
      },
      {
        heading: 'Vos droits',
        paragraphs: [
          `Vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation du traitement, vous opposer à un traitement fondé sur l’intérêt légitime et demander la portabilité lorsque celle-ci s’applique. Écrivez à ${hotel.email}. Vous pouvez aussi déposer une réclamation auprès de l’autorité italienne de protection des données.`,
        ],
      },
    ],
    officialLabel: 'Autorité italienne de protection des données',
    officialUrl: authority,
  },
  ru: {
    title: 'Политика конфиденциальности',
    intro: 'Как обрабатываются данные при посещении сайта Lolli Palace Hotel, проверке наличия номеров и обращении в отель.',
    sections: [
      {
        heading: 'Оператор и контактные данные',
        paragraphs: [
          `Оператор персональных данных — ${controller}, Италия, номер НДС ${hotel.vat}. Чтобы воспользоваться своими правами или задать вопрос об обработке данных, напишите по адресу ${hotel.email}.`,
        ],
      },
      {
        heading: 'Посещение сайта',
        paragraphs: [
          'Служба хостинга получает IP-адрес и технические данные, необходимые для передачи запрошенных страниц. Если включены технические журналы, в них также могут сохраняться дата, время, адрес страницы и код ответа. Основание обработки — законный интерес в обеспечении работы и безопасности сайта в соответствии с пунктом 1(f) статьи 6 GDPR.',
          'Страницы, шрифты и фотографии загружаются с сайта. Язык зависит от адреса выбранной страницы.',
        ],
      },
      {
        heading: 'Наличие номеров и бронирование',
        paragraphs: [
          'При отправке запроса о наличии номеров браузер передаёт даты, число гостей и язык сервису Ericsoft. Эти сведения используются для подбора вариантов проживания и обработки запроса в соответствии с пунктом 1(b) статьи 6 GDPR.',
          'При продолжении бронирования вы вводите контактные и, при необходимости, платёжные данные в системе бронирования. Подробнее об обработке на этом этапе можно узнать из уведомления в системе бронирования.',
        ],
      },
      {
        heading: 'Обращения и внешние ссылки',
        paragraphs: [
          'Если вы обращаетесь в отель, он использует указанные вами контактные данные и содержание обращения, чтобы ответить. Обращения по поводу проживания обрабатываются в соответствии с пунктом 1(b) статьи 6 GDPR. Для общих вопросов основанием является законный интерес в предоставлении ответа согласно пункту 1(f).',
          'Форма запроса стоимости проживания собирает имя, адрес электронной почты, необязательный номер телефона, даты проживания, число взрослых и детей, язык и текст сообщения. Сервер сайта передаёт эти сведения настроенному поставщику услуг доставки сообщений, чтобы сотрудники отеля получили обращение, подготовили ответ и обработали запрос.',
          'Карты, отзывы и другие внешние сервисы открываются при переходе по соответствующим ссылкам. Поставщики этих услуг описывают порядок обработки и возможной международной передачи данных в своих политиках конфиденциальности.',
        ],
      },
      {
        heading: 'Доступ к данным и их хранение',
        paragraphs: [
          'Доступ к данным могут получить уполномоченные сотрудники отеля и поставщики, задействованные в оказании соответствующей услуги. Если включены технические журналы, сведения в них хранятся столько, сколько необходимо для работы и безопасности сайта. Данные обращений и бронирований хранятся для обработки запросов и в течение сроков, установленных применимыми требованиями.',
        ],
      },
      {
        heading: 'Ваши права',
        paragraphs: [
          `Вы можете запросить доступ к данным, их исправление, удаление или ограничение обработки, возразить против обработки на основании законного интереса и запросить перенос данных, где это применимо. Напишите по адресу ${hotel.email}. Вы также можете подать жалобу в итальянский орган по защите персональных данных.`,
        ],
      },
    ],
    officialLabel: 'Итальянский орган по защите персональных данных',
    officialUrl: authority,
  },
};
