// Closes the small-screen menu after a link is chosen, on Escape, or on a tap elsewhere.
document.addEventListener('click', (event) => {
  const menu = document.querySelector('.menu[open]');
  if (menu && (!menu.contains(event.target) || event.target.closest('a'))) menu.open = false;
});
document.addEventListener('keydown', (event) => {
  const menu = document.querySelector('.menu[open]');
  if (menu && event.key === 'Escape') {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
