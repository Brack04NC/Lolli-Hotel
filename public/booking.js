const propertyDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit',
});

for (const form of document.querySelectorAll('[data-booking-form]')) {
  const arrival = form.elements.namedItem('arrival');
  const departure = form.elements.namedItem('departure');

  function updateDates() {
    const today = propertyDate.format();
    const todayAtMidnight = Date.parse(today);
    const arrivalTime = arrival.valueAsNumber;
    arrival.min = today;
    const earliestArrival = arrivalTime >= todayAtMidnight ? arrivalTime : todayAtMidnight;
    const firstNight = new Date(earliestArrival);
    firstNight.setUTCDate(firstNight.getUTCDate() + 1);
    departure.min = Number.isNaN(firstNight.getTime()) ? '' : propertyDate.format(firstNight);

    const pastArrival = arrivalTime < todayAtMidnight;
    const earlyDeparture = departure.valueAsNumber <= earliestArrival;
    arrival.setCustomValidity(pastArrival ? form.dataset.pastArrival : '');
    departure.setCustomValidity(earlyDeparture ? form.dataset.departureBeforeArrival : '');
  }

  form.addEventListener('focusin', updateDates);
  form.addEventListener('input', updateDates);
  form.addEventListener('change', updateDates);
  form.addEventListener('submit', (event) => {
    updateDates();
    if (!form.reportValidity()) event.preventDefault();
  });
  window.addEventListener('pageshow', updateDates);
  updateDates();
}
