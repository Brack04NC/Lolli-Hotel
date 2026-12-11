function attachPremiumFilm(media) {
  const film = media.querySelector('video');
  const poster = media.querySelector('img');
  const toggle = media.querySelector('[data-film-toggle]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 600px)');
  const connection = navigator.connection;
  const pauseKey = 'lolli-drone-paused';
  const startThreshold = 0.25;
  const stopThreshold = 0.12;
  let manuallyPaused = false;
  let triedAutoplay = false;
  let visible = false;
  let attempt = 0;

  try {
    manuallyPaused = sessionStorage.getItem(pauseKey) === 'true';
  } catch {
    // Playback also works when session storage is disabled.
  }

  function syncToggle() {
    const playing = !film.paused && !film.ended;
    const label = playing ? toggle.dataset.pause : film.ended ? toggle.dataset.replay : toggle.dataset.play;
    toggle.toggleAttribute('data-playing', playing);
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
  }

  function pause() {
    attempt += 1;
    film.pause();
    syncToggle();
  }

  function restorePoster() {
    pause();
    media.removeAttribute('data-frame-visible');
    if (film.hasAttribute('src')) {
      film.removeAttribute('src');
      film.load();
    }
  }

  function play() {
    triedAutoplay = true;
    const currentAttempt = ++attempt;
    if (!film.hasAttribute('src')) {
      film.src = compact.matches ? film.dataset.filmCompact : film.dataset.filmSource;
    }
    if (film.ended) film.currentTime = 0;
    film.play()?.catch(() => {
      if (currentAttempt === attempt) restorePoster();
    });
    syncToggle();
  }

  function maybeAutoplay() {
    if (visible && !document.hidden && poster.complete && !triedAutoplay && !manuallyPaused &&
        !motion.matches && !connection?.saveData) play();
  }

  film.muted = true;
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    manuallyPaused = !film.paused && !film.ended;
    try {
      sessionStorage.setItem(pauseKey, String(manuallyPaused));
    } catch {
      // The pause still persists on this page.
    }
    if (manuallyPaused) pause();
    else play();
  });

  for (const event of ['play', 'pause', 'ended', 'emptied']) film.addEventListener(event, syncToggle);
  film.addEventListener('playing', () => {
    if (media.hasAttribute('data-frame-visible')) return;
    const currentAttempt = attempt;
    const showFrame = () => {
      if (currentAttempt === attempt && !film.paused && film.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        media.setAttribute('data-frame-visible', '');
      }
    };
    if (typeof film.requestVideoFrameCallback === 'function') film.requestVideoFrameCallback(showFrame);
    else showFrame();
  });
  film.addEventListener('error', () => {
    if (film.error) restorePoster();
  });

  function updateVisibility(ratio) {
    visible = ratio >= startThreshold;
    if (ratio < stopThreshold && !film.paused) pause();
    else maybeAutoplay();
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => updateVisibility(entry.intersectionRatio), {
      threshold: [stopThreshold, startThreshold],
    });
    observer.observe(media);
  } else {
    const measure = () => {
      const { top, bottom, height } = media.getBoundingClientRect();
      const visibleHeight = Math.max(0, Math.min(bottom, innerHeight) - Math.max(top, 0));
      updateVisibility(visibleHeight / height);
    };
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    measure();
  }

  for (const event of ['load', 'error']) poster.addEventListener(event, maybeAutoplay);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else maybeAutoplay();
  });
  motion.addEventListener?.('change', () => {
    if (motion.matches) restorePoster();
    else maybeAutoplay();
  });
  connection?.addEventListener?.('change', () => {
    if (connection.saveData) restorePoster();
    else maybeAutoplay();
  });
}

const premiumFilm = document.querySelector('[data-premium-film]');
if (premiumFilm) attachPremiumFilm(premiumFilm);
