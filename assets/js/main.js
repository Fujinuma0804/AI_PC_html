const menuButton = document.getElementById('menu-button');
const closeButton = document.getElementById('close-button');
const mobileMenu = document.getElementById('mobile-menu');

menuButton.addEventListener('click', () => {
  mobileMenu.classList.remove('translate-x-full');
});

closeButton.addEventListener('click', () => {
  mobileMenu.classList.add('translate-x-full');
});