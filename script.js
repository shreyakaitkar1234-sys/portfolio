// Enables the collapsible mobile menu only when JavaScript is available
document.documentElement.classList.add('js');
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
// Close the menu after choosing a link
nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
});
document.getElementById('year').textContent = new Date().getFullYear();
