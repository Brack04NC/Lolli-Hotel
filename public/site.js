const disclosures = [...document.querySelectorAll('[data-disclosure]')];

document.addEventListener('click', (event) => {
  for (const disclosure of disclosures) {
    if (!disclosure.open) continue;
    if (!disclosure.contains(event.target) || event.target.closest('a')) {
      disclosure.open = false;
    }
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const disclosure = disclosures.find((item) => item.open && item.contains(document.activeElement));
  if (disclosure) {
    disclosure.open = false;
    disclosure.querySelector('summary').focus();
  }
});

const gallery = document.querySelector('#room-gallery');

if (typeof gallery?.showModal === 'function') {
  const image = gallery.querySelector('[data-gallery-image]');
  const title = gallery.querySelector('#gallery-title');
  const position = gallery.querySelector('[data-gallery-position]');
  const previous = gallery.querySelector('[data-gallery-previous]');
  const next = gallery.querySelector('[data-gallery-next]');
  const rooms = [...document.querySelectorAll('.room')].map((room) => ({
    image: room.querySelector('img'),
    title: room.querySelector('h3')?.textContent.trim(),
    button: room.querySelector('[data-gallery-open]'),
  })).filter((room) => room.image && room.title && room.button);

  if (image && title && position && previous && next && rooms.length) {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let activeIndex = 0;
    let opener;
    let imageAnimation;

    function showRoom(index) {
      activeIndex = index;
      const room = rooms[index];
      imageAnimation?.cancel();
      title.textContent = room.title;
      image.alt = room.image.alt || room.title;
      image.src = room.image.currentSrc || room.image.src;
      position.textContent = `${index + 1} / ${rooms.length}`;

      if (!motionPreference.matches && typeof image.animate === 'function') {
        imageAnimation = image.animate(
          [{ opacity: 0.75, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
          { duration: 200, easing: 'ease-out' },
        );
      }
    }

    function stepRoom(direction) {
      showRoom((activeIndex + direction + rooms.length) % rooms.length);
    }

    rooms.forEach(({ button }, index) => {
      button.addEventListener('click', () => {
        if (gallery.open) return;
        opener = button;
        showRoom(index);
        gallery.showModal();
      });
      button.hidden = false;
    });

    previous.hidden = rooms.length < 2;
    next.hidden = rooms.length < 2;
    previous.addEventListener('click', () => stepRoom(-1));
    next.addEventListener('click', () => stepRoom(1));

    gallery.addEventListener('keydown', (event) => {
      if (!gallery.open || rooms.length < 2 || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        stepRoom(event.key === 'ArrowLeft' ? -1 : 1);
      }
    });

    gallery.addEventListener('close', () => {
      if (gallery.open) return;
      imageAnimation?.cancel();
      opener?.focus();
      opener = undefined;
    });

    motionPreference.addEventListener('change', (event) => {
      if (event.matches) imageAnimation?.cancel();
    });
  }
}

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });

  document.querySelectorAll('[data-reveal]').forEach((section) => revealObserver.observe(section));
}
