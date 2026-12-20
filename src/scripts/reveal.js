// Scroll reveal: when an element with data-reveal enters the screen,
// add the "in-view" class. The fade-up animation itself is plain CSS (global.css).
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target); // animate once, then stop watching
      }
    }
  },
  { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
);

document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
