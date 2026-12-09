function escape(value) {
  return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
}

export const enquiryCopy = {
  it: {
    heading: 'Richiedi un preventivo',
    intro: 'Indica le date e le tue esigenze. La reception ti risponderà via e-mail con una proposta per il soggiorno.',
    name: 'Nome e cognome', email: 'E-mail', phone: 'Telefono (facoltativo)', arrival: 'Arrivo', departure: 'Partenza',
    adults: 'Adulti', children: 'Bambini', message: 'Le tue richieste',
    messageHint: 'Indica l’età dei bambini ed eventuali esigenze per camere, parcheggio o altri servizi. Da 10 a 5.000 caratteri.',
    privacy: 'Ho letto l’informativa sul trattamento dei dati personali.', privacyLink: 'Leggi l’informativa privacy',
    submit: 'Invia la richiesta', sending: 'Invio in corso…', retry: 'Riprova l’invio',
    error: 'La richiesta non è stata inviata. I dati sono ancora nel modulo. Riprova oppure contatta la reception via e-mail o telefono.',
    validation: 'Controlla i campi indicati prima di inviare la richiesta.',
    required: 'Compila questo campo.', emailError: 'Inserisci un indirizzo e-mail valido.',
    nameError: 'Inserisci nome e cognome, da 2 a 120 caratteri.', messageError: 'Scrivi una richiesta da 10 a 5.000 caratteri.',
    phoneError: 'Inserisci al massimo 40 caratteri.', numberError: 'Scegli un numero intero nell’intervallo indicato.',
    privacyError: 'Conferma di aver letto l’informativa privacy.',
    arrivalError: 'La data di arrivo deve essere oggi o una data futura.', departureError: 'La partenza deve essere successiva all’arrivo.',
    noScript: 'Per inviare questo modulo abilita JavaScript nel browser. Puoi contattare la reception anche via e-mail, telefono o WhatsApp.',
    confirmationTitle: 'Richiesta ricevuta',
    confirmationDescription: 'La richiesta di preventivo è stata ricevuta dal Lolli Palace Hotel.',
    confirmationHeading: 'La reception ti risponderà via e-mail',
    confirmationText: 'Grazie per averci scritto. Riceverai una risposta con le informazioni e le condizioni del soggiorno. La prenotazione sarà confermata soltanto dopo gli accordi con la reception.',
  },
  en: {
    heading: 'Request a quote',
    intro: 'Tell us your dates and what you need. Reception will reply by email with a proposal for your stay.',
    name: 'Full name', email: 'Email', phone: 'Telephone (optional)', arrival: 'Arrival', departure: 'Departure',
    adults: 'Adults', children: 'Children', message: 'Your requests',
    messageHint: 'Include children’s ages and any room, parking or service requirements. Between 10 and 5,000 characters.',
    privacy: 'I have read the notice about the processing of personal data.', privacyLink: 'Read the privacy notice',
    submit: 'Send request', sending: 'Sending…', retry: 'Try sending again',
    error: 'Your request could not be sent. Your details are still in the form. Try again or contact reception by email or telephone.',
    validation: 'Check the indicated fields before sending your request.',
    required: 'Complete this field.', emailError: 'Enter a valid email address.',
    nameError: 'Enter your full name using 2 to 120 characters.', messageError: 'Write a request using 10 to 5,000 characters.',
    phoneError: 'Use no more than 40 characters.', numberError: 'Choose a whole number within the indicated range.',
    privacyError: 'Confirm that you have read the privacy notice.',
    arrivalError: 'Arrival must be today or a future date.', departureError: 'Departure must be after arrival.',
    noScript: 'Enable JavaScript in your browser to send this form. You can also contact reception by email, telephone or WhatsApp.',
    confirmationTitle: 'Request received',
    confirmationDescription: 'Lolli Palace Hotel has received your quote request.',
    confirmationHeading: 'Reception will reply by email',
    confirmationText: 'Thank you for contacting us. You will receive a reply with information and conditions for your stay. Your booking will be confirmed once you have agreed the details with reception.',
  },
  fr: {
    heading: 'Demander un devis',
    intro: 'Indiquez vos dates et vos besoins. La réception vous répondra par e-mail avec une proposition de séjour.',
    name: 'Nom et prénom', email: 'E-mail', phone: 'Téléphone (facultatif)', arrival: 'Arrivée', departure: 'Départ',
    adults: 'Adultes', children: 'Enfants', message: 'Vos demandes',
    messageHint: 'Précisez l’âge des enfants et vos besoins concernant les chambres, le parking ou les services. De 10 à 5 000 caractères.',
    privacy: 'J’ai lu les informations sur le traitement des données personnelles.', privacyLink: 'Lire la politique de confidentialité',
    submit: 'Envoyer la demande', sending: 'Envoi en cours…', retry: 'Réessayer l’envoi',
    error: 'Votre demande n’a pas pu être envoyée. Vos informations sont conservées dans le formulaire. Réessayez ou contactez la réception par e-mail ou téléphone.',
    validation: 'Vérifiez les champs indiqués avant d’envoyer votre demande.',
    required: 'Remplissez ce champ.', emailError: 'Saisissez une adresse e-mail valide.',
    nameError: 'Saisissez vos nom et prénom, de 2 à 120 caractères.', messageError: 'Rédigez une demande de 10 à 5 000 caractères.',
    phoneError: 'Saisissez 40 caractères au maximum.', numberError: 'Choisissez un nombre entier dans l’intervalle indiqué.',
    privacyError: 'Confirmez avoir lu la politique de confidentialité.',
    arrivalError: 'L’arrivée doit être aujourd’hui ou à une date future.', departureError: 'Le départ doit être après l’arrivée.',
    noScript: 'Activez JavaScript dans votre navigateur pour envoyer ce formulaire. Vous pouvez également contacter la réception par e-mail, téléphone ou WhatsApp.',
    confirmationTitle: 'Demande reçue',
    confirmationDescription: 'Le Lolli Palace Hotel a reçu votre demande de devis.',
    confirmationHeading: 'La réception vous répondra par e-mail',
    confirmationText: 'Merci de nous avoir contactés. Vous recevrez une réponse avec les informations et conditions de votre séjour. Votre réservation sera confirmée après accord avec la réception.',
  },
  ru: {
    heading: 'Запросить предложение',
    intro: 'Укажите даты и ваши пожелания. Сотрудники отеля ответят по электронной почте и предложат условия проживания.',
    name: 'Имя и фамилия', email: 'Электронная почта', phone: 'Телефон (необязательно)', arrival: 'Заезд', departure: 'Выезд',
    adults: 'Взрослые', children: 'Дети', message: 'Ваши пожелания',
    messageHint: 'Укажите возраст детей и пожелания по номеру, парковке или услугам. От 10 до 5 000 символов.',
    privacy: 'Я прочитал(а) информацию об обработке персональных данных.', privacyLink: 'Открыть политику конфиденциальности',
    submit: 'Отправить запрос', sending: 'Отправка…', retry: 'Повторить отправку',
    error: 'Не удалось отправить запрос. Введённые данные сохранены в форме. Повторите попытку или свяжитесь со стойкой регистрации по электронной почте или телефону.',
    validation: 'Проверьте указанные поля перед отправкой запроса.',
    required: 'Заполните это поле.', emailError: 'Введите действительный адрес электронной почты.',
    nameError: 'Введите имя и фамилию длиной от 2 до 120 символов.', messageError: 'Напишите запрос длиной от 10 до 5 000 символов.',
    phoneError: 'Введите не более 40 символов.', numberError: 'Выберите целое число в указанном диапазоне.',
    privacyError: 'Подтвердите, что вы прочитали политику конфиденциальности.',
    arrivalError: 'Дата заезда должна быть сегодня или в будущем.', departureError: 'Дата выезда должна быть позже даты заезда.',
    noScript: 'Чтобы отправить форму, включите JavaScript в браузере. Также можно связаться со стойкой регистрации по электронной почте, телефону или WhatsApp.',
    confirmationTitle: 'Запрос получен',
    confirmationDescription: 'Отель Lolli Palace получил ваш запрос на предложение.',
    confirmationHeading: 'Мы ответим по электронной почте',
    confirmationText: 'Спасибо за обращение. Вы получите ответ с информацией и условиями проживания. Бронирование будет подтверждено после согласования со стойкой регистрации.',
  },
};

export const enquiryConfirmation = Object.fromEntries(Object.entries(enquiryCopy).map(([language, copy]) => [language, {
  title: copy.confirmationTitle,
  description: copy.confirmationDescription,
  intro: copy.confirmationDescription,
  sections: [{ heading: copy.confirmationHeading, paragraphs: [copy.confirmationText] }],
}]));

export function renderEnquiry(language, routes, useResend) {
  const action = useResend ? '/api/enquiry' : 'https://formsubmit.co/ajax/doppian2026@gmail.com';
  const copy = enquiryCopy[language];
  const messages = Object.fromEntries(['sending', 'submit', 'retry', 'error', 'validation', 'required', 'emailError', 'nameError', 'messageError', 'phoneError', 'numberError', 'privacyError', 'arrivalError', 'departureError'].map(key => [key, copy[key]]));
  const input = (name, type, attributes) => `<label class="enquiry-field"><span>${escape(copy[name])}</span><input name="${name}" type="${type}" ${attributes}></label>`;
  return `<section class="detail-section enquiry-section" id="enquiry" aria-labelledby="enquiry-title">
    <h2 id="enquiry-title">${escape(copy.heading)}</h2>
    <p>${escape(copy.intro)}</p>
    <form class="enquiry-form" data-enquiry-form data-success-url="${escape(routes.enquiryThanks)}" data-messages="${escape(JSON.stringify(messages))}" action="${action}" method="post" aria-labelledby="enquiry-title">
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
        <label class="enquiry-consent"><input type="checkbox" name="privacy" required><span>${escape(copy.privacy)} <a href="${escape(routes.privacy)}">${escape(copy.privacyLink)}</a></span></label>
        <button class="button" type="submit">${escape(copy.submit)}</button>
      </fieldset>
      <p class="enquiry-status" data-enquiry-status role="status" aria-live="polite" aria-atomic="true" tabindex="-1"></p>
    </form>
    <noscript><p>${escape(copy.noScript)}</p></noscript>
  </section>`;
}
