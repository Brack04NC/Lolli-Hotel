function attachDroneReviews(root) {
  const track = root.querySelector('[data-drone-review-track]');
  const controls = root.querySelector('[data-drone-review-controls]');
  const previous = root.querySelector('[data-drone-review-prev]');
  const next = root.querySelector('[data-drone-review-next]');
  const pause = root.querySelector('[data-drone-review-pause]');
  const position = root.querySelector('[data-drone-review-position]');
  const status = root.querySelector('[data-drone-review-status]');
  const cards = [...(track?.children ?? [])].filter(card => card.tagName === 'LI');
  if (!track || !controls || !previous || !next || !pause || !position || cards.length < 2) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pauseLabel = pause.querySelector('[data-drone-review-pause-label]') ?? pause;
  let timer;
  let frame;
  let visible = false;
  let hovered = false;
  let focused = false;
  let manuallyPaused = false;
  let index = 0;
  let requestedIndex;
  let scrollSettle;

  function stopTimer() {
    clearTimeout(timer);
    timer = undefined;
  }

  function offsets() {
    const left = track.getBoundingClientRect().left;
    const padding = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0;
    const maximum = track.scrollWidth - track.clientWidth;
    return cards.map(card => Math.min(maximum, Math.max(0,
      track.scrollLeft + card.getBoundingClientRect().left - left - padding)));
  }

  function syncPosition() {
    const destinations = offsets();
    index = requestedIndex ?? destinations.reduce((nearest, target, candidate) =>
      Math.abs(target - track.scrollLeft) < Math.abs(destinations[nearest] - track.scrollLeft) ? candidate : nearest, 0);
    position.textContent = `${index + 1} / ${cards.length}`;
  }

  function syncPause() {
    const label = manuallyPaused ? pause.dataset.labelPlay : pause.dataset.labelPause;
    pauseLabel.textContent = label;
    pause.setAttribute('aria-label', label);
    pause.setAttribute('aria-pressed', String(manuallyPaused));
    pause.hidden = reducedMotion.matches;
  }

  function schedule() {
    stopTimer();
    if (reducedMotion.matches || manuallyPaused || !visible || hovered || focused || document.hidden) return;
    timer = setTimeout(() => {
      move(1);
      schedule();
    }, 10000);
  }

  function move(direction, announce = false) {
    syncPosition();
    index = (index + direction + cards.length) % cards.length;
    requestedIndex = index;
    settlePosition(400);
    track.scrollTo({ left: offsets()[index], behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    position.textContent = `${index + 1} / ${cards.length}`;
    if (announce && status) {
      status.textContent = status.dataset.droneReviewStatus
        .replace('{current}', index + 1).replace('{total}', cards.length);
    }
  }

  function settlePosition(delay = 180) {
    clearTimeout(scrollSettle);
    scrollSettle = setTimeout(() => {
      requestedIndex = undefined;
      syncPosition();
    }, delay);
  }

  function manualSwipe() {
    requestedIndex = undefined;
    manualPause();
  }

  function manualPause() {
    manuallyPaused = true;
    syncPause();
    stopTimer();
  }

  previous.addEventListener('click', () => {
    manualPause();
    move(-1, true);
  });
  next.addEventListener('click', () => {
    manualPause();
    move(1, true);
  });
  pause.addEventListener('click', () => {
    manuallyPaused = !manuallyPaused;
    // Explicit resume also works when a touch browser keeps the button focused.
    if (!manuallyPaused) focused = false;
    syncPause();
    schedule();
  });
  track.addEventListener('pointerdown', manualSwipe, { passive: true });
  track.addEventListener('wheel', event => {
    if (event.deltaX || (event.shiftKey && event.deltaY)) manualSwipe();
  }, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    manualPause();
    move(event.key === 'ArrowRight' ? 1 : -1, true);
  });
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(syncPosition);
    settlePosition();
  }, { passive: true });
  root.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = true;
    stopTimer();
  });
  root.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovered = false;
    schedule();
  });
  root.addEventListener('focusin', () => {
    focused = true;
    stopTimer();
  });
  root.addEventListener('focusout', event => {
    focused = root.contains(event.relatedTarget);
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);

  function resize() {
    requestedIndex = undefined;
    clearTimeout(scrollSettle);
    syncPosition();
    schedule();
  }

  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) manualPause();
    syncPause();
    schedule();
  });
  window.addEventListener('resize', resize, { passive: true });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      schedule();
    }, { threshold: [0, 0.2] });
    observer.observe(track);
  } else {
    const updateVisibility = () => {
      const bounds = track.getBoundingClientRect();
      visible = bounds.top < innerHeight && bounds.bottom > 0;
      schedule();
    };
    window.addEventListener('scroll', updateVisibility, { passive: true });
    updateVisibility();
  }
  controls.hidden = false;
  syncPause();
  resize();
}

for (const root of document.querySelectorAll('[data-drone-reviews]')) attachDroneReviews(root);
