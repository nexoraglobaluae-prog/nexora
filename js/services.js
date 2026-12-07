document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab-btn');
  const sections = document.querySelectorAll('.services-category-section');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function switchTab(tabId) {
    if (!tabId) return;

    tabs.forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    sections.forEach(s => s.classList.remove('active'));

    const activeTab = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    const activeSection = document.getElementById(`services-${tabId}`);

    if (activeTab && activeSection) {
      activeTab.classList.add('active');
      activeTab.setAttribute('aria-selected', 'true');
      activeSection.classList.add('active');

      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }

      if (!prefersReducedMotion && typeof gsap !== 'undefined') {
        const cardsToAnimate = activeSection.querySelectorAll('.reveal-card, .av-solution-item, .ict-solution-row');
        gsap.fromTo(
          cardsToAnimate,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, stagger: 0.05, duration: 0.5, ease: 'power3.out', overwrite: 'auto', clearProps: 'transform' }
        );
      }
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabId = tab.getAttribute('data-tab');
      switchTab(tabId);

      const url = new URL(window.location);
      url.searchParams.set('tab', tabId);
      window.history.pushState({}, '', url);
    });
  });

  const urlParams = new URLSearchParams(window.location.search);
  const initialTab = urlParams.get('tab');

  if (initialTab && ['av', 'elv', 'ict', 'automation', 'security', 'specialized'].includes(initialTab)) {
    switchTab(initialTab);
  } else {
    switchTab('av');
  }
});
