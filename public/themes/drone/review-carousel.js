function attachReviewCarousel(root) {
  const track = root.querySelector('[data-drone-review-track]');
  const cards = [...track.children];
  if (cards.length < 2 || !('IntersectionObserver' in window)) return;

  const status = root.querySelector('[data-drone-review-status]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let visible = false;
  let hovered = false;
  let activePointer;
  let rotationTimer;
  let settleTimer;

  function offset(card) {
    return card.getBoundingClientRect().left - track.getBoundingClientRect().left;
  }

  function activate(next, announce = false) {
    if (next !== index && cards[index].contains(document.activeElement)) {
      track.focus({ preventScroll: true });
    }

    index = next;
    for (const [position, card] of cards.entries()) card.inert = position !== index;
    if (announce) {
      status.textContent = status.dataset.droneReviewStatus
        .replace('{current}', index + 1).replace('{total}', cards.length);
    }
  }

  function scrollToCard(position, behavior) {
    track.scrollTo({ left: track.scrollLeft + offset(cards[position]), behavior });
  }

  function show(next, manual = false) {
    const destination = (next + cards.length) % cards.length;
    scrollToCard(destination, next === destination ? 'smooth' : 'instant');
    activate(destination, manual);
  }

  function scheduleRotation() {
    clearTimeout(rotationTimer);
    if (motion.matches || !visible || hovered || activePointer !== undefined ||
        document.hidden || root.contains(document.activeElement)) return;

    rotationTimer = setTimeout(() => {
      show(index + 1);
      scheduleRotation();
    }, 9000);
  }

  function syncScroll() {
    if (motion.matches) return;
    const nearest = cards.reduce((nearest, card, candidate) =>
      Math.abs(offset(card)) < Math.abs(offset(cards[nearest])) ? candidate : nearest, index);
    if (nearest !== index) activate(nearest, true);
    scheduleRotation();
  }

  function applyMotionPreference() {
    root.toggleAttribute('data-reviews-static', motion.matches);
    if (motion.matches) {
      track.removeAttribute('tabindex');
      for (const card of cards) card.inert = false;
    } else {
      track.tabIndex = 0;
      const focusedCard = cards.findIndex(card => card.contains(document.activeElement));
      activate(focusedCard < 0 ? index : focusedCard);
      scrollToCard(index, 'instant');
    }
    scheduleRotation();
  }

  track.addEventListener('keydown', event => {
    if (motion.matches || event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    show(index + (event.key === 'ArrowRight' ? 1 : -1), true);
  });
  track.addEventListener('pointerdown', event => {
    activePointer = event.pointerId;
    scheduleRotation();
  }, { passive: true });
  for (const type of ['pointerup', 'pointercancel']) {
    window.addEventListener(type, event => {
      if (event.pointerId !== activePointer) return;
      activePointer = undefined;
      scheduleRotation();
    }, { passive: true });
  }
  for (const type of ['pointerenter', 'pointerleave']) {
    root.addEventListener(type, event => {
      if (event.pointerType !== 'mouse') return;
      hovered = type === 'pointerenter';
      scheduleRotation();
    });
  }

  root.addEventListener('focusin', scheduleRotation);
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) queueMicrotask(scheduleRotation);
  });
  document.addEventListener('visibilitychange', scheduleRotation);
  motion.addEventListener('change', applyMotionPreference);
  if ('onscrollend' in track) {
    track.addEventListener('scrollend', syncScroll);
  } else {
    track.addEventListener('scroll', () => {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(syncScroll, 160);
    }, { passive: true });
  }

  root.setAttribute('data-drone-reviews-ready', '');
  applyMotionPreference();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .35;
    scheduleRotation();
  }, { threshold: .35 });
  observer.observe(track);
}

for (const reviews of document.querySelectorAll('[data-drone-reviews-auto]')) attachReviewCarousel(reviews);
