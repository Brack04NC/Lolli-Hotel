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
  const status = gallery.querySelector('[data-gallery-status]');
  const previous = gallery.querySelector('[data-gallery-previous]');
  const next = gallery.querySelector('[data-gallery-next]');
  const groups = new Map([...document.querySelectorAll('template[data-room-gallery]')].map(template => [
    template.dataset.roomGallery,
    {
      title: template.dataset.title,
      photos: [...template.content.querySelectorAll('a')].map(link => ({
        src: link.getAttribute('href'),
        alt: link.textContent,
      })),
    },
  ]));
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let group;
  let activeIndex = 0;
  let opener;
  let imageAnimation;

  function showPhoto(index) {
    activeIndex = (index + group.photos.length) % group.photos.length;
    const photo = group.photos[activeIndex];
    const count = `${activeIndex + 1} / ${group.photos.length}`;
    imageAnimation?.cancel();
    image.alt = photo.alt;
    image.src = photo.src;
    position.textContent = count;
    status.textContent = `${count} · ${photo.alt}`;

    if (!motionPreference.matches && typeof image.animate === 'function') {
      imageAnimation = image.animate(
        [{ opacity: 0.75, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }],
        { duration: 200, easing: 'ease-out' },
      );
    }
  }

  document.querySelectorAll('[data-gallery-open]').forEach(trigger => {
    trigger.addEventListener('click', event => {
      if (gallery.open || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const selected = groups.get(trigger.dataset.galleryOpen);
      if (!selected?.photos.length) return;
      event.preventDefault();

      group = selected;
      opener = trigger;
      title.textContent = group.title;
      showPhoto(Number(trigger.dataset.galleryStart));
      gallery.showModal();
    });
  });

  previous.addEventListener('click', () => showPhoto(activeIndex - 1));
  next.addEventListener('click', () => showPhoto(activeIndex + 1));

  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });

  gallery.addEventListener('close', () => {
    if (gallery.open) return;
    imageAnimation?.cancel();
    if (document.activeElement === document.body || gallery.contains(document.activeElement)) {
      opener?.focus();
    }
    opener = undefined;
  });

  motionPreference.addEventListener('change', event => {
    if (event.matches) imageAnimation?.cancel();
  });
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
