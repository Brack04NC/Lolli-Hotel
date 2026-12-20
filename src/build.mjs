import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { apacheRedirects } from './apache-redirects.mjs';
import { prepareAssets } from './assets.mjs';
import { bookingHref, renderBooking } from './booking.mjs';
import { validateSite } from './check-build.mjs';
import { locales, pageText } from './content.mjs';
import { detailLabels, detailPages, detailRelations, noIndexPages, offerPages, roomPages } from './detail-content.mjs';
import { experienceCopy } from './experiences-content.mjs';
import { diningPhotos, droneSolariumPhotos, experiencePhotos } from './experience-photos.mjs';
import { enquiryConfirmationFor, enquiryDelivery, renderEnquiry } from './enquiry.mjs';
import { guidePhotos } from './guide-photos.mjs';
import { renderDroneAmenities } from './drone-amenities.mjs';
import { renderMayfairContent } from './drone-mayfair-content.mjs';
import { renderDronePremiumContent } from './drone-premium-content.mjs';
import { premiumHero, renderPremiumHero } from './drone-premium-hero.mjs';
import { renderDroneReviews } from './drone-reviews.mjs';
import { droneSearchIndex, droneSearchLabel, renderDroneSearch, renderDroneSearchDisclosure } from './drone-search.mjs';
import { details, hotel } from './hotel.mjs';
import { hotelPhotoAlts } from './hotel-photos.mjs';
import { libertyMenuCopy } from './liberty-menu-copy.mjs';
import { libertyWines } from './liberty-wines.mjs';
import { localizedSeo } from './localized-seo.mjs';
import { cookiesFor, privacyFor, privacyTexts } from './privacy.mjs';
import { archivePath, baselineProposal, droneAutoReviews, dronePremium, droneProposal, droneV1Path, droneV2Path, droneV3Path, droneVersionPaths, proposalPath, proposals, solarium } from './proposals.mjs';
import { droneDesktopLink, renderReview, renderReviewBar, reviewNavigationLabel } from './review.mjs';
import { heroPhotos, roomPhotos, roomSocialPath } from './room-photos.mjs';
import { paths, routeFor } from './routes.mjs';
import { renderSocialLinks } from './social-links.mjs';

export const output = fileURLToPath(new URL('../dist/', import.meta.url));
export const reviewOutput = fileURLToPath(new URL('../dist-review/', import.meta.url));

const languages = Object.keys(locales);
const roomIds = ['room-front', 'room-partial', 'room-side', 'room-economy', 'room-family'];
const ogLocales = { it: 'it_IT', en: 'en_GB', fr: 'fr_FR', ru: 'ru_RU' };
const reviews = 'https://www.google.com/maps/search/?api=1&query=Lolli+Palace+Hotel%2C+Largo+Nuvoloni+1%2C+Sanremo';
const premiumLabels = {
  it: { book: 'Prenota', reception: 'Reception', v1: 'Arrivo dal mare · versione precedente' },
  en: { book: 'Book', reception: 'Reception', v1: 'From the sea · previous version' },
  fr: { book: 'Réserver', reception: 'Réception', v1: 'Arrivée par la mer · version précédente' },
  ru: { book: 'Бронь', reception: 'Стойка регистрации', v1: 'С моря · предыдущая версия' },
};
const mobileActionLabels = {
  it: { call: 'Chiama', navigation: 'Azioni rapide' },
  en: { call: 'Call', navigation: 'Quick actions' },
  fr: { call: 'Appeler', navigation: 'Actions rapides' },
  ru: { call: 'Позвонить', navigation: 'Быстрые действия' },
};
const comparisonLabels = {
  it: { all: 'Tutte le proposte', previous: 'Standard precedente', desktop: 'Archivio desktop' },
  en: { all: 'All proposals', previous: 'Previous standard', desktop: 'Desktop archive' },
  fr: { all: 'Toutes les propositions', previous: 'Version standard précédente', desktop: 'Archive ordinateur' },
  ru: { all: 'Все варианты', previous: 'Предыдущая основная версия', desktop: 'Архив для компьютеров' },
};
const quickNavigationLabels = {
  it: 'Camere e ristorante', en: 'Rooms and dining',
  fr: 'Chambres et restaurant', ru: 'Номера и ресторан',
};
const experienceDirectory = ['breakfast', 'solarium', 'family', 'offers'];
const relatedExperiences = {
  restaurant: ['breakfast', 'solarium'],
  breakfast: ['restaurant', 'solarium'],
  solarium: ['restaurant', 'breakfast'],
  family: ['breakfast', 'offers'],
  offers: ['family', 'solarium'],
};

const glyphs = {
  arrow: '<path d="M3 8h10M9 4l4 4-4 4"/>',
  left: '<path d="M13 8H3m4 4L3 8l4-4"/>',
  external: '<path d="M4 12 12 4M5 4h7v7"/>',
  down: '<path d="M8 3v10m-4-4 4 4 4-4"/>',
  up: '<path d="M8 13V3m-4 4 4-4 4 4"/>',
  chevron: '<path d="m4 6 4 4 4-4"/>',
  pin: '<path d="M13 6c0 3.5-5 8-5 8s-5-4.5-5-8a5 5 0 1 1 10 0Z"/><circle cx="8" cy="6" r="1.5"/>',
  sea: '<path d="M1 5c1.4 0 2.1-1 3.5-1S6.6 5 8 5s2.1-1 3.5-1 2.1 1 3.5 1M1 9c1.4 0 2.1-1 3.5-1S6.6 9 8 9s2.1-1 3.5-1 2.1 1 3.5 1M1 13c1.4 0 2.1-1 3.5-1s2.1 1 3.5 1 2.1-1 3.5-1 2.1 1 3.5 1"/>',
  phone: '<path d="M4.6 2.2 7 5.3 5.5 7a10 10 0 0 0 3.5 3.5l1.7-1.6 3.2 2.5c.3.2.3.6.1.9l-1.4 1.4c-.5.5-1.2.7-1.8.5a14.8 14.8 0 0 1-9-9c-.2-.6 0-1.3.5-1.8l1.4-1.4c.3-.2.7-.2.9.2Z"/>',
  menu: '<path d="M2 5h12M2 11h12"/>',
  close: '<path d="m3 3 10 10M13 3 3 13"/>',
  expand: '<path d="M5.5 2.5h-3v3m8-3h3v3m0 5v3h-3m-5 0h-3v-3"/>',
  play: '<path d="m6 3.5 7 4.5-7 4.5z"/>',
  pause: '<path d="M6 4v8m4-8v8"/>',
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

function standardMobileActions(language, booking) {
  const { call, navigation } = mobileActionLabels[language];
  return `<nav class="drone-mobile-actions" aria-label="${escape(navigation)}">
    <a class="drone-mobile-call" href="tel:${hotel.tel}" aria-label="${escape(detailLabels[language].call)}">${icon('phone')}<span>${escape(call)}</span></a>
    <a class="button drone-mobile-book" href="${escape(booking)}">${icon(booking.startsWith('#') ? 'down' : 'arrow')}<span>${escape(premiumLabels[language].book)}</span></a>
  </nav>`;
}

function wordmark(home) {
  return `<a class="brand" href="${home}">
    <span class="brand-mark" aria-hidden="true">LP</span>
    <span class="brand-wordmark">Lolli Palace<span>Hotel · Sanremo</span></span>
  </a>`;
}

function media(assets, language) {
  function url(path) {
    if (!assets.urls[path]) throw new Error(`Missing asset ${path}`);
    return assets.urls[path];
  }

  const imagePath = file => file.startsWith('/') ? file : '/images/' + file;

  function photoAlt(photo, fallback) {
    return language && fallback ? hotelPhotoAlts[photo.file]?.[language] ?? fallback : fallback;
  }

  function image(photo, {
    alt, eager = false, sizes = '(min-width: 1000px) 48vw, 92vw', className = '',
  }) {
    const path = imagePath(photo.file);
    const { width, height } = assets.photos[path];
    const sources = (photo.sources ?? assets.photos[path].sources)?.map(({ file }) => {
      const source = imagePath(file);
      return `${url(source)} ${assets.photos[source].width}w`;
    });
    return `<img${className ? ` class="${className}"` : ''} src="${url(path)}"${sources ? ` srcset="${sources.join(', ')}" sizes="${sizes}"` : ''} width="${width}" height="${height}" alt="${escape(photoAlt(photo, alt))}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
  }

  const has = path => Object.hasOwn(assets.urls, path);
  return { url, image, photoAlt, has };
}

function photo(m, name, alt, extra = '') {
  return `<div class="photo ${extra}" data-reveal>${m.image({ file: name + '.webp' }, { alt })}</div>`;
}

function roomPhoto(m, language, index, detailsPage, sizes = '(min-width: 1000px) 45vw, (min-width: 701px) 45vw, 92vw') {
  const group = roomPhotos[index];
  const [cover, ...others] = group;
  const { gallery } = pageText[language];
  const open = (photoInfo, position, className, content) => {
    const label = `${gallery.open} · ${m.photoAlt(photoInfo, photoInfo.alt[language])}`;
    return `<a class="${className}" href="${m.url('/images/' + photoInfo.file)}" data-gallery-open="${roomIds[index]}" data-gallery-start="${position}" aria-label="${escape(label)}">${content}</a>`;
  };

  return `<div class="room-gallery">
    <div class="photo room-photo">
      ${m.image(cover, { alt: cover.alt[language], sizes })}
      ${open(cover, 0, 'photo-trigger', icon('expand'))}
    </div>
    ${detailsPage ? `<div class="room-thumbnails">
      ${others.map((image, i) => {
        const thumbnail = image.file.replace('.webp', '-thumb.webp');
        return open(image, i + 1, 'room-thumbnail', m.image({
          file: thumbnail, sources: [{ file: thumbnail }, { file: image.file }],
        }, { alt: m.photoAlt(image, image.alt[language]), sizes: '(min-width: 1000px) 15vw, 30vw' }));
      }).join('')}
    </div>` : ''}
  </div>`;
}

function galleryMarkup(m, language, experience, roomIndex, photos) {
  const t = locales[language];
  const { gallery } = pageText[language];
  const groups = experience ? [{
    key: experience, title: experienceCopy[language].pages[experience].title, photos,
  }] : roomPhotos.flatMap((photos, index) => roomIndex === undefined || roomIndex === index
    ? [{ key: roomIds[index], title: t.rooms.items[index].name, photos }]
    : []);
  return `${groups.map(({ key, title, photos }) => `<template data-room-gallery="${key}" data-title="${escape(title)}">
    ${photos.map(photo => `<a href="${m.url('/images/' + photo.file)}">${escape(m.photoAlt(photo, photo.alt[language]))}</a>`).join('')}
  </template>`).join('')}
  <dialog class="gallery-dialog" id="room-gallery" aria-labelledby="gallery-title">
    <div class="gallery-toolbar">
      <h2 id="gallery-title">${escape(experience ? experienceCopy[language].galleryTitle : t.rooms.eyebrow)}</h2>
      <form method="dialog">
        <button type="submit" class="gallery-control" aria-label="${escape(gallery.close)}" autofocus>${icon('close')}</button>
      </form>
    </div>
    <img class="gallery-image" data-gallery-image src="${m.url('/images/' + groups[0].photos[0].file)}" alt="" loading="lazy">
    <div class="gallery-controls">
      <button type="button" class="gallery-control" data-gallery-previous aria-label="${escape(gallery.previous)}">${icon('left')}</button>
      <span class="gallery-position" data-gallery-position aria-hidden="true"></span>
      <button type="button" class="gallery-control" data-gallery-next aria-label="${escape(gallery.next)}">${icon('arrow')}</button>
    </div>
    <p class="visually-hidden" data-gallery-status aria-live="polite"></p>
  </dialog>`;
}

function streetAddress(l) {
  return `<address>${escape(hotel.address)}<br>${escape(l.city)}</address>`;
}

function list(items, className = 'fact-list') {
  return `<ul class="${className}">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
}

function intro(title, text, eyebrow = '') {
  return `<section class="page-intro"><div class="wrap page-intro-inner">
    ${eyebrow ? `<p class="eyebrow">${escape(eyebrow)}</p>` : ''}
    <h1>${escape(title)}</h1>
    <p>${escape(text)}</p>
  </div></section>`;
}

function filmPlayer(language, m, film) {
  const { play, pause, replay, original } = film.controls[language];
  const source = m.url(film.file);
  return `<video id="hero-film" class="drone-film" data-film-source="${source}" muted playsinline preload="none" tabindex="-1" aria-hidden="true"></video>
        <div class="drone-actions">
          <button type="button" class="drone-control" data-film-toggle aria-controls="hero-film" data-play="${escape(play)}" data-pause="${escape(pause)}" data-replay="${escape(replay)}" hidden>
            <span class="drone-play-icon">${icon('play')}</span><span class="drone-pause-icon">${icon('pause')}</span>
            <span data-film-label>${escape(play)}</span>
          </button>
          <a class="drone-control drone-original" href="${source}" aria-label="${escape(original)}" title="${escape(original)}">${icon('expand')}</a>
        </div>`;
}

function previewAvailability(language, note, extra = '') {
  return `<section class="preview-availability" id="availability" tabindex="-1" aria-labelledby="availability-title">
    <div class="wrap preview-availability-inner">
      <h2 id="availability-title">${escape(locales[language].booking.heading)}</h2>
      ${renderBooking(language, { anchor: false })}
      ${note ? `<p>${escape(note)}</p>` : extra}
    </div>
  </section>`;
}

function premiumHome(language, m, routes) {
  const reception = `<a class="drone-reception" href="tel:${hotel.tel}">${icon('phone')}<span>${escape(premiumLabels[language].reception)} · ${escape(hotel.phone)}</span></a>`;
  return `${renderPremiumHero(language, m)}
  ${previewAvailability(language, undefined, reception)}
  ${renderDronePremiumContent(language, m, routes, {
    roomPhoto: index => roomPhoto(m, language, index, false, '(min-width: 1480px) 884px, (min-width: 900px) 60vw, 89vw'),
    link,
  })}`;
}

function mayfairHome(language, m, routes) {
  return `${renderPremiumHero(language, m, {})}
  ${previewAvailability(language)}
  ${renderMayfairContent(language, m, routes, {
    roomPhoto: index => roomPhoto(m, language, index, false, '(min-width: 1440px) 825px, (min-width: 900px) 61vw, 92vw'),
    link,
  })}`;
}

function homePage(language, m, routes, theme, { archive = false, autoReviews = false, standardDroneHome = false } = {}) {
  const t = locales[language];
  const l = pageText[language];
  const d = details[language];
  const hero = theme?.hero ?? heroPhotos;
  const [title1, title2] = theme?.headline?.[language] ?? [t.hero.title1, t.hero.title2];
  const roomFocus = theme?.key === 'brezza';
  const heroBooking = !theme && archive;
  const desktopArchive = archive && theme?.key === droneProposal.key;
  const directions = `<a class="visit-item" href="${routes.location}">${icon('pin')}<span><strong>${escape(l.locationDetails)}</strong><small>${escape(hotel.address)}</small></span></a>`;
  const sea = `<a class="visit-item${archive ? '' : ' drone-visit-sea'}" href="${routes.location}">${icon('sea')}<span><strong>${escape(l.sea)}</strong><small>${escape(l.promenade)}</small></span></a>`;
  const heroMedia = !standardDroneHome && `<div class="hero-media${theme?.film ? ' drone-media' : ''}"${theme?.film ? ' data-hero-film' : ''}>
        ${m.image(hero, {
          alt: hero.alt[language], eager: true, className: 'hero-image',
          sizes: theme?.heroSizes ?? '(min-width: 1000px) 54vw, (min-width: 701px) 48vw, 92vw',
        })}
        ${theme?.heroDetail ? m.image(theme.heroDetail, {
          alt: theme.heroDetail.alt[language], className: 'hero-detail',
        }) : ''}${theme?.film ? '\n        ' + filmPlayer(language, m, theme.film) : ''}
      </div>`;
  const heroSection = standardDroneHome ? renderPremiumHero(language, m, {
    heading: [escape(title1), escape(title2)],
    intro: escape(t.hero.description),
    location: escape(t.hero.eyebrow),
    discover: link('#hotel', t.hero.discover, 'text-link standard-drone-discover', 'down'),
  }) : `<section class="hero${heroBooking ? ' hero--with-booking' : ''}" aria-labelledby="hero-title">
    <div class="wrap hero-grid">${theme?.film ? '\n      ' + heroMedia : ''}
      <div class="hero-inner">
        <div class="hero-message">
          <p class="eyebrow hero-location">${escape(t.hero.eyebrow)}</p>
          <h1 id="hero-title"><span class="hero-line">${escape(title1)}</span> <em class="hero-line">${escape(title2)}</em></h1>
          <p class="hero-intro">${escape(t.hero.description)}</p>
        </div>
        ${heroBooking ? renderBooking(language) : ''}
        ${link(roomFocus ? '#rooms' : '#hotel', roomFocus ? t.rooms.link : t.hero.discover, 'text-link', 'down')}
      </div>${theme?.film ? '' : '\n      ' + heroMedia}
    </div>
  </section>`;
  return `${heroSection}
  <div class="visit"><div class="wrap visit-grid">
    ${archive ? [directions, sea].join('\n    ') : [sea, directions].join('\n    ')}
    <a class="visit-item${archive ? '' : ' drone-visit-reception'}" href="tel:${hotel.tel}">${icon('phone')}<span><strong>${escape(l.info)}</strong><small>${escape(hotel.phone)}</small></span>${archive ? '' : `<span class="drone-reception-arrow">${icon('arrow')}</span>`}</a>
  </div></div>
  ${!archive || theme?.key === 'riviera' ? previewAvailability(language) : ''}
  <section id="hotel" class="section" aria-labelledby="hotel-title">
    <div class="wrap split hotel-split">
      <div class="section-copy" data-reveal>
        <p class="eyebrow">${escape(t.hotel.eyebrow)}</p>
        <h2 id="hotel-title">${escape(t.hotel.title)}</h2>
        <p>${escape(t.hotel.description)}</p>
        <p>${escape(t.hotel.detail)}</p>
        <h3 class="fact-heading">${escape(l.services)}</h3>
        ${archive ? list(d.services, 'fact-list') : renderDroneAmenities(language)}
        ${link(routes.overview, t.hero.discover)}
        ${archive ? link(reviews, l.reviews, 'text-link', 'external') : ''}
      </div>
      ${photo(m, 'hotel', l.photos.hotel, 'heritage-photo')}
    </div>
  </section>
  ${archive && theme?.key === 'liberty' ? previewAvailability(language) : ''}
  <section id="rooms" class="section rooms-section" aria-labelledby="rooms-title">
    <div class="wrap">
      <div class="section-head" data-reveal>
        <div>
          <p class="eyebrow">${escape(t.rooms.eyebrow)}</p>
          <h2 id="rooms-title">${escape(t.rooms.title)}</h2>
        </div>
        <div>
          <p>${escape(t.rooms.description)}</p>
          ${link(routes.rooms, t.rooms.link)}
        </div>
      </div>
      <ul class="room-grid">
        ${t.rooms.items.map((room, index) => `<li class="room" data-reveal>
          ${roomPhoto(m, language, index, false)}
          <div class="room-copy">
            <h3>${escape(room.name)}</h3>
            <p>${escape(room.description)}</p>
            <a class="room-contact text-link" href="${routes[roomPages[index]]}" aria-label="${escape(l.roomDetails + ' · ' + room.name)}">${escape(l.roomDetails)}${icon('arrow')}</a>
          </div>
        </li>`).join('')}
      </ul>
    </div>
  </section>${archive ? '' : '\n  ' + renderDroneReviews(language, { auto: autoReviews })}
  ${archive && theme?.key === 'brezza' ? previewAvailability(language) : ''}
  <section id="dining" class="section dining-section" aria-labelledby="dining-title">
    <div class="wrap split">
      <div class="photo" data-reveal>${m.image(experiencePhotos.restaurant[0], { alt: experiencePhotos.restaurant[0].alt[language] })}</div>
      <div class="section-copy" data-reveal>
        <p class="eyebrow">${escape(t.dining.eyebrow)}</p>
        <h2 id="dining-title">${escape(t.dining.title)}</h2>
        <p>${escape(t.dining.description)}</p>
        ${link(routes.restaurant, l.diningDetails)}
        ${link(routes.menu, detailPages[language].menu.title)}
      </div>
    </div>
  </section>
  ${experienceCards(language, m, routes, experienceDirectory)}
  <section id="location" class="section location-section" aria-labelledby="location-title">
    <div class="wrap split">
      <div class="section-copy" data-reveal>
        <p class="eyebrow">${escape(t.location.eyebrow)}</p>
        <h2 id="location-title">${escape(t.location.title)}</h2>
        <p>${escape(t.location.description)}</p>
        ${streetAddress(l)}
        ${link(routes.location, l.locationDetails)}
      </div>
      ${photo(m, 'location', l.photos.location)}
    </div>
  </section>
  ${desktopArchive ? previewAvailability(language) : ''}`;
}

function roomsPage(language, m, routes, theme, { premiumDrone = false } = {}) {
  const t = locales[language];
  const l = pageText[language];
  const d = details[language];
  return `${intro(l.seo.rooms, t.rooms.description, t.rooms.eyebrow)}
  ${premiumDrone ? previewAvailability(language, l.roomBooking) : theme ? '' : `<div class="wrap dedicated-booking">
    ${renderBooking(language)}
    <p>${escape(l.roomBooking)}</p>
  </div>`}
  <nav class="wrap room-index" aria-label="${escape(t.rooms.eyebrow)}">
    ${t.rooms.items.map((room, index) => `<a href="#${roomIds[index]}">${escape(room.name)}</a>`).join('')}
  </nav>
  <div class="wrap detail-rooms">
    ${t.rooms.items.map((room, index) => `<article id="${roomIds[index]}" class="room-detail" data-reveal>
      ${roomPhoto(m, language, index, true)}
      <div class="section-copy">
        <h2>${escape(room.name)}</h2>
        <p>${escape(room.description)}</p>
        ${list(d.roomFacts[index])}
        ${link(routes[roomPages[index]], l.roomDetails)}
        ${link('#availability', t.booking.action, 'button')}
      </div>
    </article>`).join('')}
  </div>
  ${theme && !premiumDrone ? previewAvailability(language, l.roomBooking) : ''}
  <section class="section detail-information"><div class="wrap information-grid">
    <div>
      <h2>${escape(l.roomAmenities)}</h2>
      ${list(d.roomAmenities)}
    </div>
    <div id="faq">
      <h2>${escape(l.faq)}</h2>
      <div class="faq-list">
        ${d.faq.map(({ question, answer }) => `<details>
          <summary>${escape(question)}${icon('chevron')}</summary>
          <p>${escape(answer)}</p>
        </details>`).join('')}
      </div>
    </div>
  </div></section>`;
}

function experienceCards(language, m, routes, pages, related = false) {
  const copy = experienceCopy[language];
  return `<section class="section experiences-directory${related ? ' experiences-directory--related' : ''}"${related ? '' : ' id="esperienze"'} aria-labelledby="experience-directory-title">
    <div class="wrap">
      <h2 id="experience-directory-title">${escape(related ? copy.relatedTitle : copy.directoryTitle)}</h2>
      <ul class="experience-card-grid">
        ${pages.map(page => {
          const item = copy.pages[page];
          return `<li><a class="experience-card" href="${routes[page]}">
            <div class="experience-card-image">${m.image(experiencePhotos[page][0], { alt: '', sizes: '(min-width: 1000px) 25vw, (min-width: 601px) 45vw, 92vw' })}</div>
            <div class="experience-card-copy">
              <h3>${escape(item.nav)}</h3>
              <p>${escape(item.lead)}</p>
              <span class="experience-card-action" aria-hidden="true">${icon('arrow')}</span>
            </div>
          </a></li>`;
        }).join('')}
      </ul>
    </div>
  </section>`;
}

function experiencePage(language, m, routes, page, photos, { cover = photos[0], premiumDrone = false } = {}) {
  const copy = experienceCopy[language];
  const item = copy.pages[page];
  const phone = 'tel:' + hotel.tel;
  const action = page === 'offers' ? '#availability' : page === 'family' ? 'mailto:' + hotel.email : phone;
  const dining = item.gallery;
  const heroSizes = dining
    ? '(min-width: 1440px) 735px, (min-width: 761px) 53vw, (min-width: 580px) and (max-height: 520px) and (orientation: landscape) 44vw, 92vw'
    : '(min-width: 900px) 58vw, 92vw';
  return `<section class="experience-hero${dining ? ' experience-hero--dining' : ''}${premiumDrone && page === 'restaurant' ? ' experience-hero--drone-restaurant' : ''}">
    <div class="wrap experience-hero-grid">
      <div class="experience-copy">
        <p class="eyebrow">${escape(item.eyebrow)}</p>
        <h1>${escape(item.title)}</h1>
        <p>${escape(item.lead)}</p>
        ${dining ? `<div class="experience-hero-actions">
          ${page === 'restaurant' ? link(routes.menu, detailPages[language].menu.title, 'button') : ''}
          ${link('#experience-gallery', dining.action, 'text-link', 'down')}
        </div>` : ''}
      </div>
      <div class="experience-hero-media">${m.image(cover, { alt: cover.alt[language], eager: true, sizes: heroSizes })}</div>
    </div>
  </section>
  <section class="wrap experience-main" aria-labelledby="experience-title">
    <div class="experience-content">
      <h2 id="experience-title">${escape(item.heading)}</h2>
      ${item.body.map(line => `<p>${escape(line)}</p>`).join('')}
    </div>
    <div class="experience-details">
      <dl>${item.highlights.map(({ label, text }, index) => `<div><dt>${page === 'offers' ? link(routes[offerPages[index]], label) : escape(label)}</dt><dd>${escape(text)}</dd></div>`).join('')}</dl>
      ${page === 'offers' ? link(routes.lastMinute, detailPages[language].lastMinute.title) : ''}
      ${link(action, item.cta, 'button', page === 'offers' ? 'down' : page === 'family' ? 'arrow' : 'phone')}
      ${page === 'offers' ? link(phone, hotel.phone, 'text-link', 'phone') : ''}
    </div>
  </section>
  ${photos.length > 1 ? experienceGallery(language, m, page, photos, dining) : ''}
  ${page === 'offers' ? premiumDrone ? previewAvailability(language) : `<section class="section" id="availability" tabindex="-1" aria-labelledby="availability-title">
    <div class="wrap dedicated-booking">
      <h2 id="availability-title">${escape(locales[language].booking.heading)}</h2>
      ${renderBooking(language, { anchor: false })}
    </div>
  </section>` : ''}
  ${experienceCards(language, m, routes, relatedExperiences[page], true)}`;
}

function experienceGallery(language, m, page, photos, dining) {
  const { open } = pageText[language].gallery;
  function grid(items, { featured = false } = {}) {
    const regularSizes = '(min-width: 1440px) 424px, (min-width: 620px) 30vw, 45vw';
    const smallSizes = featured ? '(min-width: 1440px) 320px, (min-width: 960px) 24vw, (min-width: 620px) 30vw, 45vw' : regularSizes;
    const wideSizes = '(min-width: 1440px) 660px, (min-width: 960px) 47vw';
    return `<div class="experience-photo-grid${featured ? ' experience-photo-grid--featured' : ''}">
      ${items.map((photo, index) => {
        const sizes = !dining ? '(min-width: 850px) 30vw, (min-width: 560px) 44vw, 92vw'
          : featured && index === 0 ? `${wideSizes}, (min-width: 620px) 60vw, 92vw`
          : featured && index === 1 ? `${wideSizes}, (min-width: 620px) 30vw, 45vw` : smallSizes;
        return `<figure>
          <a href="${m.url('/images/' + photo.file)}" data-gallery-open="${page}" data-gallery-start="${photos.indexOf(photo)}" aria-label="${escape(open + ' · ' + m.photoAlt(photo, photo.alt[language]))}">
            ${m.image(photo, { alt: photo.alt[language], sizes })}
            <span class="experience-photo-icon">${icon('expand')}</span>
          </a>
        </figure>`;
      }).join('')}
    </div>`;
  }
  const groups = dining ? Object.entries(diningPhotos[page]).map(([category, items]) =>
    `<section class="experience-gallery-group" aria-labelledby="gallery-${category}">
      <h3 id="gallery-${category}">${escape(dining[category])}</h3>
      ${grid(items, { featured: category === 'spaces' })}
    </section>`).join('') : grid(photos);
  return `<section class="section experience-gallery${dining ? ' experience-gallery--dining' : ''}" id="experience-gallery" tabindex="-1" aria-labelledby="experience-gallery-title">
    <div class="wrap">
      <h2 id="experience-gallery-title">${escape(dining?.title ?? experienceCopy[language].galleryTitle)}</h2>
      ${groups}
    </div>
  </section>`;
}

function locationPage(language, m, routes) {
  const t = locales[language];
  const l = pageText[language];
  const d = details[language];
  return `${intro(l.locationDetails, t.location.description, t.location.eyebrow)}
  <section class="section page-feature"><div class="wrap split">
    <div class="section-copy" data-reveal>
      <h2>${escape(t.location.title)}</h2>
      ${streetAddress(l)}
      ${link(hotel.directions, t.location.link, 'button', 'external')}
      ${d.arrivals.map(({ label, description }) => `<div class="arrival">
        <h3>${escape(label)}</h3>
        <p>${escape(description)}</p>
      </div>`).join('')}
    </div>
    <figure class="local-map">
      <a href="${escape(hotel.directions)}" aria-label="${escape(t.location.link)}">${m.image({ file: 'sanremo-map.webp' }, { alt: l.mapAlt })}</a>
      <figcaption>© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a></figcaption>
    </figure>
  </div></section>
  <section class="section nearby-section"><div class="wrap">
    <h2>${escape(l.nearby)}</h2>
    <dl class="distances">
      ${d.distances.map(({ label, distance }) => `<div><dt>${escape(label)}</dt><dd>${escape(distance)}</dd></div>`).join('')}
    </dl>
    ${detailDirectory([['cycling', routes.cycling], ['outdoor', routes.outdoor]].map(([key, href]) => ({ href, label: detailPages[language][key].title })))}
  </div></section>`;
}

function privacyPage(language, context) {
  const { title, intro: copy, sections, officialUrl, officialLabel } = privacyFor(language, context);
  return `${intro(title, copy)}
  <div class="wrap prose">
    ${sections.map(({ heading, paragraphs, links = [] }) => `<section>
      <h2>${escape(heading)}</h2>
      ${paragraphs.map(p => `<p>${escape(p)}</p>`).join('')}
      ${links.length ? detailDirectory(links) : ''}
    </section>`).join('')}
    ${link(officialUrl, officialLabel, 'text-link', 'external')}
  </div>`;
}

function notFoundPage(language, m, routes) {
  const l = pageText[language];
  return `${intro(l.notFound, l.notFoundText)}
  <div class="wrap not-found-actions">${link(routes.home, l.home, 'button')}</div>`;
}

function pageLabel(language, page) {
  const t = locales[language];
  return detailPages[language][page]?.title ?? experienceCopy[language].pages[page]?.nav
    ?? ({ home: pageText[language].home, rooms: t.nav.rooms, location: t.nav.location, privacy: t.footer.privacy })[page];
}

function detailDirectory(items) {
  return `<div class="detail-directory"><ul>${items.map(({ label, href, lang }) => `<li>${lang
    ? `<a href="${escape(href)}" lang="${lang}" hreflang="${lang}">${escape(label)}${icon('arrow')}</a>`
    : link(href, label)}</li>`).join('')}</ul></div>`;
}

function detailParent(page) {
  return detailRelations[page]?.parent ?? (roomPages.includes(page) ? 'rooms' : offerPages.includes(page) ? 'offers' : 'home');
}

const breadcrumbLabels = {
  it: { home: 'Home', navigation: 'Percorso di navigazione' },
  en: { home: 'Home', navigation: 'Breadcrumb' },
  fr: { home: 'Accueil', navigation: 'Fil d’Ariane' },
  ru: { home: 'Главная', navigation: 'Путь навигации' },
};

function breadcrumbTrail(language, page, routes) {
  const trail = [page];
  for (let parent = detailParent(page); parent !== 'home'; parent = detailParent(parent)) {
    trail.unshift(parent);
  }
  trail.unshift('home');
  return trail.map(key => ({
    label: key === 'home' ? breadcrumbLabels[language].home
      : key === 'overview' ? locales[language].nav.hotel : pageLabel(language, key),
    href: routes[key],
  }));
}

function breadcrumbNavigation(language, trail) {
  const items = trail.map(({ label, href }, index) => {
    const separator = index ? '<span class="breadcrumb-separator" aria-hidden="true">›</span>' : '';
    const item = index === trail.length - 1 ? `<span aria-current="page">${escape(label)}</span>`
      : `<a href="${escape(href)}">${escape(label)}</a>`;
    return `<li>${separator}${item}</li>`;
  });
  return `<nav class="breadcrumbs" aria-label="${escape(breadcrumbLabels[language].navigation)}">
    <ol class="wrap breadcrumbs-list" role="list">${items.join('')}</ol>
  </nav>`;
}

function breadcrumbSchema(trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ label, href }, index) => ({
      '@type': 'ListItem', position: index + 1, name: label,
      item: hotel.site + href,
    })),
  };
}

function libertyMenu(language) {
  const copy = libertyMenuCopy[language];
  const price = new Intl.NumberFormat(ogLocales[language].replace('_', '-'), { style: 'currency', currency: 'EUR' });
  const amount = value => escape(price.format(value));
  const courses = [
    { title: copy.firstTitle, cost: 12, dishes: copy.first, daily: copy.firstDaily },
    { title: copy.mainTitle, cost: 14, dishes: copy.mains, daily: copy.mainDaily, note: copy.side },
  ];
  return `<section class="detail-section liberty-dinner" id="menu" tabindex="-1" aria-labelledby="liberty-dinner-title">
    <h2 id="liberty-dinner-title">${escape(copy.dinner)}</h2>
    <div class="liberty-set-menu">
      <h3>${escape(copy.fixedMenu)}</h3><span class="liberty-price">${amount(32)}</span>
      <p>${escape(copy.fixedCourses)}</p>
      <p>${escape(copy.note)}</p>
    </div>
    <p>${escape(copy.allergies)}</p>
  </section>
  <section class="detail-section liberty-dinner" aria-labelledby="liberty-previous-title">
    <h2 id="liberty-previous-title">${escape(copy.previousEdition)}</h2>
    <p>${escape(copy.previousPrices)}</p>
    <div class="liberty-set-menu">
      <h3>${escape(copy.fixedMenu)}</h3><span class="liberty-price">${amount(25)}</span>
      <p>${escape(copy.included)}</p>
    </div>
    <div class="liberty-courses">${courses.map(({ title, cost, dishes, daily, note }) => `<div class="liberty-course">
      <div class="liberty-course-heading"><h3>${escape(title)}</h3><span class="liberty-price">${amount(cost)}</span></div>
      ${note ? `<p>${escape(note)}</p>` : ''}
      <ul class="liberty-dishes" role="list">${dishes.map(dish => `<li>${escape(dish)}</li>`).join('')}</ul>
      <p><strong>${escape(copy.daily)}</strong> · ${escape(daily)}</p>
    </div>`).join('')}</div>
    <div class="liberty-menu-notes">
      <p>${escape(copy.cover)} <strong class="liberty-price">${amount(2)}</strong></p>
      <p>${escape(copy.desserts)}</p>
    </div>
  </section>
  <section class="detail-section liberty-wine-list" id="wine-list" tabindex="-1" aria-labelledby="liberty-wines-title">
    <h2 id="liberty-wines-title">${escape(copy.wines)}</h2>
    <p>${escape(copy.previousEdition)}</p>
    ${Object.entries(libertyWines).map(([category, regions]) => `<details class="liberty-wine-category">
      <summary>${escape(copy.categories[category])}${icon('chevron')}</summary>
      <div class="liberty-wine-regions">${regions.map(({ region, wines }) => `<div class="liberty-wine-region">
        <h3>${escape(copy.regions[region])}</h3>
        <ul class="liberty-wines" role="list">${wines.map(({ name, producer, volume, price: cost }) => `<li>
          <div>${escape(name)}${volume ? ` <span class="liberty-wine-spec">(${volume} ml)</span>` : ''}
            ${producer ? `<small class="liberty-wine-spec">${escape(producer)}</small>` : ''}</div>
          <span class="liberty-price">${amount(cost)}</span>
        </li>`).join('')}</ul>
      </div>`).join('')}</div>
    </details>`).join('')}
    ${link('#menu', copy.backToDinner, 'text-link', 'up')}
  </section>`;
}

function detailPage(language, m, routes, page, localizedPath, detail, { delivery, premiumDrone, breadcrumbs }) {
  const t = locales[language];
  const l = pageText[language];
  const { related: relatedTitle, gallery, call, email } = detailLabels[language];
  const isMenu = page === 'menu';
  const roomIndex = roomPages.indexOf(page);
  const isRoom = roomIndex !== -1;
  const isOffer = offerPages.includes(page);
  const parent = detailParent(page);
  const related = detailRelations[page]?.related ?? (isRoom ? roomPages.filter(room => room !== page) : ['lastMinute', 'contact']);
  const [cover, ...photos] = isRoom ? roomPhotos[roomIndex] : [];
  const photoInfo = cover ?? guidePhotos[page] ?? (isOffer ? experiencePhotos.offers[0] : {
    overview: heroPhotos,
    services: experiencePhotos.solarium[0], menu: experiencePhotos.restaurant[0],
    lastMinute: experiencePhotos.offers[0],
  }[page]);
  const photoMarkup = photoInfo && m.image(photoInfo, {
    alt: photoInfo.alt[language], eager: true, className: `detail-image${page === 'history' ? ' detail-image--archive' : ''}`,
    sizes: '(min-width: 860px) 48vw, 92vw',
  });
  const booking = isRoom ? routes.rooms + '#availability' : isOffer || page === 'lastMinute' ? routes.offers + '#availability' : '#availability';
  const bookingAction = isRoom || isOffer || page === 'lastMinute' || page === 'contact';
  const contactActions = ['contact', 'welcome', 'legal'].includes(page);
  const referenceLinks = (detail.links ?? []).map(({ label, href, file }) => ({ label, href: file ? m.url(file) : href }));
  const relatedLinks = related.map(key => ({ href: routes[key], label: pageLabel(language, key) }));

  return `<article class="detail-page">
    <header class="detail-hero${photoMarkup ? ' detail-hero--photo' : ''}">
      <div class="wrap detail-hero-inner">
        <div class="detail-copy">
          ${breadcrumbs ? '' : link(routes[parent], pageLabel(language, parent), 'detail-parent text-link', 'left')}
          <h1>${escape(detail.title)}</h1>
          <p class="detail-intro">${escape(detail.intro ?? detail.description)}</p>
          ${isMenu ? `<div class="detail-actions">
            ${link('#menu', libertyMenuCopy[language].dinner, 'button', 'down')}
            ${link('#wine-list', libertyMenuCopy[language].wines, 'text-link', 'down')}
          </div>` : ''}
          ${bookingAction || contactActions ? `<div class="detail-actions">
            ${bookingAction ? link(booking, t.booking.action, 'button', page === 'contact' ? 'down' : 'arrow') : ''}
            ${contactActions ? link('tel:' + hotel.tel, call, 'text-link', 'phone') + link('mailto:' + hotel.email, email) : ''}
          </div>` : ''}
        </div>
        ${photoMarkup || ''}
      </div>
    </header>
    <div class="wrap detail-body${isMenu ? ' liberty-menu-body' : ''}">
      <div class="detail-content">
        ${page === 'qr' ? detailDirectory(languages.map(lang => ({ lang, href: localizedPath(lang, 'welcomeQr'), label: locales[lang].languageName }))) : ''}
        ${isMenu ? libertyMenu(language) : detail.sections.map(({ heading, paragraphs = [], items = [] }) => `<section class="detail-section">
          <h2>${escape(heading)}</h2>
          ${paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}
          ${items.length ? list(items) : ''}
        </section>`).join('')}
        ${referenceLinks.length ? detailDirectory(referenceLinks) : ''}
        ${page === 'contact' ? renderEnquiry(language, routes, delivery) : ''}
        ${isRoom ? `<section class="detail-section">
          <h2>${escape(gallery)}</h2>
          <div class="room-thumbnails">
            ${photos.map((photo, index) => `<a class="room-thumbnail" href="${m.url('/images/' + photo.file)}" data-gallery-open="${roomIds[roomIndex]}" data-gallery-start="${index + 1}" aria-label="${escape(`${l.gallery.open} · ${m.photoAlt(photo, photo.alt[language])}`)}">
              ${m.image({ file: photo.file.replace('.webp', '-thumb.webp') }, { alt: m.photoAlt(photo, photo.alt[language]) })}
            </a>`).join('')}
          </div>
        </section>` : ''}
      </div>
      <aside class="detail-aside">
        <h2>${escape(relatedTitle)}</h2>
        <ul>${relatedLinks.map(({ href, label }) => `<li>${link(href, label)}</li>`).join('')}</ul>
      </aside>
    </div>
    ${page === 'contact' ? premiumDrone ? previewAvailability(language) : `<section class="section" id="availability" tabindex="-1" aria-labelledby="availability-title">
      <div class="wrap dedicated-booking">
        <h2 id="availability-title">${escape(t.booking.heading)}</h2>
        ${renderBooking(language, { anchor: false })}
      </div>
    </section>` : ''}
  </article>`;
}

function metadata(language, page, detail) {
  const localized = localizedSeo[language]?.[page];
  if (localized) return localized;
  if (detail) return { title: page === 'overview' ? detail.title : `${detail.title} | ${hotel.name}`, description: detail.description };
  const experience = experienceCopy[language].pages[page];
  if (experience) return {
    title: `${experience.seoTitle ?? experience.title} | ${hotel.name}`,
    description: experience.seoDescription ?? experience.lead,
  };
  const t = locales[language];
  const l = pageText[language];
  const p = privacyTexts[language];
  const titles = { ...l.seo, privacy: p.title, notFound: l.notFound };
  const summaries = {
    rooms: t.rooms.description, location: t.location.description,
    privacy: p.intro, notFound: l.notFoundText,
  };
  return page === 'home' ? t.meta : {
    title: `${titles[page]} | ${hotel.name}`,
    description: summaries[page],
  };
}

const amenityNames = {
  en: {
    'Wi-Fi gratuito': 'Free Wi-Fi',
    'Aria condizionata': 'Air conditioning',
    'Parcheggio privato su prenotazione': 'Private parking by reservation',
    Ristorante: 'Restaurant',
    Solarium: 'Sun terrace',
    Palestra: 'Gym',
  },
  fr: {
    'Wi-Fi gratuito': 'Wi-Fi gratuit',
    'Aria condizionata': 'Climatisation',
    'Parcheggio privato su prenotazione': 'Parking privé sur réservation',
    Ristorante: 'Restaurant',
    Solarium: 'Solarium',
    Palestra: 'Salle de sport',
  },
  ru: {
    'Wi-Fi gratuito': 'Бесплатный Wi-Fi',
    'Aria condizionata': 'Кондиционер',
    'Parcheggio privato su prenotazione': 'Частная парковка по предварительному бронированию',
    Ristorante: 'Ресторан',
    Solarium: 'Терраса для загара',
    Palestra: 'Тренажёрный зал',
  },
};

function hotelSchema(m, language, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': hotel.site + '/#hotel',
    name: hotel.name,
    url: hotel.site + routeFor(language, 'home'),
    description,
    image: ['hotel.webp', 'dining.webp', ...roomPhotos.map(([cover]) => cover.file)]
      .map(file => hotel.site + m.url('/images/' + file)),
    address: {
      '@type': 'PostalAddress', streetAddress: hotel.address, addressLocality: hotel.city,
      postalCode: hotel.postalCode, addressRegion: hotel.region, addressCountry: hotel.country,
    },
    telephone: hotel.tel,
    email: hotel.email,
    geo: hotel.geo && { '@type': 'GeoCoordinates', ...hotel.geo },
    starRating: { '@type': 'Rating', ratingValue: hotel.rating },
    checkinTime: hotel.checkinTime,
    checkoutTime: hotel.checkoutTime,
    sameAs: hotel.socialProfiles.map(({ url }) => url),
    amenityFeature: hotel.amenities.map(amenity => ({
      ...amenity,
      name: amenityNames[language]?.[amenity.name] ?? amenity.name,
    })),
  };
}

function languageAlternates(page) {
  const url = code => hotel.site + routeFor(code, page);
  return [...languages.map(code => [code, url(code)]), ['x-default', url('it')]];
}

function isIndexable(page) {
  return page !== 'notFound' && !noIndexPages.has(page);
}

function searchEntries(language, prefix) {
  return Object.entries(paths[language]).filter(([page]) => isIndexable(page)).map(([page, route]) => {
    const detail = detailPages[language][page];
    const experience = experienceCopy[language].pages[page];
    const { title, description } = metadata(language, page, detail);
    const sections = detail?.sections?.flatMap(({ heading, paragraphs = [], items = [] }) =>
      [heading, ...paragraphs, ...items]) ?? [];
    return {
      href: prefix + route,
      title: page === 'home' ? hotel.name : pageLabel(language, page) ?? title,
      description,
      text: [...sections, ...(experience?.body ?? []), ...(experience?.highlights ?? []).flatMap(({ label, text }) => [label, text])].join(' '),
    };
  });
}

function mayfairComparison(language, comparisons, page) {
  const { all, previous, desktop } = comparisonLabels[language];
  const route = routeFor(language, page === 'notFound' ? 'home' : page);
  const variants = [
    { href: droneV1Path + route, name: 'Drone v1' },
    { href: droneV2Path + route, name: 'Drone v2' },
    { href: droneV3Path + route, name: `Drone v3 · ${previous}` },
    { href: archivePath(droneProposal, routeFor(language, 'home')), name: desktop },
  ];
  const listLinks = items => items.map(({ href, name, current }) =>
    `<li><a href="${escape(href)}"${current ? ' aria-current="page"' : ''}>${escape(name)}</a></li>`).join('');
  return `<section class="mayfair-comparison" aria-labelledby="mayfair-comparison-title">
    <h2 id="mayfair-comparison-title">${escape(reviewNavigationLabel(language))}</h2>
    <a class="mayfair-comparison-hub" href="/proposte/" hreflang="it">${escape(all)} ${icon('arrow')}</a>
    <ul>${listLinks(comparisons)}</ul>
    <ul>${listLinks(variants)}</ul>
  </section>`;
}

function render(language, page, m, { review = false, reviewThemes = [], proposal, archive = false, droneVersionPath } = {}) {
  const t = locales[language];
  const l = pageText[language];
  const theme = proposal?.key === baselineProposal.key ? undefined : proposal;
  const currentHome = page === 'home' && !archive;
  const drone = theme?.key === droneProposal.key;
  const immersiveDrone = currentHome && drone;
  const autoReviews = immersiveDrone && droneVersionPath !== droneV1Path;
  const premiumDrone = drone && !archive && (!review || droneVersionPath === droneV2Path);
  const premiumDroneHome = currentHome && premiumDrone;
  // v3 retains the full standard experience from a413c3e, including search and mobile actions.
  const currentDrone = drone && review && !archive && !droneVersionPath;
  const standardDrone = currentDrone || droneVersionPath === droneV3Path;
  const standardDroneHome = currentHome && standardDrone;
  const filmScript = premiumDroneHome || standardDroneHome ? premiumHero.script : page === 'home' && theme?.film?.script;
  const sharedHome = currentHome && !drone;
  const desktopArchive = archive && drone;
  const desktopLink = review && (immersiveDrone || desktopArchive) && droneDesktopLink(language, desktopArchive);
  const themeStyles = [];
  if (theme || sharedHome) themeStyles.push('/themes/availability.css');
  if (theme && !premiumDrone) themeStyles.push(theme.film?.stylesheet ?? `/themes/${theme.key}.css`);
  if (autoReviews) themeStyles.push(droneAutoReviews.stylesheet);
  if (sharedHome) themeStyles.push('/themes/home-layout.css');
  if (premiumDrone) themeStyles.push(dronePremium.navigationStyles, dronePremium.searchStyles, dronePremium.footerStyles);
  if (standardDrone) themeStyles.push('/themes/drone/standard-search.css');
  if (premiumDroneHome) themeStyles.push(premiumHero.stylesheet, dronePremium.chaptersStyles);
  if (standardDroneHome) themeStyles.push(premiumHero.stylesheet);
  if (standardDroneHome && !currentDrone) themeStyles.push('/themes/drone/standard-film.css');
  if (standardDrone) themeStyles.push('/themes/drone/standard-interactions.css');
  const localizedPath = (code, pane) => {
    const route = routeFor(code, pane);
    if (droneVersionPath) return droneVersionPath + route;
    if (archive && pane === 'home') return archivePath(proposal, route);
    return review ? proposalPath(proposal, route) : route;
  };
  const r = Object.fromEntries(Object.keys(paths[language]).map(pane => [pane, localizedPath(language, pane)]));
  const breadcrumbs = isIndexable(page) && page !== 'home' && (!review || standardDrone || premiumDrone)
    ? breadcrumbTrail(language, page, r) : null;
  if (breadcrumbs) themeStyles.push('/themes/breadcrumbs.css');
  if (currentDrone) {
    themeStyles.push('/themes/drone/mayfair-navigation.css', '/themes/drone/mayfair-interiors.css');
    if (currentHome) themeStyles.push('/themes/drone/mayfair-film.css', '/themes/drone/mayfair-chapters.css');
  }
  const delivery = enquiryDelivery({ review, useResend: review && !theme });
  const context = { review, delivery };
  const detail = page === 'cookies' ? cookiesFor(language, context)
    : page === 'enquiryThanks' ? enquiryConfirmationFor(language, delivery) : detailPages[language][page];
  const meta = metadata(language, page, detail);
  const canonical = !review && isIndexable(page) && hotel.site + r[page];
  const hasBookingForm = ['home', 'rooms', 'offers', 'contact'].includes(page);
  const booking = hasBookingForm ? '#availability'
    : premiumDrone || currentDrone ? r[offerPages.includes(page) || page === 'lastMinute' ? 'offers' : 'rooms'] + '#availability'
      : bookingHref(language);
  const isExperience = Object.hasOwn(experiencePhotos, page);
  const premiumSolarium = (premiumDrone || currentDrone) && page === 'solarium';
  const photos = premiumSolarium ? droneSolariumPhotos : experiencePhotos[page];
  const isDetail = Object.hasOwn(detailPages[language], page);
  const roomIndex = roomPages.indexOf(page);
  const hasGallery = page === 'home' || page === 'rooms' || roomIndex !== -1 || photos?.length > 1;
  const panes = { home: homePage, rooms: roomsPage, location: locationPage, notFound: notFoundPage };
  const navigationItems = [
    [r.overview, t.nav.hotel, 'overview'], [r.rooms, t.nav.rooms, 'rooms'],
    [r.restaurant, t.nav.dining, 'restaurant'],
    [r.home + '#esperienze', experienceCopy[language].directoryLink, 'experiences'],
    [r.location, t.nav.location, 'location'],
  ];
  const navigationLink = ([href, label, key]) => `<a href="${href}"${page === key ? ' aria-current="page"' : ''}>${escape(label)}</a>`;
  const navigation = navigationItems.map(navigationLink).join('');
  const languageMenu = `<details class="language" data-disclosure>
    <summary aria-label="${language.toUpperCase()} · ${escape(t.ui.language)}: ${t.languageName}">${language.toUpperCase()}${icon('chevron')}</summary>
    <ul>${languages.map(code => `<li><a href="${localizedPath(code, page === 'notFound' ? 'home' : page)}" hreflang="${code}" lang="${code}"${code === language ? ' aria-current="page"' : ''}>${locales[code].languageName}</a></li>`).join('')}</ul>
  </details>`;
  const comparisons = reviewThemes.map(candidate => ({
    name: candidate.name,
    href: (archive || droneVersionPath) && candidate === proposal
      ? localizedPath(language, archive || page === 'notFound' ? 'home' : page)
      : proposalPath(candidate, routeFor(language, page === 'notFound' ? 'home' : page)),
    current: candidate.key === proposal?.key,
  }));
  const socialOrigin = review ? 'https://lolli-hotel.pages.dev' : hotel.site;
  const diningPage = page === 'menu' ? 'restaurant' : Object.hasOwn(diningPhotos, page) ? page : null;
  const [roomCover] = roomPhotos[page === 'rooms' ? 0 : roomIndex] ?? [];
  const socialPath = diningPage ? `/social-${diningPage}.jpg` : roomCover ? roomSocialPath(roomCover) : '/social.jpg';
  const social = socialOrigin + m.url(socialPath);
  const socialPhoto = diningPage ? experiencePhotos[diningPage][0] : roomCover ?? heroPhotos;
  const socialAlt = escape(m.photoAlt(socialPhoto, socialPhoto.alt[language]));
  const font = language === 'ru' ? '/fonts/cormorant-normal-cyrillic.woff2' : '/fonts/cormorant-normal.woff2';
  const schema = canonical && (breadcrumbs ? breadcrumbSchema(breadcrumbs) : hotelSchema(m, language, meta.description));
  const bodyClass = [
    immersiveDrone && 'drone-home', premiumDrone && 'drone-premium',
    standardDrone && 'drone-standard', sharedHome && 'home-layout', currentDrone && 'drone-mayfair',
  ].filter(Boolean).join(' ');
  const archiveLink = review && premiumDroneHome
    ? `\n          <a href="${droneV1Path + routeFor(language, 'home')}">${escape(premiumLabels[language].v1)}</a>`
    : '';
  const mobileMenu = `<details class="mobile-menu" data-disclosure>
          <summary aria-label="${escape(t.ui.menu)}">${icon('menu')}${icon('close')}${currentDrone ? `<span>${escape(t.ui.menu)}</span>` : ''}</summary>
          <nav aria-label="${escape(t.ui.menu)}">${premiumDrone ? `\n            ${renderDroneSearch(language, r.home)}` : ''}
            ${navigation}${link(r.contact, t.footer.contact)}
            ${currentDrone ? `<button class="mayfair-menu-search" type="button" hidden>${escape(droneSearchLabel(language))}</button>
            ${mayfairComparison(language, comparisons, page)}` : review ? link('#confronto', reviewNavigationLabel(language), 'text-link review-return', 'arrow') : ''}
          </nav>
        </details>`;

  return `<!doctype html>
<html lang="${language}"${proposal ? ` data-theme="${proposal.key}"` : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${escape(review && theme ? `${theme.name} · ${meta.title}` : meta.title)}</title>
  <meta name="description" content="${escape(meta.description)}">
  <meta name="theme-color" content="${premiumDrone || currentDrone ? '#f8f6ef' : theme?.palette[2] ?? '#f8f6ef'}">
  ${canonical ? `<link rel="canonical" href="${canonical}">
  ${languageAlternates(page).map(([code, url]) => `<link rel="alternate" hreflang="${code}" href="${url}">`).join('\n  ')}` : `<meta name="robots" content="${review ? 'noindex, nofollow' : 'noindex'}">`}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(meta.title)}">
  <meta property="og:description" content="${escape(meta.description)}">
  ${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
  <meta property="og:site_name" content="${hotel.name}">
  <meta property="og:locale" content="${ogLocales[language]}">
  ${languages.filter(code => code !== language).map(code => `<meta property="og:locale:alternate" content="${ogLocales[code]}">`).join('\n  ')}
  <meta property="og:image" content="${social}">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${socialAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${social}">
  <meta name="twitter:image:alt" content="${socialAlt}">
  <link rel="icon" href="${m.url('/mark.svg')}" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${m.url('/apple-touch-icon.png')}">
  <link rel="manifest" href="${m.url('/site.webmanifest')}">
  <link rel="preload" href="${m.url(font)}" as="font" type="font/woff2" crossorigin>
  ${language === 'ru' ? '' : `<link rel="preload" href="${m.url('/fonts/dm-sans-regular.woff2')}" as="font" type="font/woff2" crossorigin>`}
  <link rel="stylesheet" href="${m.url('/styles.css')}">
  ${hasBookingForm ? `<link rel="stylesheet" href="${m.url('/booking.css')}">` : ''}
  ${page === 'contact' ? `<link rel="stylesheet" href="${m.url('/enquiry.css')}">
  <script src="${m.url('/enquiry.js')}" defer></script>` : ''}
  ${page === 'home' || isExperience ? `<link rel="stylesheet" href="${m.url('/experiences.css')}">` : ''}
  ${isDetail || page === 'location' ? `<link rel="stylesheet" href="${m.url('/details.css')}">` : ''}
  ${review && !currentDrone ? `<link rel="stylesheet" href="${m.url('/themes/review.css')}">
  <script src="${m.url('/themes/review.js')}" defer></script>` : ''}
  ${themeStyles.map(path => `<link rel="stylesheet" href="${m.url(path)}">`).join('\n  ')}
  ${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>` : ''}
  <script src="${m.url('/site.js')}" defer></script>${premiumDrone || standardDrone ? `\n  <script src="${m.url(dronePremium.searchScript)}" defer></script>` : ''}${standardDrone ? `\n  <script src="${m.url('/themes/drone/standard-interactions.js')}" defer></script>` : ''}${currentDrone ? `\n  <script src="${m.url('/themes/drone/mayfair-navigation.js')}" defer></script>` : ''}
  ${hasBookingForm ? `<script src="${m.url('/booking.js')}" defer></script>` : ''}${(premiumDrone || currentDrone) && hasBookingForm ? `\n  <script src="${m.url(dronePremium.bookingScript)}" defer></script>` : ''}${filmScript ? `\n  <script src="${m.url(filmScript)}" defer></script>` : ''}${premiumDroneHome || (currentDrone && currentHome) ? `\n  <script src="${m.url(dronePremium.chaptersScript)}" defer></script>` : ''}${autoReviews ? `\n  <script src="${m.url(droneAutoReviews.script)}" defer></script>` : currentHome ? `\n  <script src="${m.url(droneProposal.reviewsScript)}" defer></script>` : ''}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}${currentDrone ? ` data-page="${page}"` : ''}>
  <a class="skip" href="#main">${escape(t.ui.skip)}</a>
  ${review && !currentDrone ? renderReviewBar(proposal, comparisons, language) : ''}
  <header class="site-header">
    <div class="wrap header-inner">${currentDrone ? `
      <div class="mayfair-navigation-left">
        ${mobileMenu}
        <nav class="desktop-nav mayfair-quick-links" aria-label="${escape(quickNavigationLabels[language])}">${navigationItems.slice(1, 3).map(navigationLink).join('')}</nav>
      </div>
      ${wordmark(r.home)}
      <div class="header-actions">
        ${renderDroneSearchDisclosure(language, r.home)}
        ${languageMenu}
        ${link(booking, premiumLabels[language].book, 'button header-book', hasBookingForm ? 'down' : 'arrow')}
      </div>` : premiumDrone ? `
      ${mobileMenu}
      <nav class="desktop-nav" aria-label="${escape(t.ui.menu)}">${navigationItems.slice(1, 3).map(navigationLink).join('')}</nav>
      ${languageMenu}
      ${wordmark(r.home)}
      ${link(booking, premiumLabels[language].book, 'button header-book', 'down')}` : `
      ${wordmark(r.home)}
      <nav class="desktop-nav" aria-label="${escape(t.ui.menu)}">${navigation}</nav>
      <div class="header-actions">${standardDrone ? `\n        ${renderDroneSearchDisclosure(language, r.home)}` : ''}
        ${languageMenu}
        ${link(booking, t.booking.action, 'button header-book', hasBookingForm ? 'down' : 'arrow')}
        ${mobileMenu}
      </div>`}
    </div>
  </header>${standardDrone ? `\n  ${standardMobileActions(language, booking)}` : ''}
  <main id="main" tabindex="-1">${breadcrumbs ? `\n  ${breadcrumbNavigation(language, breadcrumbs)}\n  ` : ''}${isDetail ? detailPage(language, m, r, page, localizedPath, detail, { delivery, premiumDrone: premiumDrone || currentDrone, breadcrumbs })
    : page === 'privacy' ? privacyPage(language, context)
    : isExperience ? experiencePage(language, m, r, page, photos, { cover: premiumSolarium ? solarium : undefined, premiumDrone: premiumDrone || currentDrone })
      : currentDrone && currentHome ? mayfairHome(language, m, r) : premiumDroneHome ? premiumHome(language, m, r)
        : panes[page](language, m, r, theme, { archive, premiumDrone, autoReviews, standardDroneHome })}</main>
  <footer id="contact" class="site-footer">
    <div class="wrap">
      <div class="footer-top">${premiumDrone ? `
        <div class="drone-footer-identity">
          ${wordmark(r.home)}
          <p>${escape(t.footer.tagline)}</p>
        </div>
        <div class="drone-footer-stay">
          <h2>${escape(t.booking.heading)}</h2>
          ${link(booking, t.booking.action, 'button drone-footer-book', hasBookingForm ? 'up' : 'arrow')}
        </div>
        <div class="drone-footer-contact">
          <h2>${escape(t.footer.contact)}</h2>
          ${streetAddress(l)}
          <div class="drone-footer-contact-links">
            <a href="tel:${hotel.tel}">${escape(hotel.phone)}</a>
            <a href="mailto:${hotel.email}">${escape(hotel.email)}</a>
            ${page === 'contact' ? '' : link(r.contact, t.footer.contact)}
          </div>
          ${renderSocialLinks(language)}
        </div>` : `
        <div>
          ${wordmark(r.home)}
          <p>${escape(t.footer.tagline)}</p>
          ${renderSocialLinks(language)}
        </div>
        <div>
          <h2>${escape(t.footer.contact)}</h2>
          ${streetAddress(l)}
          <a href="tel:${hotel.tel}">${escape(hotel.phone)}</a>
          <a href="mailto:${hotel.email}">${escape(hotel.email)}</a>
          ${page === 'contact' ? '' : link(r.contact, t.footer.contact)}
        </div>
        <div class="footer-reservation">${currentDrone ? `\n          <h2>${escape(t.booking.heading)}</h2>` : ''}
          ${link(booking, t.booking.action, 'button button-gold')}
        </div>`}
      </div>
      <div class="footer-bottom">
        <p>© ${hotel.name} · ${escape(hotel.legalName)} · P. IVA ${hotel.vat} · CIN ${hotel.cin} · CITR ${hotel.citr}</p>
        <div class="footer-policies">
          <a href="${r.legal}">${escape(detailPages[language].legal.title)}</a>
          <a href="${r.privacy}">${escape(t.footer.privacy)}</a>
          <a href="${r.cookies}">${escape(detailLabels[language].cookies)}</a>${desktopLink ? `\n          <a href="${desktopLink.href}">${escape(desktopLink.label)}</a>` : ''}${archiveLink}
        </div>
      </div>
    </div>
  </footer>
  ${hasGallery ? galleryMarkup(m, language, isExperience ? page : undefined, roomIndex >= 0 ? roomIndex : undefined, photos) : ''}
</body>
</html>`;
}

function sitemap(indexedPages, imagesByPage) {
  const entries = [...indexedPages].map(([route, alternates]) => {
    const alternate = alternates
      .map(([code, url]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${escape(url)}"/>`).join('\n');
    const images = (imagesByPage.get(route) ?? []).map(photo =>
      `\n    <image:image><image:loc>${escape(hotel.site + photo)}</image:loc></image:image>`).join('');
    return `  <url>
    <loc>${escape(hotel.site + route)}</loc>
${alternate}${images}
  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>
`;
}

function productionTheme(key) {
  const theme = [baselineProposal, ...proposals, droneProposal].find(proposal => proposal.key === key);
  if (!theme) throw new Error(`Unknown theme "${key}". Choose base, riviera, liberty, brezza or drone.`);
  return theme;
}

function buildDirectory(review, themeKey) {
  if (review) return reviewOutput;
  return themeKey === baselineProposal.key ? output : join(output, '../dist-themes', themeKey);
}

export async function build({ review = false, themeKey = baselineProposal.key, directory } = {}) {
  const selected = productionTheme(themeKey);
  if (review && selected !== baselineProposal) throw new Error('Review builds always include all themes.');
  const theme = selected === baselineProposal ? undefined : selected;
  directory ??= buildDirectory(review, themeKey);
  await mkdir(directory, { recursive: true });
  const assets = await prepareAssets(new URL('../public/', import.meta.url), directory, { review, theme });
  const m = media(assets);
  const reviewThemes = review ? [
    ...proposals,
    ...(m.has(droneProposal.film.file) && m.has(droneProposal.hero.file) ? [droneProposal] : []),
    baselineProposal,
  ] : [];
  const documents = new Map();
  const indexedPages = new Map();
  const searchIndexes = new Map();
  const searchPrefixes = theme === droneProposal ? [''] : reviewThemes.includes(droneProposal)
    ? [proposalPath(droneProposal, ''), droneV2Path, droneV3Path] : [];
  for (const language of languages) {
    const hotelMedia = media(assets, language);
    const home = routeFor(language, 'home');
    for (const prefix of searchPrefixes) {
      searchIndexes.set(droneSearchIndex(prefix + home), searchEntries(language, prefix));
    }
    for (const proposal of reviewThemes) {
      const archive = { review, reviewThemes, proposal, archive: true };
      const archivedHome = archivePath(proposal, home);
      documents.set(archivedHome, render(language, 'home', m, archive));
      documents.set(archivedHome + '404.html', render(language, 'notFound', m, archive));
    }
    for (const [page, route] of Object.entries(paths[language])) {
      if (review) {
        for (const proposal of reviewThemes) {
          const currentMedia = proposal === droneProposal ? hotelMedia : m;
          documents.set(proposalPath(proposal, route), render(language, page, currentMedia, { review, reviewThemes, proposal }));
          if (proposal === droneProposal) {
            for (const droneVersionPath of droneVersionPaths) {
              const versionMedia = droneVersionPath === droneV1Path ? m : hotelMedia;
              documents.set(droneVersionPath + route, render(language, page, versionMedia, { review, reviewThemes, proposal, droneVersionPath }));
            }
          }
        }
      } else {
        documents.set(route, render(language, page, hotelMedia, { proposal: theme }));
        if (isIndexable(page)) indexedPages.set(route, languageAlternates(page));
      }
    }
    if (review) {
      // Pages uses the nearest 404.html in the path hierarchy.
      for (const proposal of reviewThemes) {
        documents.set(proposalPath(proposal, home) + '404.html', render(language, 'notFound', m, { review, reviewThemes, proposal }));
        if (proposal === droneProposal) {
          for (const droneVersionPath of droneVersionPaths) {
            documents.set(droneVersionPath + home + '404.html', render(language, 'notFound', m, { review, reviewThemes, proposal, droneVersionPath }));
          }
        }
      }
    } else {
      documents.set(home + '404.html', render(language, 'notFound', m, { proposal: theme }));
    }
  }
  if (review) documents.set('/proposte/', renderReview(m, reviewThemes));
  const photoAssets = new Set(Object.keys(assets.photos)
    .filter(path => (path.startsWith('/images/') || path.startsWith('/themes/')) && path !== '/images/sanremo-map.webp')
    .map(path => assets.urls[path]));
  const siteAssets = new Set([...Object.values(assets.urls), ...searchIndexes.keys(), '/api/enquiry']);
  const imagesByPage = await validateSite(documents, siteAssets, review ? 'http://localhost' : hotel.site, {
    indexedPages, review, photoAssets,
  });
  await Promise.all([...documents].map(async ([route, html]) => {
    const filename = join(directory, route, route.endsWith('/') ? 'index.html' : '');
    await mkdir(dirname(filename), { recursive: true });
    await writeFile(filename, html);
  }));
  await Promise.all([...searchIndexes].map(([route, entries]) =>
    writeFile(join(directory, route), JSON.stringify(entries) + '\n')));
  if (review) {
    await writeFile(join(directory, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
  } else {
    await mkdir(join(directory, 'api'), { recursive: true });
    await Promise.all([
      writeFile(join(directory, 'sitemap.xml'), sitemap(indexedPages, imagesByPage)),
      writeFile(join(directory, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${hotel.site}/sitemap.xml\n`),
      writeFile(join(directory, '.htaccess'), apacheRedirects()),
      copyFile(new URL('../server/enquiry.php', import.meta.url), join(directory, 'api/enquiry.php')),
    ]);
  }
  return documents.size;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const review = process.argv.includes('--review');
  const themeKey = process.argv.find(arg => arg.startsWith('--theme='))?.slice('--theme='.length);
  const pages = await build({ review, themeKey });
  console.log(`Generated and validated ${pages} documents in ${buildDirectory(review, themeKey ?? baselineProposal.key)}`);
}
