/**
 * Nexora Global — Premium Motion & Interactive Craft Engine (v10)
 * 1. Delicate flowing architectural wireframe mesh-wave (Hero canvas)
 * 2. Smooth multi-page exit/entry transitions (plus bfcache safety)
 * 3. Progressive scroll reveals (.reveal-up & .media-reveal) with sibling stagger
 * 4. Pointer-tracking subtle ambient sheen on .platform-card
 * 5. Gentle desktop-only vertical scroll parallax on [data-parallax] media
 */
(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 1. Delicate Flowing Wireframe Mesh-Wave in Hero
  function initHeroMeshWave() {
    const canvas = document.getElementById('hero-mesh-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;

    function resize() {
      const parent = canvas.parentElement || document.body;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Pause animation when hero scrolls offscreen to stay ultra-lightweight
    if ('IntersectionObserver' in window) {
      const visObs = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible && !prefersReduced && !rafId) {
            rafId = requestAnimationFrame(loop);
          }
        },
        { threshold: 0 }
      );
      visObs.observe(canvas);
    }

    let numStrands = 30;
    let cols = 78;

    function updateDensity() {
      const isMobile = width <= 640;
      numStrands = isMobile ? 22 : 30;
      cols = isMobile ? 44 : 78;
    }

    updateDensity();
    window.addEventListener('resize', updateDensity, { passive: true });

    function computePoint(u, v, tSec) {
      const isPortrait = height > width * 1.15;
      const x = -width * 0.08 + u * (width * 1.16);
      const baseSlope = isPortrait
        ? height * (0.76 - u * 0.28)
        : height * (0.86 - u * 0.44);
      const wave1 = Math.sin(u * Math.PI * 2.15 - tSec * 0.3) * (height * (isPortrait ? 0.055 : 0.082));
      const wave2 = Math.cos(u * Math.PI * 1.35 + tSec * 0.19) * (height * (isPortrait ? 0.028 : 0.04));
      const twist = Math.sin(u * Math.PI * 1.9 + tSec * 0.16 + v * 1.35);
      const ribbonSpread = height * ((isPortrait ? 0.11 : 0.145) + 0.045 * Math.sin(u * Math.PI * 1.5 - tSec * 0.13));
      const offsetY = (v - 0.5) * ribbonSpread * (0.55 + 0.65 * Math.abs(twist));
      const shearX = Math.sin(u * Math.PI * 2.0 + v * 2.2 + tSec * 0.2) * (isPortrait ? 8 : 14);

      return {
        x: x + shearX,
        y: baseSlope + wave1 + wave2 + offsetY
      };
    }

    function drawFrame(nowMs) {
      const tSec = nowMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      const grid = new Array(numStrands);
      for (let s = 0; s < numStrands; s++) {
        const v = s / (numStrands - 1);
        const row = new Array(cols + 1);
        for (let c = 0; c <= cols; c++) {
          const u = c / cols;
          row[c] = computePoint(u, v, tSec);
        }
        grid[s] = row;
      }

      // Delicate transverse wireframe contours
      ctx.lineWidth = 0.55;
      for (let c = 2; c < cols; c += 3) {
        const u = c / cols;
        const edgeFade = Math.sin(u * Math.PI);
        const alpha = 0.046 * edgeFade;
        ctx.strokeStyle = `rgba(143, 117, 245, ${alpha.toFixed(4)})`;
        ctx.beginPath();
        ctx.moveTo(grid[0][c].x, grid[0][c].y);
        for (let s = 1; s < numStrands; s++) {
          ctx.lineTo(grid[s][c].x, grid[s][c].y);
        }
        ctx.stroke();
      }

      // Flowing longitudinal silk-mesh strands (Nexora Purple to Cobalt Blue)
      for (let s = 0; s < numStrands; s++) {
        const v = s / (numStrands - 1);
        const centerWeight = 1 - Math.abs(v - 0.5) * 1.45;
        const alpha = Math.max(0.035, 0.17 * centerWeight);

        const r = Math.round(148 * (1 - v) + 58 * v);
        const g = Math.round(124 * (1 - v) + 114 * v);
        const b = Math.round(246 * (1 - v) + 214 * v);

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
        grad.addColorStop(0.18, `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(4)})`);
        grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${(alpha * 1.15).toFixed(4)})`);
        grad.addColorStop(0.86, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.85).toFixed(4)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = s % 6 === 0 ? 0.9 : 0.65;
        ctx.beginPath();
        ctx.moveTo(grid[s][0].x, grid[s][0].y);
        for (let c = 1; c <= cols; c++) {
          ctx.lineTo(grid[s][c].x, grid[s][c].y);
        }
        ctx.stroke();
      }
    }

    function loop(nowMs) {
      if (!isVisible) {
        rafId = null;
        return;
      }
      drawFrame(nowMs);
      rafId = requestAnimationFrame(loop);
    }

    if (prefersReduced) {
      drawFrame(1200);
    } else {
      rafId = requestAnimationFrame(loop);
    }
  }

  // 2. Smooth Page Transitions for Internal Navigation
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
    initHeroMeshWave();
    initPageTransitions();
    initReveals();
    initCardSpotlights();
    initSubtleParallax();
  });
})();
