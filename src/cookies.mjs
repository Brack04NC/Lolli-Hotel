import { guestContent } from './guest-guide-content.mjs';

const copy = {
  it: {
    storage: 'La scelta della lingua e i comandi della galleria e del video funzionano senza memorizzare preferenze nel browser. La cache delle risorse è gestita dal browser.',
    heading: 'Invio del modulo di preventivo',
    formSubmit: 'Il browser contatta FormSubmit dopo l’invio del modulo. La richiesta invia i dati compilati senza includere i cookie di FormSubmit.',
    resend: 'Dopo l’invio del modulo, il browser contatta il server del sito. Il server inoltra il messaggio tramite Resend.',
    demo: 'Per il collaudo del modulo usa solo dati fittizi.',
  },
  en: {
    storage: 'Language selection and the gallery and video controls work without storing preferences in the browser. The browser manages its own cache of site resources.',
    heading: 'Submitting a quote request',
    formSubmit: 'Your browser contacts FormSubmit after you submit the form. It sends the completed fields without including FormSubmit cookies.',
    resend: 'After you submit the form, your browser contacts the website server. The server forwards the message through Resend.',
    demo: 'Use only fictional details to test the form.',
  },
  fr: {
    storage: 'Le choix de la langue et les commandes de la galerie et de la vidéo fonctionnent sans enregistrer de préférences dans le navigateur. Celui-ci gère son propre cache des ressources du site.',
    heading: 'Envoi d’une demande de devis',
    formSubmit: 'Le navigateur contacte FormSubmit après l’envoi du formulaire. Il transmet les champs renseignés sans inclure les cookies de FormSubmit.',
    resend: 'Après l’envoi du formulaire, le navigateur contacte le serveur du site. Le serveur transfère le message via Resend.',
    demo: 'Utilisez uniquement des données fictives pour tester le formulaire.',
  },
  ru: {
    storage: 'Язык, фотогалерея и видео работают без сохранения настроек в браузере. Браузер самостоятельно управляет кэшем ресурсов сайта.',
    heading: 'Отправка запроса предложения',
    formSubmit: 'После отправки формы браузер обращается к FormSubmit. Он передаёт заполненные поля без файлов cookie FormSubmit.',
    resend: 'После отправки формы браузер обращается к серверу сайта. Сервер пересылает сообщение через Resend.',
    demo: 'Для проверки формы используйте только вымышленные данные.',
  },
};

export function cookiesFor(language, { delivery = {} } = {}) {
  const notice = guestContent[language].cookies;
  const text = copy[language];
  const { useResend = false, test = true } = delivery;
  const [navigation, external, preferences] = notice.sections;
  return {
    ...notice,
    sections: [
      { ...navigation, paragraphs: [...navigation.paragraphs, text.storage] },
      {
        heading: text.heading,
        paragraphs: [useResend ? text.resend : text.formSubmit, ...(test ? [text.demo] : [])],
      },
      external,
      preferences,
    ],
  };
}
