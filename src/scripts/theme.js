// Light/dark mode. The saved choice is applied in <head> (BaseLayout) before paint;
// this file handles clicks and hides the switch when it would cover something.
const toggle = document.querySelector('[data-theme-toggle]');
const root = document.documentElement;

toggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// Hide the switch while the footer is visible (it would sit on top of it)...
const footer = document.querySelector('[data-footer]');
let footerVisible = false;
new IntersectionObserver(([entry]) => {
  footerVisible = entry.isIntersecting;
  update();
}).observe(footer);

// ...or while a popup / the phone menu has locked the page.
new MutationObserver(update).observe(document.body, { attributes: true, attributeFilter: ['class'] });

function update() {
  toggle.classList.toggle('is-hidden', footerVisible || document.body.classList.contains('no-scroll'));
}
