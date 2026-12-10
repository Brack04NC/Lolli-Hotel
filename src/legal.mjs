import { hotel } from './hotel.mjs';

const identity = `${hotel.legalName} · P. IVA ${hotel.vat}`;
const property = `${hotel.name}, ${hotel.address}, ${hotel.postalCode} ${hotel.city} (IM)`;
const codes = `CIN ${hotel.cin} · CITR ${hotel.citr}`;

export const legalPages = {
  it: {
    title: 'Informazioni legali e prenotazioni',
    description: 'Gestore e recapiti del Lolli Palace Hotel, condizioni della tariffa e assistenza per prenotare a Sanremo.',
    sections: [
      { heading: 'Gestore e struttura', paragraphs: [identity, property, codes] },
      { heading: 'Prezzi, pagamento e cancellazione', paragraphs: ['Prima di confermare su Ericsoft controlla il prezzo totale, i servizi inclusi, le eventuali imposte da pagare in struttura e le condizioni di pagamento, modifica e cancellazione della tua tariffa. Per le richieste di preventivo fanno fede le condizioni della proposta che ricevi.', 'Per gli alloggi prenotati per una data o un periodo specifico si applica l’eccezione al diritto di recesso di 14 giorni prevista dall’articolo 59, comma 1, lettera n del Codice del consumo. Puoi cancellare secondo le condizioni della tariffa scelta.'] },
      { heading: 'Assistenza, accessibilità e reclami', paragraphs: ['Puoi scegliere la lingua dal menu e usare la tastiera per aprire i collegamenti, compilare la richiesta e avviare la ricerca di disponibilità. Il pulsante di disponibilità apre la ricerca o porta ai campi per le date. Le fasi successive della prenotazione si svolgono nel servizio esterno Ericsoft.', 'Per assistenza con il sito o con Ericsoft, per informazioni sull’accessibilità della struttura o per un reclamo, contatta la reception. Se segnali una difficoltà sul sito, indica la pagina e il passaggio in cui si verifica.'] },
    ],
  },
  en: {
    title: 'Legal and booking information',
    description: 'Hotel operator, contact details, rate conditions and booking assistance at Lolli Palace Hotel in Sanremo.',
    sections: [
      { heading: 'Operator and hotel address', paragraphs: [identity, property, codes] },
      { heading: 'Prices, payment and cancellation', paragraphs: ['Before you confirm in Ericsoft, check the total price, included services, any taxes payable at the hotel and the payment, amendment and cancellation terms for your rate. For a quote requested directly, refer to the terms in the proposal you receive.', 'Accommodation reserved for a specific date or period falls under the exception to the 14-day right of withdrawal in Article 59(1)(n) of the Italian Consumer Code. Cancellation is governed by the conditions of your chosen rate.'] },
      { heading: 'Assistance, accessibility and complaints', paragraphs: ['You can select a language from the menu and use the keyboard to follow links, fill in an enquiry and start a search for rooms. The availability button opens the search or takes you to the date fields. The next booking steps take place in the external Ericsoft service.', 'Contact reception for help using this website or Ericsoft, for information about access to the hotel or to make a complaint. When reporting a website issue, include the page and the step where it occurred.'] },
    ],
  },
  fr: {
    title: 'Mentions légales et réservations',
    description: 'Coordonnées de l’exploitant, conditions tarifaires et assistance à la réservation au Lolli Palace Hotel de Sanremo.',
    sections: [
      { heading: 'Exploitant et adresse de l’hôtel', paragraphs: [identity, property, codes] },
      { heading: 'Prix, paiement et annulation', paragraphs: ['Avant de confirmer sur Ericsoft, vérifiez le prix total, les services inclus, les éventuelles taxes à régler sur place et les conditions de paiement, de modification et d’annulation du tarif. Pour un devis demandé directement, consultez les conditions de la proposition reçue.', 'L’hébergement réservé pour une date ou une période déterminée relève de l’exception au droit de rétractation de 14 jours prévue à l’article 59, paragraphe 1, point n, du Code italien de la consommation. Les conditions du tarif choisi régissent l’annulation.'] },
      { heading: 'Assistance, accessibilité et réclamations', paragraphs: ['Vous pouvez choisir la langue dans le menu et utiliser le clavier pour suivre les liens, remplir la demande et rechercher une chambre. Le bouton de disponibilité ouvre la recherche ou mène aux champs de dates. Les étapes suivantes se déroulent dans le service externe Ericsoft.', 'Contactez la réception pour obtenir de l’aide sur ce site ou sur Ericsoft, vous renseigner sur l’accessibilité de l’hôtel ou adresser une réclamation. Pour signaler une difficulté sur le site, précisez la page et l’étape concernées.'] },
    ],
  },
  ru: {
    title: 'Юридическая информация и бронирование',
    description: 'Сведения об операторе отеля Lolli Palace в Санремо, условия тарифов и помощь при бронировании.',
    sections: [
      { heading: 'Оператор и адрес отеля', paragraphs: [identity, property, codes] },
      { heading: 'Цены, оплата и отмена', paragraphs: ['Перед подтверждением в Ericsoft проверьте общую стоимость, включённые услуги, возможные сборы при заселении и условия оплаты, изменения и отмены выбранного тарифа. При прямом запросе руководствуйтесь условиями полученного предложения.', 'Для проживания, забронированного на определённую дату или период, действует исключение из 14-дневного права отказа от договора по статье 59, пункту 1, подпункту n Кодекса защиты прав потребителей Италии. Отмена регулируется условиями выбранного тарифа.'] },
      { heading: 'Помощь, доступность и жалобы', paragraphs: ['Язык можно выбрать в меню. С помощью клавиатуры можно переходить по ссылкам, заполнять запрос и искать свободные номера. Кнопка проверки наличия открывает поиск или переводит к полям дат. Следующие шаги бронирования проходят во внешнем сервисе Ericsoft.', 'Обратитесь на стойку регистрации за помощью с сайтом или системой Ericsoft, по вопросам доступности отеля или чтобы подать жалобу. При сообщении о проблеме с сайтом укажите страницу и шаг, на котором она возникла.'] },
    ],
  },
};
