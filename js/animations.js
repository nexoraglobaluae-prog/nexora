/**
 * Nexora Global — Premium Motion & Interactive Craft Engine (v10)
 * 1. Smooth multi-page exit/entry transitions (plus bfcache safety)
 * 2. Progressive scroll reveals (.reveal-up & .media-reveal) with sibling stagger
 * 3. Pointer-tracking subtle ambient sheen on .platform-card
 * 4. Gentle desktop-only vertical scroll parallax on [data-parallax] media
 */
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Smooth Page Transitions for Internal Navigation
  function initPageTransitions() {
    if (prefersReduced) return;

    // Clear leaving state on Back/Forward cache restore
    window.addEventListener('pageshow', () => {
      document.body.classList.remove('page-leaving');
    });

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const link = e.target.closest('a[href]');
      if (!link) return;

      const rawHref = link.getAttribute('href') || '';
      if (
        !rawHref ||
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:') ||
        link.hasAttribute('download') ||
        (link.target && link.target !== '_self')
      ) {
        return;
      }

      let dest;
      try {
        dest = new URL(link.href, window.location.href);
      } catch (_) {
        return;
      }

      if (dest.origin !== window.location.origin) return;

      // Skip same-page hash-only jumps
      if (dest.pathname === window.location.pathname && dest.search === window.location.search) {
        return;
      }

      e.preventDefault();
      document.body.classList.add('page-leaving');
      window.setTimeout(() => {
        window.location.href = dest.href;
      }, 210);
    });
  }

  // 3. Progressive Scroll Reveals with Natural Sibling Choreography
  function initReveals() {
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js-anim');
    const targets = document.querySelectorAll('.reveal-up, .media-reveal');
    if (!targets.length) return;

    // Assign subtle staggered delays to grouped siblings inside grids/lists
    const staggerGroups = document.querySelectorAll(
      '.solutions-platform-grid, .showcase-duo-stage, .industries-lead-pair, .industries-index-grid, .why-numbered-list, .amc-spec-list, .swiss-grid-3, .swiss-grid-2, .directory-ledger, .contact-directory'
    );

    staggerGroups.forEach((group) => {
      const children = group.querySelectorAll(':scope > .reveal-up, :scope > .media-reveal');
      children.forEach((child, idx) => {
        if (!child.style.getPropertyValue('--reveal-delay')) {
          const delayMs = Math.min(idx % 6, 5) * 65;
          child.style.setProperty('--reveal-delay', `${delayMs}ms`);
        }
      });
    });

    const isCompactViewport = window.innerWidth <= 768;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      isCompactViewport
        ? { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
        : { threshold: 0.08, rootMargin: '0px 0px -28px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.02 && rect.height > 0) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    // Guarantee full visibility on edge browsers / rapid scroll
    window.setTimeout(() => {
      targets.forEach((el) => el.classList.add('is-visible'));
    }, 2800);
  }

  // 4. Pointer-Tracking Ambient Spotlight on Solution Cards
  function initCardSpotlights() {
    if (prefersReduced || !finePointer) return;

    const cards = document.querySelectorAll('.platform-card');
    if (!cards.length) return;

    cards.forEach((card) => {
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty('--mx', `${x.toFixed(1)}%`);
          card.style.setProperty('--my', `${y.toFixed(1)}%`);
        },
        { passive: true }
      );
    });
  }

  // 5. Gentle Desktop-Only Scroll Parallax for Featured Photography
  function initSubtleParallax() {
    if (prefersReduced) return;

    const items = Array.from(document.querySelectorAll('img[data-parallax]'));
    if (!items.length) return;

    let ticking = false;
    const maxShift = 15; // px in each direction (fits safely within 36px overscan)

    function updateParallax() {
      ticking = false;
      if (window.innerWidth <= 880) {
        items.forEach((img) => img.style.setProperty('--py', '0px'));
        return;
      }

      const vh = window.innerHeight || 1;
      for (let i = 0; i < items.length; i++) {
        const img = items[i];
        const frame = img.parentElement;
        if (!frame) continue;

        const rect = frame.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) continue;

        // Normalized progress from -1 (below viewport) to +1 (above viewport)
        const center = rect.top + rect.height * 0.5;
        const progress = Math.max(-1, Math.min(1, (vh * 0.5 - center) / (vh * 0.65)));
        const shift = progress * maxShift;
        img.style.setProperty('--py', `${shift.toFixed(2)}px`);
      }
    }

    function requestTick() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    }

    updateParallax();
    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPageTransitions();
    initReveals();
    initCardSpotlights();
    initSubtleParallax();
  });
})();
