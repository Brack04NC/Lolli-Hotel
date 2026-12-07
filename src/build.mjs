import { cp, mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { locales } from './content.mjs';

export const output = fileURLToPath(new URL('../dist/', import.meta.url));
const site = 'https://www.lollihotel.it';
const address = 'Largo Nuvoloni 1';
const email = 'info@lollihotel.it';
const phone = '+39 0184 531496';
const tel = '+390184531496';
const directions = 'https://www.google.com/maps/search/?api=1&query=Lolli+Palace+Hotel%2C+Largo+Nuvoloni+1%2C+Sanremo';
const pathFor = (language) => language === 'it' ? '/' : `/${language}/`;
const languages = Object.keys(locales);
const roomPhotos = ['room-front', 'room-partial', 'room-side', 'room-economy', 'room-family'];

const labels = {
  it: {
    info: 'Chiedi informazioni', location: 'Nel centro di Sanremo', sea: 'A 50 metri dal mare',
    promenade: 'Passeggiata Imperatrice', dining: 'Contatta il ristorante',
    city: '18038 Sanremo (IM), Italia',
    roomAction: 'Informazioni sulla camera',
    reservation: 'Prenota il tuo soggiorno',
    gallery: { open: 'Ingrandisci la foto', close: 'Chiudi la galleria', previous: 'Foto precedente', next: 'Foto successiva' },
    photos: {
      hero: 'Il solarium di Lolli Palace Hotel affacciato sul mare e sulla costa di Sanremo',
      hotel: 'La facciata Liberty di Lolli Palace Hotel',
      dining: 'Tavoli del ristorante Liberty accanto alle vetrate al tramonto',
      location: 'La Passeggiata Imperatrice con le palme accanto a Lolli Palace Hotel',
    },
  },
  en: {
    info: 'Ask a question', location: 'In central Sanremo', sea: '50 metres from the sea',
    promenade: 'Imperatrice promenade', dining: 'Contact the restaurant',
    city: '18038 Sanremo (IM), Italy',
    roomAction: 'Ask about this room',
    reservation: 'Book your stay',
    gallery: { open: 'Enlarge photo', close: 'Close gallery', previous: 'Previous photo', next: 'Next photo' },
    photos: {
      hero: 'The Lolli Palace Hotel sun terrace overlooking the sea and the Sanremo coast',
      hotel: 'The Art Nouveau façade of Lolli Palace Hotel',
      dining: 'Tables at the Liberty Restaurant beside the windows at sunset',
      location: 'The palm-lined Imperatrice promenade next to Lolli Palace Hotel',
    },
  },
  fr: {
    info: 'Demander un renseignement', location: 'Au centre de Sanremo', sea: 'À 50 mètres de la mer',
    promenade: 'Promenade Imperatrice', dining: 'Contacter le restaurant',
    city: '18038 Sanremo (IM), Italie',
    roomAction: 'Se renseigner sur cette chambre',
    reservation: 'Réserver votre séjour',
    gallery: { open: 'Agrandir la photo', close: 'Fermer la galerie', previous: 'Photo précédente', next: 'Photo suivante' },
    photos: {
      hero: 'La terrasse du Lolli Palace Hotel donnant sur la mer et le littoral de Sanremo',
      hotel: 'La façade Art nouveau du Lolli Palace Hotel',
      dining: 'Les tables du restaurant Liberty près des baies vitrées au coucher du soleil',
      location: 'La promenade de l’Impératrice bordée de palmiers près du Lolli Palace Hotel',
    },
  },
  ru: {
    info: 'Задать вопрос', location: 'В центре Сан-Ремо', sea: 'В 50 метрах от моря',
    promenade: 'Променад Императриче', dining: 'Связаться с рестораном',
    city: '18038 Сан-Ремо (IM), Италия',
    roomAction: 'Узнать об этом номере',
    reservation: 'Забронировать номер',
    gallery: { open: 'Увеличить фото', close: 'Закрыть галерею', previous: 'Предыдущее фото', next: 'Следующее фото' },
    photos: {
      hero: 'Солнечная терраса Lolli Palace Hotel с видом на море и побережье Сан-Ремо',
      hotel: 'Фасад Lolli Palace Hotel в стиле модерн',
      dining: 'Столики ресторана Liberty у панорамных окон на закате',
      location: 'Пальмы на променаде Императриче рядом с Lolli Palace Hotel',
    },
  },
};

const glyphs = {
  arrow: '<path d="M3 8h10M9 4l4 4-4 4"/>',
  left: '<path d="M13 8H3m4 4L3 8l4-4"/>',
  external: '<path d="M4 12 12 4M5 4h7v7"/>',
  down: '<path d="M8 3v10m-4-4 4 4 4-4"/>',
  chevron: '<path d="m4 6 4 4 4-4"/>',
  pin: '<path d="M13 6c0 3.5-5 8-5 8s-5-4.5-5-8a5 5 0 1 1 10 0Z"/><circle cx="8" cy="6" r="1.5"/>',
  sea: '<path d="M1 5c1.4 0 2.1-1 3.5-1S6.6 5 8 5s2.1-1 3.5-1 2.1 1 3.5 1M1 9c1.4 0 2.1-1 3.5-1S6.6 9 8 9s2.1-1 3.5-1 2.1 1 3.5 1M1 13c1.4 0 2.1-1 3.5-1s2.1 1 3.5 1 2.1-1 3.5-1 2.1 1 3.5 1"/>',
  phone: '<path d="M4.6 2.2 7 5.3 5.5 7a10 10 0 0 0 3.5 3.5l1.7-1.6 3.2 2.5c.3.2.3.6.1.9l-1.4 1.4c-.5.5-1.2.7-1.8.5a14.8 14.8 0 0 1-9-9c-.2-.6 0-1.3.5-1.8l1.4-1.4c.3-.2.7-.2.9.2Z"/>',
  menu: '<path d="M2 5h12M2 11h12"/>',
  close: '<path d="m3 3 10 10M13 3 3 13"/>',
  expand: '<path d="M5.5 2.5h-3v3m8-3h3v3m0 5v3h-3m-5 0h-3v-3"/>',
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[name]}</svg>`;
}

function escape(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function link(href, label, style = 'text-link', glyph = 'arrow') {
  return `<a class="${style}" href="${escape(href)}">${escape(label)}${icon(glyph)}</a>`;
}

function mail(subject) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

function photo(name, alt, extra = '', galleryLabel) {
  const image = `<img src="/images/${name}.webp" width="756" height="504" alt="${escape(alt)}" loading="lazy" decoding="async">`;
  return `<div class="photo ${extra}"${galleryLabel ? '' : ' data-reveal'}>
    ${name === 'room-front' ? `<picture>
      <source media="(min-width: 961px)" srcset="/images/room-front-large.webp">
      ${image}
    </picture>` : image}
    ${galleryLabel ? `<button type="button" class="photo-trigger" data-gallery-open hidden aria-label="${escape(galleryLabel + ' · ' + alt)}">${icon('expand')}</button>` : ''}
  </div>`;
}

function wordmark(home) {
  return `<a class="brand" href="${home}">
    <span class="brand-mark" aria-hidden="true">LP</span>
    <span class="brand-wordmark">Lolli Palace<span>Hotel · Sanremo</span></span>
  </a>`;
}

function render(language, t) {
  const l = labels[language];
  const home = pathFor(language);
  const canonical = site + home;
  const booking = `https://booking.ericsoft.com/BookingEngine/Book?idh=BA91AD31DDA75363&lang=${language}`;
  const sections = Object.entries(t.nav).map(([id, name]) => `<a href="#${id}">${escape(name)}</a>`).join('');
  const languageMenu = `<details class="language" data-disclosure>
    <summary aria-label="${language.toUpperCase()} · ${escape(t.ui.language)}: ${t.languageName}">${language.toUpperCase()}${icon('chevron')}</summary>
    <ul>${languages.map(code => `<li><a href="${pathFor(code)}" hreflang="${code}" lang="${code}"${code === language ? ' aria-current="page"' : ''}>${locales[code].languageName}</a></li>`).join('')}</ul>
  </details>`;
  const structured = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': site + '/#hotel',
    name: 'Lolli Palace Hotel',
    url: canonical,
    image: site + '/images/hotel.webp',
    description: t.meta.description,
    address: {
      '@type': 'PostalAddress', streetAddress: address, addressLocality: 'Sanremo',
      postalCode: '18038', addressRegion: 'Liguria', addressCountry: 'IT',
    },
    telephone: tel,
    email,
    availableLanguage: languages,
  });

  return `<!doctype html>
<html lang="${language}" data-type="place" data-motion>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(t.meta.title)}</title>
  <meta name="description" content="${escape(t.meta.description)}">
  <meta name="theme-color" content="#f8f6ef">
  <meta name="page-type" content="place">
  <meta name="page-kind" content="place">
  <meta name="site-kind" content="other">
  <link rel="canonical" href="${canonical}">
  ${languages.map(code => `<link rel="alternate" hreflang="${code}" href="${site + pathFor(code)}">`).join('\n  ')}
  <link rel="alternate" hreflang="x-default" href="${site}/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(t.meta.title)}">
  <meta property="og:description" content="${escape(t.meta.description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:site_name" content="Lolli Palace Hotel">
  <meta property="og:image" content="${site}/images/hero-1280.webp">
  <meta property="og:image:alt" content="${escape(l.photos.hero)}">
  <link rel="icon" href="/mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${structured}</script>
  <script src="/site.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">${escape(t.ui.skip)}</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${wordmark(home)}
      <nav class="desktop-nav" aria-label="${escape(t.ui.menu)}">${sections}</nav>
      <div class="header-actions">
        ${languageMenu}
        ${link(booking, t.book, 'button header-book', 'external')}
        <details class="mobile-menu" data-disclosure>
          <summary aria-label="${escape(t.ui.menu)}">${icon('menu')}${icon('close')}</summary>
          <nav aria-label="${escape(t.ui.menu)}">${sections}${link('#contact', t.footer.contact, 'text-link')}${link(booking, t.booking.action, 'button', 'external')}</nav>
        </details>
      </div>
    </div>
  </header>
  <main id="main" tabindex="-1">
    <section class="hero" aria-labelledby="hero-title" data-enter>
      <div class="wrap hero-grid">
        <div class="hero-inner">
          <p class="eyebrow hero-location">${escape(t.hero.eyebrow)}</p>
          <h1 id="hero-title"><span class="hero-line">${escape(t.hero.title1)}</span> <em class="hero-line">${escape(t.hero.title2)}</em></h1>
          <p class="hero-intro">${escape(t.hero.description)}</p>
          <div class="hero-actions">
            ${link(booking, t.booking.action, 'button button-accent', 'external')}
            ${link('#hotel', t.hero.discover, 'text-link', 'down')}
          </div>
        </div>
        <div class="hero-media">
          <img class="hero-image" src="/images/hero-1280.webp" srcset="/images/hero-768.webp 768w, /images/hero-1280.webp 1280w, /images/hero-1536.webp 1536w" sizes="(min-width: 1000px) 54vw, (min-width: 701px) 48vw, 92vw" width="1536" height="1024" fetchpriority="high" alt="${escape(l.photos.hero)}">
        </div>
      </div>
    </section>
    <div class="visit">
      <div class="wrap visit-grid">
        <a class="visit-item" href="#location">${icon('pin')}<span><strong>${escape(l.location)}</strong><small>${address}</small></span></a>
        <a class="visit-item" href="#location">${icon('sea')}<span><strong>${escape(l.sea)}</strong><small>${escape(l.promenade)}</small></span></a>
        <a class="visit-item" href="#contact">${icon('phone')}<span><strong>${escape(l.info)}</strong><small>${phone}</small></span></a>
      </div>
    </div>
    <section id="hotel" class="section" aria-labelledby="hotel-title">
      <div class="wrap split hotel-split">
        <div class="section-copy" data-reveal>
          <p class="eyebrow">${escape(t.hotel.eyebrow)}</p>
          <h2 id="hotel-title">${escape(t.hotel.title)}</h2>
          <p>${escape(t.hotel.description)}</p>
          <p>${escape(t.hotel.detail)}</p>
          ${link('#rooms', t.rooms.link)}
        </div>
        ${photo('hotel', l.photos.hotel, 'heritage-photo')}
      </div>
    </section>
    <section id="rooms" class="section rooms-section" aria-labelledby="rooms-title">
      <div class="wrap">
        <div class="section-head" data-reveal>
          <div>
            <p class="eyebrow">${escape(t.rooms.eyebrow)}</p>
            <h2 id="rooms-title">${escape(t.rooms.title)}</h2>
          </div>
          <p>${escape(t.rooms.description)}</p>
        </div>
        <ul class="room-grid">
          ${t.rooms.items.map((room, index) => `<li class="room" data-reveal>
            ${photo(roomPhotos[index], room.name, 'room-photo', l.gallery.open)}
            <div class="room-copy">
              <h3>${escape(room.name)}</h3>
              <p>${escape(room.description)}</p>
              <a class="room-contact text-link" href="${mail(room.name + ' · Lolli Palace Hotel')}" aria-label="${escape(l.roomAction + ' — ' + room.name)}">${escape(l.roomAction)}${icon('external')}</a>
            </div>
          </li>`).join('')}
        </ul>
      </div>
    </section>
    <section id="dining" class="section dining-section" aria-labelledby="dining-title">
      <div class="wrap split">
        ${photo('dining', l.photos.dining)}
        <div class="section-copy" data-reveal>
          <p class="eyebrow">${escape(t.dining.eyebrow)}</p>
          <h2 id="dining-title">${escape(t.dining.title)}</h2>
          <p>${escape(t.dining.description)}</p>
          ${link(mail(t.dining.eyebrow), l.dining, 'text-link', 'external')}
        </div>
      </div>
    </section>
    <section id="location" class="section location-section" aria-labelledby="location-title">
      <div class="wrap split">
        <div class="section-copy" data-reveal>
          <p class="eyebrow">${escape(t.location.eyebrow)}</p>
          <h2 id="location-title">${escape(t.location.title)}</h2>
          <p>${escape(t.location.description)}</p>
          <address>${address}<br>${escape(l.city)}</address>
          ${link(directions, t.location.link, 'text-link', 'external')}
        </div>
        ${photo('location', l.photos.location)}
      </div>
    </section>
  </main>
  <footer id="contact" class="site-footer">
    <div class="wrap">
      <div class="footer-top">
        <div>
          ${wordmark(home)}
          <p>${escape(t.footer.tagline)}</p>
        </div>
        <div>
          <h2>${escape(t.footer.contact)}</h2>
          <address>${address}<br>${escape(l.city)}</address>
          <a href="tel:${tel}">${phone}</a>
          <a href="mailto:${email}">${email}</a>
        </div>
        <div class="footer-reservation">
          <h2>${escape(l.reservation)}</h2>
          ${link(booking, t.booking.action, 'button button-gold', 'external')}
        </div>
      </div>
      <div class="footer-bottom">
        <p>© Lolli Palace Hotel</p>
        <details class="privacy">
          <summary>${escape(t.footer.privacy)}</summary>
          <p>${escape(t.ui.privacyText)}</p>
        </details>
      </div>
    </div>
  </footer>
  <dialog class="gallery-dialog" id="room-gallery" aria-labelledby="gallery-title">
    <div class="gallery-toolbar">
      <h2 id="gallery-title" aria-live="polite">${escape(t.rooms.eyebrow)}</h2>
      <form method="dialog">
        <button type="submit" class="gallery-control" aria-label="${escape(l.gallery.close)}" autofocus>${icon('close')}</button>
      </form>
    </div>
    <img class="gallery-image" data-gallery-image src="/images/room-front.webp" width="756" height="504" alt="" loading="lazy">
    <div class="gallery-controls">
      <button type="button" class="gallery-control" data-gallery-previous aria-label="${escape(l.gallery.previous)}">${icon('left')}</button>
      <span class="gallery-position" data-gallery-position aria-hidden="true"></span>
      <button type="button" class="gallery-control" data-gallery-next aria-label="${escape(l.gallery.next)}">${icon('arrow')}</button>
    </div>
  </dialog>
</body>
</html>`;
}

export async function build() {
  await mkdir(output, { recursive: true });
  await cp(new URL('../public/', import.meta.url), output, { recursive: true });
  await Promise.all(Object.entries(locales).map(async ([language, t]) => {
    const directory = output + pathFor(language).slice(1);
    await mkdir(directory, { recursive: true });
    await writeFile(directory + 'index.html', render(language, t));
  }));
  const urls = languages.map(code => `<url><loc>${site + pathFor(code)}</loc></url>`).join('\n');
  await writeFile(output + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await writeFile(output + 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await build();
  console.log(`Generated ${languages.length} localized pages in dist/`);
}
