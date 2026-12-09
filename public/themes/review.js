function revealLink(track, link) {
  const trackBounds = track.getBoundingClientRect();
  const linkBounds = link.getBoundingClientRect();
  if (linkBounds.left < trackBounds.left || linkBounds.right > trackBounds.right) {
    track.scrollLeft += linkBounds.left + (linkBounds.width - trackBounds.width) / 2 - trackBounds.left;
  }
}

for (const track of document.querySelectorAll('[data-proposal-track]')) {
  const links = [...track.querySelectorAll('a')];
  const current = links.find(link => link.hasAttribute('aria-current'));
  if (!current) continue;

  const keepLinkVisible = () => revealLink(track, links.includes(document.activeElement) ? document.activeElement : current);
  keepLinkVisible();
  new ResizeObserver(keepLinkVisible).observe(track);
  track.addEventListener('focusin', () => requestAnimationFrame(keepLinkVisible));

  track.addEventListener('keydown', event => {
    const index = links.indexOf(event.target);
    if (index < 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    let target;
    switch (event.key) {
      case 'ArrowLeft':
        target = links[Math.max(0, index - 1)];
        break;
      case 'ArrowRight':
        target = links[Math.min(index + 1, links.length - 1)];
        break;
      case 'Home':
        target = links[0];
        break;
      case 'End':
        target = links.at(-1);
        break;
      default:
        return;
    }

    event.preventDefault();
    target.focus({ preventScroll: true });
    revealLink(track, target);
  });
}

const controls = document.querySelector('[data-carousel-controls]');
const carousel = document.querySelector('[data-carousel-track]');

if (controls && carousel) {
  const [previous, next] = controls.querySelectorAll('[data-carousel-step]');
  const position = controls.querySelector('[data-carousel-position]');
  const slides = [...carousel.children];
  const [first, second] = slides;
  let positionUpdate;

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

  function updatePosition() {
    const viewport = carousel.getBoundingClientRect();
    const visible = slides.flatMap((slide, index) => {
      const { left, right, width } = slide.getBoundingClientRect();
      const overlap = Math.min(right, viewport.right) - Math.max(left, viewport.left);
      return overlap >= width / 2 ? [index + 1] : [];
    });
    if (!visible.length) return;

    const firstVisible = visible[0];
    const lastVisible = visible.at(-1);
    const range = firstVisible === lastVisible ? String(firstVisible) : `${firstVisible}–${lastVisible}`;
    const label = `${range} di ${slides.length}`;
    if (position.textContent !== label) position.textContent = label;
  }

  if (first && second) {
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    carousel.addEventListener('scroll', () => {
      updateControls();
      clearTimeout(positionUpdate);
      positionUpdate = setTimeout(updatePosition, 140);
    }, { passive: true });
    carousel.addEventListener('keydown', event => {
      if (event.target !== carousel || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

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
    new ResizeObserver(() => {
      updateControls();
      updatePosition();
    }).observe(carousel);
    updateControls();
    updatePosition();
    controls.hidden = false;
  }
}
