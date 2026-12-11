function attachReviewCarousel(root) {
  const track = root.querySelector('[data-drone-review-track]');
  const cards = [...track.children];
  if (cards.length < 2 || !('IntersectionObserver' in window)) return;

  const status = root.querySelector('[data-drone-review-status]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const speed = 24; // CSS pixels per second.
  let copies = [];
  let visible = false;
  let hovered = false;
  let activePointer;
  let touchCooldown;
  let frame;
  let loopWidth = 0;
  let offset = 0;
  let lastTime;

  function stop() {
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
  }

  function move(time) {
    const elapsed = lastTime === undefined ? 0 : Math.min(time - lastTime, 50);
    lastTime = time;
    offset = (offset + elapsed * speed / 1000) % loopWidth;
    track.scrollLeft = offset;
    frame = requestAnimationFrame(move);
  }

  function schedule() {
    stop();
    if (motion.matches || !visible || !loopWidth || hovered || document.hidden ||
        activePointer !== undefined || touchCooldown !== undefined || root.contains(document.activeElement)) return;

    offset = Math.max(0, track.scrollLeft);
    lastTime = undefined;
    frame = requestAnimationFrame(move);
  }

  function measure() {
    loopWidth = copies.length ? copies[0].getBoundingClientRect().left - cards[0].getBoundingClientRect().left : 0;
    schedule();
  }

  function applyMotionPreference() {
    root.toggleAttribute('data-reviews-static', motion.matches);
    if (motion.matches) {
      track.removeAttribute('tabindex');
      for (const copy of copies) copy.remove();
      copies = [];
    } else {
      track.tabIndex = 0;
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

  track.addEventListener('keydown', event => {
    if (motion.matches || event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    const current = Math.round(track.scrollLeft / step) % cards.length;
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const next = (current + direction + cards.length) % cards.length;
    const wraps = current + direction !== next;
    track.scrollTo({ left: next * step, behavior: wraps || track.scrollLeft >= loopWidth ? 'instant' : 'smooth' });
    status.textContent = status.dataset.droneReviewStatus
      .replace('{current}', next + 1).replace('{total}', cards.length);
  });

  track.addEventListener('pointerdown', event => {
    activePointer = event.pointerId;
    schedule();
  }, { passive: true });
  for (const type of ['pointerup', 'pointercancel']) {
    window.addEventListener(type, event => {
      if (event.pointerId !== activePointer) return;
      activePointer = undefined;
      if (event.pointerType === 'mouse') {
        schedule();
        return;
      }
      // Let the browser finish the touch swipe before automatic motion resumes.
      clearTimeout(touchCooldown);
      touchCooldown = setTimeout(() => {
        touchCooldown = undefined;
        schedule();
      }, 1500);
    }, { passive: true });
  }
  for (const type of ['pointerenter', 'pointerleave']) {
    root.addEventListener(type, event => {
      if (event.pointerType !== 'mouse') return;
      hovered = type === 'pointerenter';
      schedule();
    });
  }

  root.addEventListener('focusin', schedule);
  root.addEventListener('focusout', event => {
    if (!root.contains(event.relatedTarget)) queueMicrotask(schedule);
  });
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', applyMotionPreference);
  window.addEventListener('resize', measure, { passive: true });

  root.setAttribute('data-drone-reviews-ready', '');
  applyMotionPreference();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .25;
    schedule();
  }, { threshold: .25 });
  observer.observe(track);
}

for (const reviews of document.querySelectorAll('[data-drone-reviews-auto]')) attachReviewCarousel(reviews);
