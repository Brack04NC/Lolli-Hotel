const menuSearchButton = document.querySelector('.mayfair-menu-search');
const searchDisclosure = document.querySelector('.standard-search');
const searchInput = searchDisclosure?.querySelector('input[type="search"]');

if (menuSearchButton && searchInput) {
  const navigationMenu = menuSearchButton.closest('details');
  menuSearchButton.hidden = false;

  menuSearchButton.addEventListener('click', event => {
    // The global disclosure handler closes panels when the click occurs outside them.
    event.stopPropagation();
    navigationMenu.open = false;
    searchDisclosure.open = true;
    searchInput.focus({ preventScroll: true });
  });
}
