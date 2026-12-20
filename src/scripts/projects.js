// Project popups + full-screen gallery.
// The popup HTML is already on the page (built by ProjectDialog.astro);
// this script only opens and closes it.

const lock = (on) => document.body.classList.toggle('no-scroll', on);

// ---- 1) Project popups ----
document.querySelectorAll('[data-open-project]').forEach((button) => {
  const dialog = document.getElementById(`project-${button.dataset.openProject}`);
  button.addEventListener('click', () => {
    dialog.showModal();
    lock(true);
  });
});

document.querySelectorAll('dialog.dialog, dialog[data-lightbox]').forEach((dialog) => {
  // Clicking the dark area outside the panel closes it.
  dialog.addEventListener('click', (e) => e.target === dialog && dialog.close());
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());
  // "close" fires however it was closed (button, Esc, backdrop).
  dialog.addEventListener('close', () => lock(!!document.querySelector('dialog[open]')));
});

// ---- 2) Full-screen gallery ----
const lightbox = document.querySelector('[data-lightbox]');
const img = lightbox.querySelector('[data-lb-img]');
const counter = lightbox.querySelector('[data-lb-counter]');
let images = [];
let index = 0;

function show(i) {
  index = (i + images.length) % images.length; // wraps around at both ends
  img.src = images[index].src;
  img.alt = images[index].alt;
  counter.textContent = `${index + 1} / ${images.length}`;
}

document.querySelectorAll('[data-gallery]').forEach((thumb) => {
  thumb.addEventListener('click', () => {
    const group = document.querySelectorAll(`[data-gallery="${thumb.dataset.gallery}"]`);
    images = [...group].map((t) => ({ src: t.dataset.full, alt: t.querySelector('img').alt }));
    lightbox.toggleAttribute('data-single', images.length === 1);
    show(Number(thumb.dataset.index));
    lightbox.showModal();
  });
});

lightbox.querySelector('[data-lb-close]').addEventListener('click', () => lightbox.close());
lightbox.querySelector('[data-lb-prev]').addEventListener('click', () => show(index - 1));
lightbox.querySelector('[data-lb-next]').addEventListener('click', () => show(index + 1));
lightbox.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(index - 1);
  if (e.key === 'ArrowRight') show(index + 1);
});

// Swipe left/right on touch screens.
let startX = 0;
lightbox.addEventListener('touchstart', (e) => (startX = e.touches[0].clientX), { passive: true });
lightbox.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
});
