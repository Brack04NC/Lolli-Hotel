// Keep the dates and guests when the visitor opens a room or changes language.
const bookingDraftKey = 'lolli-drone-booking';
const bookingFields = ['arrival', 'departure', 'pax'];

for (const form of document.querySelectorAll('[data-booking-form]')) {
  const [arrival, departure, guests] = bookingFields.map(name => form.elements.namedItem(name));

  function restoreDraft() {
    let draft;
    try {
      draft = JSON.parse(sessionStorage.getItem(bookingDraftKey));
    } catch {
      return;
    }
    if (!draft) return;

    arrival.value = draft.arrival;
    departure.value = draft.departure;
    if ([...guests.options].some(option => option.value === draft.pax)) {
      guests.value = draft.pax;
    }
    // Let the existing booking script refresh date constraints.
    form.dispatchEvent(new Event('focusin'));
  }

  function rememberDraft() {
    const choice = Object.fromEntries(bookingFields.map(name => [name, form.elements.namedItem(name).value]));
    try {
      sessionStorage.setItem(bookingDraftKey, JSON.stringify(choice));
    } catch {
      // Storage is optional and does not affect the Ericsoft request.
    }
  }

  if (!arrival.value && !departure.value) restoreDraft();
  form.addEventListener('input', rememberDraft);
  form.addEventListener('change', rememberDraft);
  form.addEventListener('submit', rememberDraft);
  window.addEventListener('pageshow', event => {
    if (event.persisted || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') {
      // Wait until browser history has restored its own form state.
      setTimeout(restoreDraft, 0);
    }
  });
}
