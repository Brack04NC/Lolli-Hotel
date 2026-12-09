import { locales } from './content.mjs';

const bookingEngine = 'https://booking.ericsoft.com/BookingEngine/Book';
const hotelId = 'BA91AD31DDA75363';

function attr(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}

export function bookingHref(language) {
  return `${bookingEngine}?${new URLSearchParams({ idh: hotelId, lang: language })}`;
}

export function renderBooking(language, { anchor = true } = {}) {
  const labels = locales[language].booking;
  const { action } = labels;
  const guests = Array.from({ length: 5 }, (_, index) => {
    const adults = index + 1;
    return `<option value="${adults}_0_0"${adults === 2 ? ' selected' : ''}>${adults}</option>`;
  }).join('');

  return `<div class="booking-widget"${anchor ? ' id="availability" tabindex="-1"' : ''}>
    <form class="booking-form" data-booking-form method="get" action="${bookingEngine}"
      aria-label="${attr(action)}" data-past-arrival="${attr(labels.pastArrival)}"
      data-departure-before-arrival="${attr(labels.departureBeforeArrival)}">
      <input type="hidden" name="idh" value="${hotelId}">
      <input type="hidden" name="lang" value="${language}">
      <input type="hidden" name="cur" value="EUR">
      <label class="booking-field">
        <span>${labels.arrival}</span>
        <input type="date" name="arrival" required>
      </label>
      <label class="booking-field">
        <span>${labels.departure}</span>
        <input type="date" name="departure" required>
      </label>
      <label class="booking-field">
        <span>${labels.adults}</span>
        <select name="pax" required>${guests}</select>
      </label>
      <button class="button button-accent booking-submit" type="submit">${action}</button>
    </form>
    <a class="booking-options" href="${attr(bookingHref(language))}">${labels.details}</a>
  </div>`;
}
