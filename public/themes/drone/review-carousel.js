function attachReviewCarousel(root) {
  const viewport = root.querySelector('[data-drone-review-viewport]');
  const track = root.querySelector('[data-drone-review-track]');
  const cards = [...track.children];
  if (cards.length < 2 || !('IntersectionObserver' in window)) return;

  const status = root.querySelector('[data-drone-review-status]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const speed = 24; // CSS pixels per second.
  let copies = [];
  let visible = false;
  let mouse;
  let frame;
  let loopWidth = 0;
  let cardWidth = 0;
  let step = 0;
  let offset = 0;
  let nativeOffset = 0;
  let lastTime;
  let keyboardMove;

  function readNativeScroll() {
    const position = Math.max(0, viewport.scrollLeft);
    if (position === nativeOffset) return false;
    nativeOffset = offset = position;
    track.style.transform = '';
    keyboardMove = undefined;
    return true;
  }

  function cardIsUnderMouse() {
    if (!mouse || !step) return false;
    const bounds = viewport.getBoundingClientRect();
    const x = mouse.x - bounds.left;
    return x >= 0 && x < bounds.width && mouse.y >= bounds.top && mouse.y < bounds.bottom &&
      (x + offset) % step < cardWidth;
  }

  function paint(position) {
    offset = ((position % loopWidth) + loopWidth) % loopWidth;
    const whole = Math.round(offset);
    if (whole !== nativeOffset) {
      viewport.scrollLeft = whole;
      nativeOffset = viewport.scrollLeft;
    }
    // Native scroll positions may round to pixels. The single track fills in the fraction.
    track.style.transform = `translate3d(${nativeOffset - offset}px, 0, 0)`;
  }

  function move(time) {
    frame = undefined;
    const scrolled = readNativeScroll();
    if (keyboardMove) {
      const { from, to, start } = keyboardMove;
      const progress = Math.min(1, Math.max(0, (time - start) / 280));
      paint(from + (to - from) * (1 - (1 - progress) ** 3));
      if (progress === 1) keyboardMove = undefined;
    } else if (cardIsUnderMouse()) {
      return;
    } else if (lastTime !== undefined && !scrolled) {
      const elapsed = Math.min(time - lastTime, 50);
      paint(offset + elapsed * speed / 1000);
    }
    lastTime = time;
    frame = requestAnimationFrame(move);
  }

  function schedule() {
    if (motion.matches || !visible || !loopWidth || document.hidden) {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
    } else if (frame === undefined) {
      lastTime = undefined;
      frame = requestAnimationFrame(move);
    }
  }

  function measure() {
    if (copies.length) {
      const first = cards[0].getBoundingClientRect();
      cardWidth = first.width;
      step = cards[1].getBoundingClientRect().left - first.left;
      loopWidth = copies[0].getBoundingClientRect().left - first.left;
    }
    schedule();
  }

  function applyMotionPreference() {
    root.toggleAttribute('data-reviews-static', motion.matches);
    if (motion.matches) {
      viewport.removeAttribute('tabindex');
      for (const copy of copies) copy.remove();
      copies = [];
      track.style.transform = '';
      viewport.scrollLeft = nativeOffset = offset = 0;
      keyboardMove = undefined;
    } else {
      viewport.tabIndex = 0;
      if (!copies.length) {
        copies = cards.map(card => {
          const copy = card.cloneNode(true);
          copy.inert = true;
          copy.setAttribute('aria-hidden', 'true');
          copy.setAttribute('data-drone-review-clone', '');
          return copy;
        });
        track.append(...copies);
      }
    }
    measure();
  }

  viewport.addEventListener('keydown', event => {
    if (motion.matches || !step || event.target !== viewport || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    readNativeScroll();
    const from = offset % loopWidth;
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const destination = Math.round(from / step) + direction;
    keyboardMove = { from, to: destination * step, start: performance.now() };
    schedule();
    const next = (destination + cards.length) % cards.length;
    status.textContent = status.dataset.droneReviewStatus
      .replace('{current}', next + 1).replace('{total}', cards.length);
  });

  for (const type of ['pointerenter', 'pointermove', 'pointerleave']) {
    viewport.addEventListener(type, event => {
      if (event.pointerType !== 'mouse') return;
      mouse = type === 'pointerleave' ? undefined : { x: event.clientX, y: event.clientY };
      schedule();
    }, { passive: true });
  }

  viewport.addEventListener('scroll', () => {
    if (viewport.scrollLeft !== nativeOffset) schedule();
  }, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', applyMotionPreference);
  window.addEventListener('resize', measure, { passive: true });

  root.setAttribute('data-drone-reviews-ready', '');
  applyMotionPreference();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .25;
    schedule();
  }, { threshold: .25 });
  observer.observe(viewport);
}

for (const reviews of document.querySelectorAll('[data-drone-reviews-auto]')) attachReviewCarousel(reviews);
