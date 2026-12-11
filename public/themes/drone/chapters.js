function attachRoomPicker(root) {
  const options = root.querySelector('.drone-room-options ul');
  const tabs = [...options.querySelectorAll('a')];
  const panels = [...root.querySelectorAll('.drone-room-panel')];
  const verticalLayout = matchMedia('(min-width: 900px)');

  function select(index, focus = false) {
    for (const [position, tab] of tabs.entries()) {
      const active = position === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    }

    if (focus) tabs[index].focus();
  }

  options.setAttribute('role', 'tablist');
  options.setAttribute('aria-labelledby', 'rooms-title');
  function syncOrientation() {
    options.setAttribute('aria-orientation', verticalLayout.matches ? 'vertical' : 'horizontal');
  }
  syncOrientation();
  verticalLayout.addEventListener('change', syncOrientation);

  for (const [index, tab] of tabs.entries()) {
    const panel = panels[index];
    tab.parentElement.setAttribute('role', 'presentation');
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;

    tab.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      select(index);
    });

    tab.addEventListener('keydown', event => {
      const previous = (index + tabs.length - 1) % tabs.length;
      const next = (index + 1) % tabs.length;
      const destination = {
        ArrowLeft: previous,
        ArrowRight: next,
        Home: 0,
        End: tabs.length - 1,
      };
      if (verticalLayout.matches) {
        destination.ArrowUp = previous;
        destination.ArrowDown = next;
      }

      if (event.key === ' ') {
        event.preventDefault();
        select(index);
      } else if (Object.hasOwn(destination, event.key)) {
        event.preventDefault();
        select(destination[event.key], true);
      }
    });
  }

  select(0);
}

function attachManualReviews(root) {
  const track = root.querySelector('[data-drone-review-track]');
  const cards = [...track.children];
  if (cards.length < 2) return;

  const controls = root.querySelector('[data-drone-review-controls]');
  const position = root.querySelector('[data-drone-review-position]');
  const status = root.querySelector('[data-drone-review-status]');
  let index = 0;
  let settleTimer;

  function offset(card) {
    return card.getBoundingClientRect().left - track.getBoundingClientRect().left;
  }

  function activate(next, announce = false) {
    if (next === index) return;
    const previous = cards[index];
    if (previous.contains(document.activeElement)) {
      track.focus({ preventScroll: true });
      announce = true;
    }

    previous.inert = true;
    index = next;
    cards[index].inert = false;
    position.textContent = `${index + 1} / ${cards.length}`;
    if (announce) {
      status.textContent = status.dataset.droneReviewStatus
        .replace('{current}', index + 1).replace('{total}', cards.length);
    }
  }

  function show(next) {
    const destination = (next + cards.length) % cards.length;
    track.scrollLeft += offset(cards[destination]);
    activate(destination, true);
  }

  function syncScroll() {
    const nearest = cards.reduce((nearest, card, candidate) =>
      Math.abs(offset(card)) < Math.abs(offset(cards[nearest])) ? candidate : nearest, index);
    activate(nearest);
  }

  root.querySelector('[data-drone-review-prev]').addEventListener('click', () => show(index - 1));
  root.querySelector('[data-drone-review-next]').addEventListener('click', () => show(index + 1));
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  if ('onscrollend' in track) {
    track.addEventListener('scrollend', syncScroll);
  } else {
    track.addEventListener('scroll', () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(syncScroll, 160);
    }, { passive: true });
  }

  for (const card of cards.slice(1)) card.inert = true;
  syncScroll();
  controls.hidden = false;
}

for (const picker of document.querySelectorAll('[data-drone-room-picker]')) attachRoomPicker(picker);
for (const reviews of document.querySelectorAll('[data-drone-reviews-manual]')) attachManualReviews(reviews);
