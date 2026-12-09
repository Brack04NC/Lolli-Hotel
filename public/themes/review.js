for (const track of document.querySelectorAll('[data-proposal-track]')) {
  const current = track.querySelector('[aria-current="page"]');
  if (!current) continue;

  const trackBounds = track.getBoundingClientRect();
  const currentBounds = current.getBoundingClientRect();
  if (currentBounds.left < trackBounds.left || currentBounds.right > trackBounds.right) {
    track.scrollLeft += currentBounds.left + currentBounds.width / 2 - trackBounds.left - trackBounds.width / 2;
  }
}

const controls = document.querySelector('[data-carousel-controls]');
const carousel = document.querySelector('[data-carousel-track]');

if (controls && carousel) {
  const [previous, next] = controls.querySelectorAll('[data-carousel-step]');
  const [first, second] = carousel.children;

  function updateControls() {
    previous.setAttribute('aria-disabled', String(carousel.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 1));
  }

  function move(direction) {
    const control = direction < 0 ? previous : next;
    if (control.getAttribute('aria-disabled') === 'true') return;

    const distance = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    carousel.scrollBy({ left: direction * distance });
  }

  if (first && second) {
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    carousel.addEventListener('scroll', updateControls, { passive: true });
    carousel.addEventListener('keydown', event => {
      if (event.target !== carousel) return;

      switch (event.key) {
        case 'ArrowLeft':
          move(-1);
          break;
        case 'ArrowRight':
          move(1);
          break;
        case 'Home':
          carousel.scrollTo({ left: 0 });
          break;
        case 'End':
          carousel.scrollTo({ left: carousel.scrollWidth });
          break;
        default:
          return;
      }
      event.preventDefault();
    });
    new ResizeObserver(updateControls).observe(carousel);
    updateControls();
    controls.hidden = false;
  }
}
