document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.tab-btn[data-tab]');
  const sections = document.querySelectorAll('.services-category-section');
  const catalogTop = document.getElementById('services-catalog');
  const tabsBar = document.querySelector('.services-tabs-bar');
  const tabList = document.querySelector('.services-tab-list');
  const header = document.querySelector('.site-header');

  function updateTabScrollFades() {
    if (!tabsBar || !tabList) return;
    const maxScroll = tabList.scrollWidth - tabList.clientWidth;
    if (maxScroll <= 4) {
      tabsBar.classList.remove('has-scroll-left', 'has-scroll-right');
      return;
    }
    tabsBar.classList.toggle('has-scroll-left', tabList.scrollLeft > 8);
    tabsBar.classList.toggle('has-scroll-right', tabList.scrollLeft < maxScroll - 8);
  }

  function centerActiveTab(activeTab, smooth) {
    if (!tabList || !activeTab) return;
    if (tabList.scrollWidth <= tabList.clientWidth + 2) return;
    const listRect = tabList.getBoundingClientRect();
    const tabRect = activeTab.getBoundingClientRect();
    const targetLeft =
      tabList.scrollLeft + (tabRect.left - listRect.left) - (tabList.clientWidth - tabRect.width) / 2;
    tabList.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: smooth ? 'smooth' : 'auto'
    });
    window.setTimeout(updateTabScrollFades, smooth ? 320 : 50);
  }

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

    centerActiveTab(activeTab, Boolean(shouldScroll));

    if (shouldScroll && catalogTop) {
      const headerHeight = header ? header.offsetHeight : 68;
      const tabsHeight = tabsBar ? tabsBar.offsetHeight : 54;
      const y = catalogTop.getBoundingClientRect().top + window.scrollY - (headerHeight + tabsHeight + 16);
      if (window.scrollY > y + 60) {
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  }

  if (tabList) {
    tabList.addEventListener('scroll', updateTabScrollFades, { passive: true });
    window.addEventListener('resize', updateTabScrollFades, { passive: true });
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
  updateTabScrollFades();
});
