const menuButton = document.getElementById('menu-button');
const closeButton = document.getElementById('close-button');
const mobileMenu = document.getElementById('mobile-menu');

menuButton.addEventListener('click', () => {
  mobileMenu.classList.remove('translate-x-full');
});

closeButton.addEventListener('click', () => {
  mobileMenu.classList.add('translate-x-full');
});

document.getElementById('scroll-down-btn')?.addEventListener('click', function () {
  // Scroll to the next section smoothly
  const nextSection = document.querySelector('main section:nth-of-type(2)');
  if (nextSection) {
    nextSection.scrollIntoView({ behavior: 'smooth' });
  }
});