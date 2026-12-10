function attachHeroFilm(media) {
  const film = media.querySelector('video[data-film-source]');
  const control = media.querySelector('[data-film-toggle]');
  const label = control?.querySelector('[data-film-label]');
  if (!film?.dataset.filmSource || !label) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const visibilityThreshold = 0.2;
  let visibleForAutoplay = false;
  let autoplayUsed = false;
  let automatic = false;
  let attempt = 0;

  function inViewport() {
    const bounds = media.getBoundingClientRect();
    return bounds.bottom > 0 && bounds.top < window.innerHeight &&
      bounds.right > 0 && bounds.left < window.innerWidth;
  }

  function syncControl() {
    const playing = !film.paused && !film.ended;
    control.toggleAttribute('data-playing', playing);
    label.textContent = playing ? control.dataset.pause
      : film.ended ? control.dataset.replay : control.dataset.play;
  }

  function pause() {
    attempt += 1;
    automatic = false;
    film.pause();
    syncControl();
  }

  function play(fromAutoplay) {
    if (document.hidden || !inViewport()) return;
    autoplayUsed = true;
    automatic = fromAutoplay;
    const currentAttempt = ++attempt;

    if (!film.hasAttribute('src')) film.src = film.dataset.filmSource;
    if (film.ended) film.currentTime = 0;
    film.play()?.catch(() => {
      if (currentAttempt === attempt) pause();
    });
    syncControl();
  }

  function maybeAutoplay() {
    if (!autoplayUsed && visibleForAutoplay && !motion.matches && !connection?.saveData) {
      play(true);
    }
  }

  film.muted = true;
  film.loop = false;
  syncControl();
  control.hidden = false;

  control.addEventListener('click', () => {
    if (film.paused || film.ended) play(false);
    else pause();
  });

  for (const event of ['play', 'pause', 'ended']) film.addEventListener(event, syncControl);
  film.addEventListener('playing', () => {
    syncControl();
    if (media.classList.contains('is-film-visible')) return;
    const currentAttempt = attempt;
    const showFrame = () => {
      if (currentAttempt === attempt && !film.paused && !film.ended &&
          film.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        media.classList.add('is-film-visible');
      }
    };
    if (typeof film.requestVideoFrameCallback === 'function') {
      film.requestVideoFrameCallback(showFrame);
    } else {
      showFrame();
    }
  });
  film.addEventListener('error', () => {
    if (!film.error) return;
    pause();
    media.classList.remove('is-film-visible');
    film.removeAttribute('src');
    film.load();
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      visibleForAutoplay = entry.intersectionRatio >= visibilityThreshold;
      if (entry.intersectionRatio === 0) pause();
      else maybeAutoplay();
    }, { threshold: [0, visibilityThreshold] });
    observer.observe(media);
  } else {
    document.addEventListener('scroll', () => {
      if (!film.paused && !inViewport()) pause();
    }, { passive: true });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
    else maybeAutoplay();
  });
  motion.addEventListener?.('change', () => {
    if (motion.matches) pause();
    else maybeAutoplay();
  });
  connection?.addEventListener?.('change', () => {
    if (connection.saveData && automatic) pause();
    else maybeAutoplay();
  });
}

const heroFilm = document.querySelector('[data-hero-film]');
if (heroFilm) attachHeroFilm(heroFilm);

function arrangeDroneHome(home) {
  const mobile = matchMedia('(max-width: 700px), (orientation: landscape) and (max-height: 520px) and (max-width: 1024px)');
  const visit = home.querySelector('main > .visit');
  const sea = visit.querySelector('.drone-visit-sea');
  const directions = visit.querySelector('.drone-visit-directions');
  const booking = home.querySelector('main > #availability');
  const location = home.querySelector('main > #location');

  const arrange = () => {
    const focused = document.activeElement;
    if (mobile.matches) {
      directions.before(sea);
      visit.after(booking);
    } else {
      sea.before(directions);
      location.after(booking);
    }
    if (focused && focused !== document.body && document.activeElement !== focused) {
      focused.focus({ preventScroll: true });
    }
  };

  if (mobile.matches) arrange();
  mobile.addEventListener('change', arrange);
}

const droneHome = document.querySelector('.drone-home');
if (droneHome) arrangeDroneHome(droneHome);
