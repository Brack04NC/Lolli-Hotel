function escape(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

export const enquiryCopy = {
  it: {
    heading: 'Richiedi un preventivo',
    intro: 'Indica le date e le tue esigenze. La reception ti risponderà via e-mail con una proposta per il soggiorno.',
    name: 'Nome', email: 'E-mail', phone: 'Telefono (facoltativo)', arrival: 'Arrivo', departure: 'Partenza',
    adults: 'Adulti', children: 'Bambini', message: 'Le tue richieste',
    messageHint: 'Descrivi le camere e i servizi desiderati. Per i bambini indica soltanto l’età. Evita dati sanitari, documenti di identità e dati di pagamento. Da 10 a 5.000 caratteri.',
    privacy: 'Ho letto l’informativa sul trattamento dei dati personali.', privacyLink: 'Leggi l’informativa privacy',
    submit: 'Invia la richiesta', sending: 'Invio in corso…', retry: 'Riprova l’invio',
    error: 'Il servizio non ha confermato la ricezione. I dati sono ancora nel modulo per riprovare.',
    validation: 'Controlla i campi indicati prima di inviare la richiesta.',
    required: 'Compila questo campo.', emailError: 'Inserisci un indirizzo e-mail valido.',
    nameError: 'Inserisci il nome, da 2 a 120 caratteri.', messageError: 'Scrivi una richiesta da 10 a 5.000 caratteri.',
    phoneError: 'Inserisci al massimo 40 caratteri.', numberError: 'Scegli un numero intero nell’intervallo indicato.',
    privacyError: 'Conferma di aver letto l’informativa privacy.',
    arrivalError: 'La data di arrivo deve essere oggi o una data futura.', departureError: 'La partenza deve essere successiva all’arrivo.',
    noScript: 'Per inviare questo modulo abilita JavaScript nel browser. Puoi contattare la reception anche via e-mail, telefono o WhatsApp.',
    confirmationTitle: 'Richiesta ricevuta',
    confirmationDescription: 'Il servizio di invio ha accettato la richiesta di preventivo per il Lolli Palace Hotel.',
    confirmationHeading: 'La reception ti risponderà via e-mail',
    confirmationText: 'Grazie per averci scritto. Riceverai una risposta con le informazioni e le condizioni del soggiorno. La prenotazione sarà confermata soltanto dopo gli accordi con la reception.',
  },
  en: {
    heading: 'Request a quote',
    intro: 'Tell us your dates and what you need. Reception will reply by email with a proposal for your stay.',
    name: 'Name', email: 'Email', phone: 'Telephone (optional)', arrival: 'Arrival', departure: 'Departure',
    adults: 'Adults', children: 'Children', message: 'Your requests',
    messageHint: 'Describe the rooms and services you need. For children, provide only their ages. Avoid health information, identity documents and payment details. Between 10 and 5,000 characters.',
    privacy: 'I have read the notice about the processing of personal data.', privacyLink: 'Read the privacy notice',
    submit: 'Send request', sending: 'Sending…', retry: 'Try sending again',
    error: 'The service has not confirmed receipt. Your details are still in the form so you can try again.',
    validation: 'Check the indicated fields before sending your request.',
    required: 'Complete this field.', emailError: 'Enter a valid email address.',
    nameError: 'Enter your name using 2 to 120 characters.', messageError: 'Write a request using 10 to 5,000 characters.',
    phoneError: 'Use no more than 40 characters.', numberError: 'Choose a whole number within the indicated range.',
    privacyError: 'Confirm that you have read the privacy notice.',
    arrivalError: 'Arrival must be today or a future date.', departureError: 'Departure must be after arrival.',
    noScript: 'Enable JavaScript in your browser to send this form. You can also contact reception by email, telephone or WhatsApp.',
    confirmationTitle: 'Request received',
    confirmationDescription: 'The delivery service has accepted your quote request for Lolli Palace Hotel.',
    confirmationHeading: 'Reception will reply by email',
    confirmationText: 'Thank you for contacting us. You will receive a reply with information and conditions for your stay. Your booking will be confirmed once you have agreed the details with reception.',
  },
  fr: {
    heading: 'Demander un devis',
    intro: 'Indiquez vos dates et vos besoins. La réception vous répondra par e-mail avec une proposition de séjour.',
    name: 'Nom', email: 'E-mail', phone: 'Téléphone (facultatif)', arrival: 'Arrivée', departure: 'Départ',
    adults: 'Adultes', children: 'Enfants', message: 'Vos demandes',
    messageHint: 'Décrivez les chambres et services souhaités. Pour les enfants, indiquez uniquement leur âge. Évitez les données de santé, les pièces d’identité et les données de paiement. De 10 à 5 000 caractères.',
    privacy: 'J’ai lu les informations sur le traitement des données personnelles.', privacyLink: 'Lire la politique de confidentialité',
    submit: 'Envoyer la demande', sending: 'Envoi en cours…', retry: 'Réessayer l’envoi',
    error: 'Le service n’a pas confirmé la réception. Vos informations sont conservées dans le formulaire pour réessayer.',
    validation: 'Vérifiez les champs indiqués avant d’envoyer votre demande.',
    required: 'Remplissez ce champ.', emailError: 'Saisissez une adresse e-mail valide.',
    nameError: 'Saisissez votre nom, de 2 à 120 caractères.', messageError: 'Rédigez une demande de 10 à 5 000 caractères.',
    phoneError: 'Saisissez 40 caractères au maximum.', numberError: 'Choisissez un nombre entier dans l’intervalle indiqué.',
    privacyError: 'Confirmez avoir lu la politique de confidentialité.',
    arrivalError: 'L’arrivée doit être aujourd’hui ou à une date future.', departureError: 'Le départ doit être après l’arrivée.',
    noScript: 'Activez JavaScript dans votre navigateur pour envoyer ce formulaire. Vous pouvez également contacter la réception par e-mail, téléphone ou WhatsApp.',
    confirmationTitle: 'Demande reçue',
    confirmationDescription: 'Le service d’envoi a accepté votre demande de devis pour le Lolli Palace Hotel.',
    confirmationHeading: 'La réception vous répondra par e-mail',
    confirmationText: 'Merci de nous avoir contactés. Vous recevrez une réponse avec les informations et conditions de votre séjour. Votre réservation sera confirmée après accord avec la réception.',
  },
  ru: {
    heading: 'Запросить предложение',
    intro: 'Укажите даты и ваши пожелания. Сотрудники отеля ответят по электронной почте и предложат условия проживания.',
    name: 'Имя', email: 'Электронная почта', phone: 'Телефон (необязательно)', arrival: 'Заезд', departure: 'Выезд',
    adults: 'Взрослые', children: 'Дети', message: 'Ваши пожелания',
    messageHint: 'Опишите желаемые номера и услуги. Для детей укажите только возраст. Избегайте сведений о здоровье, документов, удостоверяющих личность, и платёжных данных. От 10 до 5 000 символов.',
    privacy: 'Я прочитал(а) информацию об обработке персональных данных.', privacyLink: 'Открыть политику конфиденциальности',
    submit: 'Отправить запрос', sending: 'Отправка…', retry: 'Повторить отправку',
    error: 'Сервис не подтвердил получение запроса. Введённые данные сохранены в форме для повторной попытки.',
    validation: 'Проверьте указанные поля перед отправкой запроса.',
    required: 'Заполните это поле.', emailError: 'Введите действительный адрес электронной почты.',
    nameError: 'Введите имя длиной от 2 до 120 символов.', messageError: 'Напишите запрос длиной от 10 до 5 000 символов.',
    phoneError: 'Введите не более 40 символов.', numberError: 'Выберите целое число в указанном диапазоне.',
    privacyError: 'Подтвердите, что вы прочитали политику конфиденциальности.',
    arrivalError: 'Дата заезда должна быть сегодня или в будущем.', departureError: 'Дата выезда должна быть позже даты заезда.',
    noScript: 'Чтобы отправить форму, включите JavaScript в браузере. Также можно связаться со стойкой регистрации по электронной почте, телефону или WhatsApp.',
    confirmationTitle: 'Запрос получен',
    confirmationDescription: 'Сервис отправки принял ваш запрос на предложение для отеля Lolli Palace.',
    confirmationHeading: 'Мы ответим по электронной почте',
    confirmationText: 'Спасибо за обращение. Вы получите ответ с информацией и условиями проживания. Бронирование будет подтверждено после согласования со стойкой регистрации.',
  },
};

const testRecipient = 'doppian2026@gmail.com';

export function enquiryDelivery({ review = false, useResend = false } = {}) {
  const recipient = review ? testRecipient : (process.env.FORM_SUBMIT_TO ?? testRecipient).trim();
  if (!/^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i.test(recipient) || recipient.length > 254) {
    throw new Error('FORM_SUBMIT_TO must contain one valid email address.');
  }
  return { useResend, test: recipient.toLowerCase() === testRecipient, recipient };
}

const deliveryCopy = {
  it: {
    testHeading: 'Modulo di prova',
    testIntro: 'Usa soltanto dati fittizi per collaudare il modulo. Per un preventivo reale contatta la reception tramite i recapiti presenti in questa pagina.',
    testNotice: (recipient, provider) => `Le richieste di prova vengono recapitate a ${recipient} tramite ${provider}.`,
    notice: provider => `L’invio del modulo utilizza ${provider}. Il telefono è facoltativo.`,
    testSubmit: 'Invia la richiesta di prova',
    confirmationTitle: 'Richiesta di prova ricevuta',
    confirmationDescription: 'Il servizio ha accettato la richiesta di prova.',
    confirmationHeading: 'Invio di prova accettato',
    confirmationText: recipient => `La richiesta di prova è stata accettata per il recapito a ${recipient}. Per un soggiorno reale contatta la reception tramite i recapiti dell’hotel.`,
  },
  en: {
    testHeading: 'Test form',
    testIntro: 'Use fictional details only to test this form. For a real quotation, contact reception using the details on this page.',
    testNotice: (recipient, provider) => `Test requests are delivered to ${recipient} through ${provider}.`,
    notice: provider => `This form uses ${provider} to deliver your message. The telephone number is optional.`,
    testSubmit: 'Send test request',
    confirmationTitle: 'Test request received',
    confirmationDescription: 'The service has accepted the test request.',
    confirmationHeading: 'Test submission accepted',
    confirmationText: recipient => `Your test request has been accepted for delivery to ${recipient}. For a real stay, contact reception using the hotel’s contact details.`,
  },
  fr: {
    testHeading: 'Formulaire de test',
    testIntro: 'Utilisez uniquement des données fictives pour tester ce formulaire. Pour un devis réel, contactez la réception aux coordonnées indiquées sur cette page.',
    testNotice: (recipient, provider) => `Les demandes de test sont envoyées à ${recipient} via ${provider}.`,
    notice: provider => `Ce formulaire utilise ${provider} pour transmettre votre message. Le téléphone est facultatif.`,
    testSubmit: 'Envoyer la demande de test',
    confirmationTitle: 'Demande de test reçue',
    confirmationDescription: 'Le service a accepté la demande de test.',
    confirmationHeading: 'Envoi de test accepté',
    confirmationText: recipient => `Votre demande de test a été acceptée pour être envoyée à ${recipient}. Pour un séjour réel, contactez la réception aux coordonnées de l’hôtel.`,
  },
  ru: {
    testHeading: 'Тестовая форма',
    testIntro: 'Для проверки формы используйте только вымышленные данные. Чтобы получить предложение для реального проживания, свяжитесь со стойкой регистрации по контактам на этой странице.',
    testNotice: (recipient, provider) => `Тестовые запросы отправляются на ${recipient} через ${provider}.`,
    notice: provider => `Эта форма использует ${provider} для отправки вашего сообщения. Номер телефона указывать необязательно.`,
    testSubmit: 'Отправить тестовый запрос',
    confirmationTitle: 'Тестовый запрос получен',
    confirmationDescription: 'Сервис принял тестовый запрос.',
    confirmationHeading: 'Тестовая отправка принята',
    confirmationText: recipient => `Ваш тестовый запрос принят для отправки на ${recipient}. Для реального проживания свяжитесь со стойкой регистрации по контактам отеля.`,
  },
};

export function enquiryConfirmationFor(language, delivery) {
  const copy = enquiryCopy[language];
  const test = deliveryCopy[language];
  return {
    title: delivery.test ? test.confirmationTitle : copy.confirmationTitle,
    description: delivery.test ? test.confirmationDescription : copy.confirmationDescription,
    intro: delivery.test ? test.confirmationDescription : copy.confirmationDescription,
    sections: [{
      heading: delivery.test ? test.confirmationHeading : copy.confirmationHeading,
      paragraphs: [delivery.test ? test.confirmationText(delivery.recipient) : copy.confirmationText],
    }],
  };
}

export const enquiryConfirmation = Object.fromEntries(Object.keys(enquiryCopy).map(language =>
  [language, enquiryConfirmationFor(language, enquiryDelivery({ review: true }))]));

export function renderEnquiry(language, routes, delivery = enquiryDelivery()) {
  const action = delivery.useResend ? '/api/enquiry' : 'https://formsubmit.co/ajax/' + encodeURIComponent(delivery.recipient).replace('%40', '@');
  const provider = delivery.useResend ? 'Resend' : 'FormSubmit';
  const context = deliveryCopy[language];
  const copy = { ...enquiryCopy[language] };
  if (delivery.test) {
    copy.intro = context.testIntro;
    copy.submit = context.testSubmit;
  }
  const messages = Object.fromEntries(['sending', 'submit', 'retry', 'error', 'validation', 'required', 'emailError', 'nameError', 'messageError', 'phoneError', 'numberError', 'privacyError', 'arrivalError', 'departureError'].map(key => [key, copy[key]]));
  const input = (name, type, attributes) => `<label class="enquiry-field"><span>${escape(copy[name])}</span><input name="${name}" type="${type}" ${attributes}></label>`;
  return `<section class="detail-section enquiry-section" id="enquiry" aria-labelledby="enquiry-title">
    <h2 id="enquiry-title">${escape(copy.heading)}</h2>
    <p>${escape(copy.intro)}</p>
    <div class="enquiry-notice" id="enquiry-delivery-notice">
      ${delivery.test ? `<strong>${escape(context.testHeading)}</strong><p>${escape(context.testNotice(delivery.recipient, provider))}</p>` : ''}
      <p>${escape(context.notice(provider))} <a href="${escape(routes.privacy)}">${escape(copy.privacyLink)}</a></p>
    </div>
    <form class="enquiry-form" data-enquiry-form data-success-url="${escape(routes.enquiryThanks)}" data-messages="${escape(JSON.stringify(messages))}" action="${action}" method="post" aria-labelledby="enquiry-title" aria-describedby="enquiry-delivery-notice">
      <fieldset disabled>
        <input type="hidden" name="language" value="${language}">
        <div class="enquiry-honeypot" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <div class="enquiry-grid">
          ${input('name', 'text', 'required minlength="2" maxlength="120" autocomplete="name"')}
          ${input('email', 'email', 'required maxlength="254" autocomplete="email" inputmode="email"')}
          ${input('phone', 'tel', 'maxlength="40" autocomplete="tel"')}
          ${input('arrival', 'date', 'required')}
          ${input('departure', 'date', 'required')}
          ${input('adults', 'number', 'required min="1" max="10" step="1" value="2" inputmode="numeric"')}
          ${input('children', 'number', 'required min="0" max="10" step="1" value="0" inputmode="numeric"')}
        </div>
        <label class="enquiry-field"><span>${escape(copy.message)}</span><textarea name="message" required minlength="10" maxlength="5000" rows="5" aria-describedby="enquiry-message-hint"></textarea></label>
        <p class="enquiry-hint" id="enquiry-message-hint">${escape(copy.messageHint)}</p>
        <label class="enquiry-privacy"><input type="checkbox" name="privacy" required><span>${escape(copy.privacy)} <a href="${escape(routes.privacy)}">${escape(copy.privacyLink)}</a></span></label>
        <button class="button" type="submit">${escape(copy.submit)}</button>
      </fieldset>
      <p class="enquiry-status" data-enquiry-status role="status" aria-live="polite" aria-atomic="true" tabindex="-1"></p>
    </form>
    <noscript><p>${escape(copy.noScript)}</p></noscript>
  </section>`;
}
