const enquiryDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit',
});

for (const form of document.querySelectorAll('[data-enquiry-form]')) {
  const messages = JSON.parse(form.dataset.messages);
  const fields = form.elements;
  const fieldset = form.querySelector('fieldset');
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('[data-enquiry-status]');
  const arrival = fields.namedItem('arrival');
  const departure = fields.namedItem('departure');
  const useResend = new URL(form.action).origin === location.origin;
  let pending = false;
  let previousPayload;
  let requestId;

  function validateField(field) {
    if (!field.name || field.type === 'hidden' || field.name === 'website') return;
    field.setCustomValidity('');
    let error = '';
    if (field.name === 'privacy' && !field.checked) error = messages.privacyError;
    else if (field.required && !field.value.trim()) error = messages.required;
    else if (field.name === 'name' && (field.value.trim().length < 2 || field.value.length > 120)) error = messages.nameError;
    else if (field.name === 'message' && (field.value.trim().length < 10 || field.value.length > 5000)) error = messages.messageError;
    else if (field.name === 'email' && (field.validity.typeMismatch || field.value.length > 254)) error = messages.emailError;
    else if (field.name === 'phone' && field.value.length > 40) error = messages.phoneError;
    else if (field.type === 'number' && !field.validity.valid) error = messages.numberError;
    field.setCustomValidity(error);
  }

  function validateDates() {
    const today = enquiryDate.format();
    arrival.min = today;
    const earliestArrival = arrival.value >= today ? arrival.value : today;
    const nextDay = new Date(earliestArrival + 'T12:00:00Z');
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);
    departure.min = enquiryDate.format(nextDay);
    if (arrival.value && arrival.value < today) arrival.setCustomValidity(messages.arrivalError);
    if (departure.value && departure.value <= earliestArrival) departure.setCustomValidity(messages.departureError);
  }

  function validate() {
    for (const field of fields) if (typeof field.setCustomValidity === 'function') validateField(field);
    validateDates();
  }

  function showError(text) {
    status.textContent = text;
    status.focus();
    button.textContent = messages.retry;
  }

  form.addEventListener('input', validate);
  form.addEventListener('change', validate);
  form.addEventListener('focusin', validate);
  window.addEventListener('pageshow', validate);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending) return;
    validate();
    if (!form.reportValidity()) return;
    const payload = {
      name: fields.namedItem('name').value.trim(),
      email: fields.namedItem('email').value.trim(),
      phone: fields.namedItem('phone').value.trim(),
      arrival: arrival.value,
      departure: departure.value,
      adults: Number(fields.namedItem('adults').value),
      children: Number(fields.namedItem('children').value),
      message: fields.namedItem('message').value.trim(),
      privacy: fields.namedItem('privacy').checked,
      language: fields.namedItem('language').value,
      website: fields.namedItem('website').value,
    };
    const signature = JSON.stringify(payload);
    if (useResend && signature !== previousPayload) {
      requestId = crypto.randomUUID();
      previousPayload = signature;
    }
    pending = true;
    fieldset.disabled = true;
    form.setAttribute('aria-busy', 'true');
    button.textContent = messages.sending;
    status.textContent = messages.sending;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    let rejectedFields = [];
    try {
      const response = await fetch(form.action, {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json',
          ...(useResend ? { 'Idempotency-Key': requestId } : {}) },
        body: JSON.stringify(useResend ? { ...payload, requestId } : {
          ...payload, _subject: 'Richiesta preventivo Lolli Palace · ' + payload.language.toUpperCase(),
          _honey: payload.website,
        }),
        signal: controller.signal,
      });
      const result = await response.json();
      const accepted = useResend
        ? response.status === 202 && result.accepted === true
        : response.ok && [true, 'true'].includes(result.success);
      if (accepted) {
        window.location.assign(form.dataset.successUrl);
        return;
      }
      if (response.status === 422 && Array.isArray(result.fields)) rejectedFields = result.fields;
      showError(response.status === 422 ? messages.validation : messages.error);
    } catch {
      showError(messages.error);
    } finally {
      clearTimeout(timeout);
      fieldset.disabled = false;
      pending = false;
      form.removeAttribute('aria-busy');
      const firstInvalid = rejectedFields.map(name => fields.namedItem(name)).find(field =>
        field && typeof field.setCustomValidity === 'function' && field.type !== 'hidden');
      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.setCustomValidity(messages.validation);
        firstInvalid.reportValidity();
      }
    }
  });

  form.noValidate = true;
  fieldset.disabled = false;
  validate();
}
