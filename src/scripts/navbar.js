// Navbar behaviour: compact-on-scroll (wide screens) and the phone menu.
const header = document.querySelector('[data-navbar]');
const toggle = header.querySelector('[data-menu-toggle]');
const backdrop = header.querySelector('[data-menu-backdrop]');

// 1) Shrink to "Available for work" when scrolling down, grow back when scrolling up.
let lastY = window.scrollY;
window.addEventListener(
  'scroll',
  () => {
    const y = window.scrollY;
    header.classList.toggle('is-compact', y > 100 && y > lastY);
    lastY = Math.max(y, 0);
  },
  { passive: true },
);

// 2) Phone menu open / close.
function setMenu(open) {
  header.classList.toggle('is-open', open);
  document.body.classList.toggle('no-scroll', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
backdrop.addEventListener('click', () => setMenu(false));
header.querySelectorAll('[data-menu] a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
// If the screen gets wide (rotate a tablet), close the phone menu.
matchMedia('(min-width: 861px)').addEventListener('change', (e) => e.matches && setMenu(false));
