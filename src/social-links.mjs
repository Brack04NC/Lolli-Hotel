import { hotel } from './hotel.mjs';

const socialLabels = {
  it: 'Profili social e recensioni',
  en: 'Social profiles and reviews',
  fr: 'Réseaux sociaux et avis',
  ru: 'Социальные сети и отзывы',
};

export function renderSocialLinks(language) {
  return `<nav class="footer-socials" aria-label="${socialLabels[language]}">
    ${hotel.socialProfiles.map(({ name, url }) => `<a href="${url}">${name}</a>`).join('\n    ')}
  </nav>`;
}
