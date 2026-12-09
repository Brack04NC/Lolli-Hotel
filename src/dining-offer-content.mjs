import { libertyMenuCopy } from './liberty-menu-copy.mjs';

const menuSource = 'https://www.lollihotel.it/menu-ristorante-liberty-hotel-lolli-sanremo-3/';
const menuLink = menuSource + '#menu';
const lastMinuteSource = 'https://www.lollihotel.it/last-minute-hotel-albergo-sanremo/';

function menuPage(language, title) {
  const { description, intro, sourceLabel } = libertyMenuCopy[language];
  return { title, description, intro, source: menuSource, links: [{ label: sourceLabel, href: menuLink }] };
}

export const diningOfferContent = {
  it: {
    menu: menuPage('it', 'Menù e carta dei vini del Liberty'),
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
    menu: menuPage('en', 'Liberty menu and wine list'),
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
    menu: menuPage('fr', 'Menu et carte des vins du Liberty'),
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
    menu: menuPage('ru', 'Меню и винная карта ресторана Liberty'),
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
