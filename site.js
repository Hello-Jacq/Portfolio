const menuButton = document.querySelector('#menu-button');
const navigation = document.querySelector('#primary-nav');
const mobileLayout = window.matchMedia('(max-width: 47.99rem)');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.hidden = mobileLayout.matches;
}

function updateLayout() {
  menuButton.hidden = !mobileLayout.matches;
  closeMenu();
}

menuButton.addEventListener('click', () => {
  navigation.hidden = !navigation.hidden;
  menuButton.setAttribute('aria-expanded', String(!navigation.hidden));
});

navigation.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (mobileLayout.matches && link) {
    closeMenu();
    const section = document.querySelector(link.hash);
    section.tabIndex = -1;
    section.focus();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileLayout.matches && !navigation.hidden) {
    closeMenu();
    menuButton.focus();
  }
});

mobileLayout.addEventListener('change', updateLayout);
updateLayout();
