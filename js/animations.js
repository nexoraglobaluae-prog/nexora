/**
 * Nexora Global — Restrained Architectural Scroll Reveals
 * Uses native IntersectionObserver with full reduced-motion support.
 */
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('js-anim');

  document.addEventListener('DOMContentLoaded', () => {
    const targets = document.querySelectorAll('.reveal-up');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    // Failsafe guarantee: never leave any content hidden
    setTimeout(() => {
      targets.forEach((el) => el.classList.add('is-visible'));
    }, 3500);
  });
})();
