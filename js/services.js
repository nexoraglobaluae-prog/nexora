document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab-btn[data-tab]');
  const sections = document.querySelectorAll('.services-category-section');
  const catalogTop = document.getElementById('services-catalog');

  function switchTab(tabId, shouldScroll) {
    if (!tabId) return;

    const activeTab = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
    const activeSection = document.getElementById(`services-${tabId}`);
    if (!activeTab || !activeSection) return;

    tabs.forEach((t) => {
      const isMatch = t === activeTab;
      t.classList.toggle('active', isMatch);
      t.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    sections.forEach((s) => {
      const isMatch = s === activeSection;
      s.classList.toggle('active', isMatch);
      if (isMatch) {
        s.querySelectorAll('.reveal-up, .media-reveal').forEach((el) => el.classList.add('is-visible'));
      }
    });

    if (shouldScroll && catalogTop) {
      const y = catalogTop.getBoundingClientRect().top + window.scrollY - 140;
      if (window.scrollY > y + 80) {
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const tabId = tab.getAttribute('data-tab');
      switchTab(tabId, true);

      const url = new URL(window.location);
      url.searchParams.set('tab', tabId);
      window.history.pushState({}, '', url);
    });
  });

  const urlParams = new URLSearchParams(window.location.search);
  const initialTab = urlParams.get('tab');
  const validTabs = ['av', 'elv', 'ict', 'automation', 'security', 'specialized'];

  switchTab(validTabs.includes(initialTab) ? initialTab : 'av', false);
});
