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

function attachReviewCarousel(root) {
  const track = root.querySelector('[data-drone-review-track]');
  const cards = [...track.children];
  if (cards.length < 2) return;

  const controls = root.querySelector('[data-drone-review-controls]');
  const rotationButton = controls.querySelector('[data-drone-review-pause]');
  const position = root.querySelector('[data-drone-review-position]');
  const status = root.querySelector('[data-drone-review-status]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let rotating = !motion.matches;
  let visible = false;
  let hovered = false;
  let rotationTimer;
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

  function show(next, manual = false) {
    if (manual) setRotation(false);
    const destination = (next + cards.length) % cards.length;
    const wraps = next !== destination;
    track.scrollTo({
      left: track.scrollLeft + offset(cards[destination]),
      behavior: wraps || motion.matches ? 'instant' : 'smooth',
    });
    activate(destination, manual);
  }

  function syncScroll() {
    const nearest = cards.reduce((nearest, card, candidate) =>
      Math.abs(offset(card)) < Math.abs(offset(cards[nearest])) ? candidate : nearest, index);
    activate(nearest, !rotating);
  }

  function scheduleRotation() {
    clearTimeout(rotationTimer);
    if (!rotating || !visible || hovered || document.hidden) return;
    rotationTimer = setTimeout(() => {
      show(index + 1);
      scheduleRotation();
    }, 9000);
  }

  function setRotation(enabled) {
    rotating = enabled && !motion.matches;
    rotationButton.hidden = motion.matches;
    rotationButton.textContent = rotating ? rotationButton.dataset.labelPause : rotationButton.dataset.labelPlay;
    root.toggleAttribute('data-rotating', rotating);
    scheduleRotation();
  }

  rotationButton.addEventListener('click', () => setRotation(!rotating));
  root.querySelector('[data-drone-review-prev]').addEventListener('click', () => show(index - 1, true));
  root.querySelector('[data-drone-review-next]').addEventListener('click', () => show(index + 1, true));
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1), true);
  });
  track.addEventListener('pointerdown', () => setRotation(false), { passive: true });

  root.addEventListener('focusin', event => {
    // Let pointer activation of the rotation control toggle its current state.
    if (event.target !== rotationButton || event.target.matches(':focus-visible')) setRotation(false);
  });
  for (const type of ['pointerenter', 'pointerleave']) {
    root.addEventListener(type, event => {
      if (event.pointerType !== 'mouse') return;
      hovered = type === 'pointerenter';
      scheduleRotation();
    });
  }
  document.addEventListener('visibilitychange', scheduleRotation);
  motion.addEventListener('change', () => setRotation(rotating));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .35;
      scheduleRotation();
    }, { threshold: .35 });
    observer.observe(track);
  }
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
  root.setAttribute('data-drone-reviews-ready', '');
  controls.hidden = false;
  setRotation(rotating);
}

for (const picker of document.querySelectorAll('[data-drone-room-picker]')) attachRoomPicker(picker);
for (const reviews of document.querySelectorAll('[data-drone-reviews-carousel]')) attachReviewCarousel(reviews);
