import { hotel } from './hotel.mjs';
export { cookiesFor } from './cookies.mjs';

const operator = `${hotel.legalName}, ${hotel.address}, ${hotel.postalCode} ${hotel.city}`;
const authority = 'https://www.garanteprivacy.it/';

export const privacyTexts = {
  it: {
    title: 'Informativa sulla privacy',
    intro: 'Come vengono trattati i dati quando visiti il sito del Lolli Palace Hotel, verifichi la disponibilità o contatti l’hotel.',
    sections: [
      {
        heading: 'Gestore e contatti privacy',
        paragraphs: [
          `L’hotel indica come gestore ${operator}, Italia, P. IVA ${hotel.vat}. Per chiedere informazioni sul titolare, sui trattamenti o sull’esercizio dei diritti, scrivi a ${hotel.email}.`,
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
          'Google Maps, WhatsApp, Tripadvisor, Instagram e Facebook si aprono quando selezioni i relativi collegamenti. I loro gestori descrivono nelle proprie informative come trattano i dati e come gestiscono eventuali trasferimenti internazionali.',
        ],
      },
      {
        heading: 'Accesso e conservazione',
        paragraphs: [
          'Le persone autorizzate dell’hotel e i fornitori coinvolti gestiscono i contatti diretti e le prenotazioni. I registri tecnici, se attivi, sono conservati per il tempo necessario alla diagnosi degli errori e alla sicurezza del sito. I dati dei contatti diretti e delle prenotazioni sono conservati per gestire la richiesta e il soggiorno, oltre ai periodi previsti dagli obblighi applicabili.',
        ],
      },
      {
        heading: 'I tuoi diritti',
        paragraphs: [
          `Puoi chiedere accesso, rettifica, cancellazione e limitazione del trattamento, opporti al trattamento basato sul legittimo interesse e chiedere la portabilità quando applicabile. Scrivi a ${hotel.email}. Puoi anche presentare un reclamo al Garante per la protezione dei dati personali o a un’altra autorità di controllo competente.`,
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
        heading: 'Hotel operator and privacy contact',
        paragraphs: [
          `The hotel lists ${operator}, Italy, VAT No. ${hotel.vat}, as its operator. Email ${hotel.email} for information about the data controller, how your data is handled or how to exercise your rights.`,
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
          'Google Maps, WhatsApp, Tripadvisor, Instagram and Facebook open when you select their links. Their providers explain how they handle data and any international transfers in their own notices.',
        ],
      },
      {
        heading: 'Access and retention',
        paragraphs: [
          'Authorised hotel staff and relevant providers handle direct contacts and bookings. Where technical logs are enabled, they are kept for the time needed to diagnose errors and secure the website. Direct contact and booking data is kept to handle the enquiry and stay and for the periods required by applicable obligations.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          `You can request access, rectification, erasure or restriction of processing, object to processing based on legitimate interests and request portability where applicable. Email ${hotel.email}. You may also file a complaint with the Italian Data Protection Authority or another competent supervisory authority.`,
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
        heading: 'Exploitant de l’hôtel et contact pour les données personnelles',
        paragraphs: [
          `L’hôtel indique comme exploitant ${operator}, Italie, TVA n° ${hotel.vat}. Pour obtenir des informations sur le responsable du traitement, le traitement de vos données ou l’exercice de vos droits, écrivez à ${hotel.email}.`,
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
          'Google Maps, WhatsApp, Tripadvisor, Instagram et Facebook s’ouvrent lorsque vous sélectionnez les liens correspondants. Chaque prestataire décrit dans sa propre politique le traitement des données et les éventuels transferts internationaux.',
        ],
      },
      {
        heading: 'Accès et conservation',
        paragraphs: [
          'Le personnel habilité de l’hôtel et les prestataires concernés gèrent les contacts directs et les réservations. Les journaux techniques, lorsqu’ils sont activés, sont conservés le temps nécessaire au diagnostic des erreurs et à la sécurité du site. Les données des contacts directs et des réservations sont conservées pour traiter la demande et gérer le séjour, ainsi que pendant la durée imposée par les obligations applicables.',
        ],
      },
      {
        heading: 'Vos droits',
        paragraphs: [
          `Vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou la limitation du traitement, vous opposer à un traitement fondé sur l’intérêt légitime et demander la portabilité lorsque celle-ci s’applique. Écrivez à ${hotel.email}. Vous pouvez aussi déposer une réclamation auprès de l’autorité italienne de protection des données ou d’une autre autorité de contrôle compétente.`,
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
        heading: 'Управляющая компания и контакты по вопросам данных',
        paragraphs: [
          `На сайте отеля в качестве управляющей компании указана ${operator}, Италия, номер НДС ${hotel.vat}. Чтобы узнать, кто отвечает за обработку данных, задать вопросы о ней или воспользоваться своими правами, напишите по адресу ${hotel.email}.`,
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
          'Google Maps, WhatsApp, Tripadvisor, Instagram и Facebook открываются при переходе по соответствующим ссылкам. Поставщики этих услуг описывают порядок обработки и возможной международной передачи данных в своих политиках конфиденциальности.',
        ],
      },
      {
        heading: 'Доступ к данным и их хранение',
        paragraphs: [
          'Уполномоченные сотрудники отеля и соответствующие поставщики обрабатывают данные прямых обращений и бронирований. Если включены технические журналы, сведения в них хранятся столько, сколько необходимо для диагностики ошибок и обеспечения безопасности сайта. Данные прямых обращений и бронирований хранятся для обработки запроса и обслуживания во время проживания, а также в течение сроков, установленных применимыми требованиями.',
        ],
      },
      {
        heading: 'Ваши права',
        paragraphs: [
          `Вы можете запросить доступ к данным, их исправление, удаление или ограничение обработки, возразить против обработки на основании законного интереса и запросить перенос данных, где это применимо. Напишите по адресу ${hotel.email}. Вы также можете подать жалобу в итальянский орган по защите персональных данных или в другой компетентный надзорный орган.`,
        ],
      },
    ],
    officialLabel: 'Итальянский орган по защите персональных данных',
    officialUrl: authority,
  },
};

const providerUrls = {
  formSubmit: 'https://formsubmit.co/privacy.pdf',
  formSubmitDocumentation: 'https://formsubmit.co/documentation',
  resend: 'https://resend.com/legal/dpa',
  gmail: 'https://policies.google.com/privacy',
  cloudflare: 'https://www.cloudflare.com/privacypolicy/',
};

const processing = {
  it: {
    enquiry: 'Richieste di preventivo',
    fields: 'Il modulo tratta nome, e-mail, telefono facoltativo, date, numero di adulti e bambini, messaggio, lingua e presa visione dell’informativa. I campi obbligatori servono a formulare la proposta e rispondere alla richiesta, ai sensi dell’articolo 6, paragrafo 1, lettera b del GDPR. La casella nel modulo attesta la lettura dell’informativa.',
    protection: 'I controlli tecnici del modulo contrastano lo spam sulla base del legittimo interesse a proteggere il servizio, ai sensi dell’articolo 6, paragrafo 1, lettera f del GDPR.',
    duplicates: 'Nell’invio con Resend si usa anche un identificativo tecnico per ridurre i duplicati.',
    demo: 'Questa configurazione del modulo è destinata al collaudo. Per provarla, usa solo dati fittizi. Per un preventivo reale, contatta direttamente la reception.',
    recipient: mailbox => `Le richieste di prova arrivano a ${mailbox}.`,
    destination: 'Le richieste sono inoltrate all’indirizzo scelto dall’hotel per i preventivi.',
    formSubmit: 'Quando invii il modulo, il browser trasmette i campi a FormSubmit, che inoltra la richiesta per e-mail.',
    formSubmitRetention: 'FormSubmit dichiara di conservare gli invii nel proprio archivio per 30 giorni. L’archivio del fornitore e la posta ricevuta sono conservati separatamente.',
    resend: 'Quando invii il modulo, il browser trasmette i campi al server del sito, che usa Resend per recapitare il messaggio per e-mail.',
    formSubmitLink: 'Informativa di FormSubmit',
    formSubmitDocumentation: 'Documentazione sull’archivio FormSubmit',
    resendLink: 'Accordo sul trattamento dei dati di Resend',
    gmailLink: 'Informativa di Google per Gmail',
    transfers: 'Destinatari e trasferimenti',
    hostedPreview: 'L’anteprima pubblica su lolli-hotel.pages.dev è ospitata da Cloudflare Pages. Cloudflare riceve i dati tecnici necessari a consegnare le pagine.',
    cloudflareLink: 'Informativa di Cloudflare',
    resendTransfer: 'Resend indica gli Stati Uniti tra i luoghi di trattamento e descrive nel proprio accordo le clausole contrattuali standard e gli altri meccanismi di trasferimento applicabili.',
    transferDetails: `Per informazioni su fornitori, tempi di conservazione, destinazioni e garanzie degli eventuali trasferimenti fuori dallo Spazio economico europeo, scrivi a ${hotel.email}.`,
    reviews: 'Recensioni pubbliche',
    reviewSource: 'Le schede presentano estratti da Tripadvisor e sintesi di recensioni pubblicate su Google. Il sito riporta il nome o lo pseudonimo visualizzato dall’autore, la lingua, la data se disponibile e il collegamento alla fonte. Le sintesi redazionali e le traduzioni automatiche sono indicate accanto al testo.',
    reviewPurpose: `La pubblicazione risponde al legittimo interesse a presentare le esperienze degli ospiti con indicazione della fonte, ai sensi dell’articolo 6, paragrafo 1, lettera f del GDPR. Puoi opporti o chiedere la rettifica o la rimozione di una scheda scrivendo a ${hotel.email}.`,
  },
  en: {
    enquiry: 'Quote requests',
    fields: 'The form processes your name, email address, optional telephone number, dates, number of adults and children, message, language and acknowledgement of this notice. The required fields are used to prepare a quote and respond under Article 6(1)(b) of the GDPR. The checkbox records that you have read the notice.',
    protection: 'Technical form checks help prevent spam based on the legitimate interest in protecting the service under Article 6(1)(f) of the GDPR.',
    duplicates: 'The Resend route also uses a technical identifier to reduce duplicate messages.',
    demo: 'This form is configured for testing. Use only fictional details to try it. Contact reception directly for a real quote.',
    recipient: mailbox => `Test requests are sent to ${mailbox}.`,
    destination: 'Requests are forwarded to the address selected by the hotel for quotes.',
    formSubmit: 'When you submit the form, your browser sends the fields to FormSubmit, which forwards the request by email.',
    formSubmitRetention: 'FormSubmit states that it keeps submissions in its archive for 30 days. The provider’s archive and the received email are stored separately.',
    resend: 'When you submit the form, your browser sends the fields to the website server, which uses Resend to deliver the message by email.',
    formSubmitLink: 'FormSubmit privacy information',
    formSubmitDocumentation: 'FormSubmit archive documentation',
    resendLink: 'Resend Data Processing Addendum',
    gmailLink: 'Google privacy information for Gmail',
    transfers: 'Recipients and transfers',
    hostedPreview: 'The public preview at lolli-hotel.pages.dev is hosted by Cloudflare Pages. Cloudflare receives the technical data needed to deliver the pages.',
    cloudflareLink: 'Cloudflare privacy information',
    resendTransfer: 'Resend identifies the United States as a processing location and describes the standard contractual clauses and other applicable transfer mechanisms in its Data Processing Addendum.',
    transferDetails: `Email ${hotel.email} for information about the providers, retention periods, destinations and safeguards for any transfers outside the European Economic Area.`,
    reviews: 'Public reviews',
    reviewSource: 'The cards feature Tripadvisor excerpts and summaries of reviews published on Google. The site shows the reviewer’s display name or username, the original language, the date where available and a link to the source. Editorial summaries and machine translations are labelled alongside the text.',
    reviewPurpose: `The legal basis is the legitimate interest in showing guests’ experiences and crediting the source under Article 6(1)(f) of the GDPR. To object or request a correction or removal, email ${hotel.email}.`,
  },
  fr: {
    enquiry: 'Demandes de devis',
    fields: 'Le formulaire traite le nom, l’adresse e-mail, le numéro de téléphone facultatif, les dates, le nombre d’adultes et d’enfants, le message, la langue et la confirmation de lecture de cette notice. Les champs obligatoires servent à établir un devis et à répondre à la demande conformément à l’article 6, paragraphe 1, point b du RGPD. La case du formulaire confirme la lecture de la notice.',
    protection: 'Des contrôles techniques du formulaire limitent le spam sur la base de l’intérêt légitime à protéger le service, conformément à l’article 6, paragraphe 1, point f du RGPD.',
    duplicates: 'L’envoi via Resend utilise aussi un identifiant technique pour réduire les doublons.',
    demo: 'Ce formulaire est configuré pour les tests. Utilisez uniquement des données fictives pour l’essayer. Pour obtenir un devis réel, contactez directement la réception.',
    recipient: mailbox => `Les demandes de test sont envoyées à ${mailbox}.`,
    destination: 'Les demandes sont transmises à l’adresse choisie par l’hôtel pour les devis.',
    formSubmit: 'Lorsque vous envoyez le formulaire, votre navigateur transmet les champs à FormSubmit, qui fait suivre la demande par e-mail.',
    formSubmitRetention: 'FormSubmit indique conserver les envois dans ses archives pendant 30 jours. Les archives du prestataire et les e-mails reçus sont conservés séparément.',
    resend: 'Lorsque vous envoyez le formulaire, votre navigateur transmet les champs au serveur du site, qui utilise Resend pour envoyer le message par e-mail.',
    formSubmitLink: 'Informations de FormSubmit sur la confidentialité',
    formSubmitDocumentation: 'Documentation des archives de FormSubmit',
    resendLink: 'Accord de Resend sur le traitement des données',
    gmailLink: 'Informations de Google sur la confidentialité pour Gmail',
    transfers: 'Destinataires et transferts',
    hostedPreview: 'L’aperçu public sur lolli-hotel.pages.dev est hébergé par Cloudflare Pages. Cloudflare reçoit les données techniques nécessaires à la diffusion des pages.',
    cloudflareLink: 'Informations de Cloudflare sur la confidentialité',
    resendTransfer: 'Resend indique les États-Unis parmi ses lieux de traitement et décrit dans son accord les clauses contractuelles types et les autres mécanismes de transfert applicables.',
    transferDetails: `Écrivez à ${hotel.email} pour obtenir des informations sur les prestataires, les durées de conservation, les destinations et les garanties des éventuels transferts hors de l’Espace économique européen.`,
    reviews: 'Avis publics',
    reviewSource: 'Les fiches présentent des extraits de Tripadvisor et des résumés d’avis publiés sur Google. Le site affiche le nom ou le pseudonyme de l’auteur, la langue, la date lorsqu’elle est disponible et un lien vers la source. Les résumés éditoriaux et les traductions automatiques sont signalés à côté du texte.',
    reviewPurpose: `La publication repose sur l’intérêt légitime à présenter les expériences des clients et à indiquer la source conformément à l’article 6, paragraphe 1, point f du RGPD. Vous pouvez vous opposer à la publication ou demander une rectification ou un retrait en écrivant à ${hotel.email}.`,
  },
  ru: {
    enquiry: 'Запросы предложений',
    fields: 'Через форму обрабатываются имя, адрес электронной почты, необязательный номер телефона, даты, число взрослых и детей, сообщение, язык и отметка об ознакомлении с уведомлением. Обязательные поля нужны для подготовки предложения и ответа на запрос в соответствии с пунктом 1(b) статьи 6 GDPR. Отметка подтверждает ознакомление с уведомлением.',
    protection: 'Технические проверки формы помогают бороться со спамом на основании законного интереса в защите сервиса в соответствии с пунктом 1(f) статьи 6 GDPR.',
    duplicates: 'При отправке через Resend также используется технический идентификатор для уменьшения числа повторных сообщений.',
    demo: 'Форма настроена для тестирования. Для проверки используйте только вымышленные данные. Чтобы получить реальное предложение, свяжитесь напрямую со стойкой регистрации.',
    recipient: mailbox => `Тестовые запросы отправляются на адрес ${mailbox}.`,
    destination: 'Запросы пересылаются на адрес, выбранный отелем для подготовки предложений.',
    formSubmit: 'При отправке формы браузер передаёт поля сервису FormSubmit, который пересылает запрос по электронной почте.',
    formSubmitRetention: 'FormSubmit сообщает, что хранит отправленные формы в своём архиве 30 дней. Архив поставщика и полученное письмо хранятся отдельно.',
    resend: 'При отправке формы браузер передаёт поля серверу сайта, который отправляет сообщение по электронной почте через Resend.',
    formSubmitLink: 'Политика конфиденциальности FormSubmit',
    formSubmitDocumentation: 'Документация об архиве FormSubmit',
    resendLink: 'Соглашение Resend об обработке данных',
    gmailLink: 'Политика конфиденциальности Google для Gmail',
    transfers: 'Получатели и передача данных',
    hostedPreview: 'Публичная демонстрационная версия на lolli-hotel.pages.dev размещена на Cloudflare Pages. Cloudflare получает технические данные, необходимые для передачи страниц.',
    cloudflareLink: 'Политика конфиденциальности Cloudflare',
    resendTransfer: 'Resend указывает США в числе мест обработки. В соглашении поставщика описаны стандартные договорные условия и другие применимые механизмы передачи данных.',
    transferDetails: `Чтобы узнать о поставщиках, сроках хранения, странах назначения и гарантиях при возможной передаче данных за пределы Европейской экономической зоны, напишите по адресу ${hotel.email}.`,
    reviews: 'Публичные отзывы',
    reviewSource: 'В карточках приведены цитаты с Tripadvisor и краткие пересказы отзывов, опубликованных на Google. На сайте указаны отображаемое имя или псевдоним автора, язык, дата при её наличии и ссылка на источник. Краткие пересказы и автоматические переводы отмечены рядом с текстом.',
    reviewPurpose: `Основание публикации — законный интерес к тому, чтобы показать опыт гостей и указать источник в соответствии с пунктом 1(f) статьи 6 GDPR. Вы можете возразить против публикации, попросить исправить или удалить карточку по адресу ${hotel.email}.`,
  },
};

export function privacyFor(language, { review = false, delivery = {}, reviews = review } = {}) {
  const notice = privacyTexts[language];
  const copy = processing[language];
  const { useResend = false, test = true, recipient } = delivery;
  const provider = useResend ? 'resend' : 'formSubmit';
  const gmail = typeof recipient === 'string' && recipient.toLowerCase().endsWith('@gmail.com');
  const [rights] = notice.sections.slice(-1);
  return {
    ...notice,
    sections: [
      ...notice.sections.slice(0, 3),
      {
        heading: copy.enquiry,
        paragraphs: [
          ...(test ? [copy.demo] : []),
          copy.fields,
          copy[provider],
          test && recipient ? copy.recipient(recipient) : copy.destination,
          copy.protection,
          useResend ? copy.duplicates : copy.formSubmitRetention,
        ],
        links: [
          { label: copy[provider + 'Link'], href: providerUrls[provider] },
          ...(!useResend ? [{ label: copy.formSubmitDocumentation, href: providerUrls.formSubmitDocumentation }] : []),
          ...(gmail ? [{ label: copy.gmailLink, href: providerUrls.gmail }] : []),
        ],
      },
      ...notice.sections.slice(3, -1),
      {
        heading: copy.transfers,
        paragraphs: [
          ...(review ? [copy.hostedPreview] : []),
          ...(useResend ? [copy.resendTransfer] : []),
          copy.transferDetails,
        ],
        ...(review ? { links: [{ label: copy.cloudflareLink, href: providerUrls.cloudflare }] } : {}),
      },
      ...(reviews ? [{ heading: copy.reviews, paragraphs: [copy.reviewSource, copy.reviewPurpose] }] : []),
      rights,
    ],
  };
}
