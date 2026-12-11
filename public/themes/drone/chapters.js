function attachRoomPicker(root) {
  const options = root.querySelector('.drone-room-options ul');
  const tabs = [...options.querySelectorAll('a')];
  const panels = [...root.querySelectorAll('.drone-room-panel')];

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
      const destination = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };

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

  function offset(card) {
    return card.getBoundingClientRect().left - track.getBoundingClientRect().left;
  }

  function show(next) {
    index = (next + cards.length) % cards.length;
    track.scrollLeft += offset(cards[index]);
    position.textContent = `${index + 1} / ${cards.length}`;
    status.textContent = status.dataset.droneReviewStatus
      .replace('{current}', index + 1).replace('{total}', cards.length);
  }

  root.querySelector('[data-drone-review-prev]').addEventListener('click', () => show(index - 1));
  root.querySelector('[data-drone-review-next]').addEventListener('click', () => show(index + 1));
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  track.addEventListener('scroll', () => {
    index = cards.reduce((nearest, card, candidate) =>
      Math.abs(offset(card)) < Math.abs(offset(cards[nearest])) ? candidate : nearest, index);
    position.textContent = `${index + 1} / ${cards.length}`;
  }, { passive: true });

  controls.hidden = false;
}

for (const picker of document.querySelectorAll('[data-drone-room-picker]')) attachRoomPicker(picker);
for (const reviews of document.querySelectorAll('[data-drone-reviews-manual]')) attachManualReviews(reviews);
