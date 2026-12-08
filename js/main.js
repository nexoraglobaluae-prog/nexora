document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js-ready');

  // 1. Hydrate centralized contact & social configuration from js/site-config.js
  const config = window.NEXORA_SITE_CONFIG;
  if (config) {
    document.querySelectorAll('[data-site-phone]').forEach(el => {
      el.textContent = config.contact.phoneDisplay;
      if (el.tagName === 'A') el.setAttribute('href', config.contact.phoneHref);
    });

    document.querySelectorAll('[data-site-whatsapp]').forEach(el => {
      el.setAttribute('href', config.contact.whatsappHref);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    });

    document.querySelectorAll('[data-site-email]').forEach(el => {
      el.textContent = config.contact.email;
      if (el.tagName === 'A') el.setAttribute('href', config.contact.emailHref);
    });

    document.querySelectorAll('[data-site-address]').forEach(el => {
      el.textContent = config.contact.address;
    });

    document.querySelectorAll('[data-site-social]').forEach(el => {
      const key = el.getAttribute('data-site-social');
      const social = config.socials && config.socials[key];
      if (social) {
        el.setAttribute('href', social.href);
        el.setAttribute('aria-label', `${social.label} (Demo Link)`);
      }
    });
  }

  // 2. Sticky Global Header State
  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('scrolled', window.scrollY > 32);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  // 3. Mobile Full-Screen Editorial Navigation Drawer
  const navToggle = document.querySelector('.nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');

  function setDrawer(open) {
    if (!navToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle('active', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.documentElement.classList.toggle('nav-open', open);
    document.body.classList.toggle('nav-open', open);

    const bars = navToggle.querySelectorAll('span');
    if (bars.length === 2) {
      if (open) {
        bars[0].style.transform = 'translateY(3.75px) rotate(45deg)';
        bars[1].style.transform = 'translateY(-3.75px) rotate(-45deg)';
      } else {
        bars[0].style.transform = 'none';
        bars[1].style.transform = 'none';
      }
    }
  }

  if (navToggle && mobileDrawer) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', () => {
      setDrawer(!mobileDrawer.classList.contains('active'));
    });

    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
        setDrawer(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 880 && mobileDrawer.classList.contains('active')) {
        setDrawer(false);
      }
    }, { passive: true });
  }

  // 4. Active Page Indicator (Desktop & Mobile)
  const path = window.location.pathname;
  const page = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === page) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // 5. Homepage Interactive Solutions Sticky Stage Switcher
  const indexRows = document.querySelectorAll('.solution-index-row[data-stage-target]');
  const stageImages = document.querySelectorAll('.stage-image[data-stage-id]');
  const stageCaptionTitle = document.getElementById('stage-caption-title');
  const stageCaptionNum = document.getElementById('stage-caption-num');

  if (indexRows.length > 0 && stageImages.length > 0) {
    const activateStage = (row) => {
      const target = row.getAttribute('data-stage-target');
      const title = row.getAttribute('data-stage-title');
      const num = row.getAttribute('data-stage-num');

      indexRows.forEach(r => r.classList.toggle('is-active', r === row));
      stageImages.forEach(img => {
        img.classList.toggle('is-active', img.getAttribute('data-stage-id') === target);
      });
      if (stageCaptionTitle && title) stageCaptionTitle.textContent = title;
      if (stageCaptionNum && num) stageCaptionNum.textContent = num;
    };

    indexRows.forEach(row => {
      row.addEventListener('mouseenter', () => activateStage(row));
      row.addEventListener('focusin', () => activateStage(row));
    });
  }

  // 6. Hero Scroll Cue
  const scrollCue = document.querySelector('.hero-scroll-anchor, .hero-scroll-cue');
  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const target = document.querySelector('#solutions, main .section, main .band');
      if (target) {
        const offset = header ? header.offsetHeight : 68;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: 'smooth'
        });
      }
    });
  }

  // 7. Dynamic Footer Copyright Year
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // 8. Honest Contact Form Behaviour (Backend Integration Pending)
  const contactForm = document.getElementById('nexora-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const statusBox = document.getElementById('contact-form-status');
      const phoneDisplay = config ? config.contact.phoneDisplay : '+971 50 756 2756';
      const phoneHref = config ? config.contact.phoneHref : 'tel:+971507562756';
      const whatsappHref = config ? config.contact.whatsappHref : 'https://wa.me/971507562756';

      if (statusBox) {
        statusBox.hidden = false;
        statusBox.innerHTML = `
          <div class="form-status-title">Online Submission Pending Backend Integration</div>
          <p class="form-status-text">
            Your enquiry details were validated, however this form is not yet connected to a live email server.
            For immediate assistance, please call <a href="${phoneHref}">${phoneDisplay}</a> or
            <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
          </p>
        `;
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  // 9. Interactive Full-Bleed Image Cards (Mobile Tap, Keyboard & Accessibility)
  const revealCards = Array.from(document.querySelectorAll('[data-reveal-card]'));
  if (revealCards.length > 0) {
    const fineHoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const setCardExpanded = (card, expanded) => {
      const toggle = card.querySelector('.card-reveal-toggle');

      if (expanded && card.parentElement) {
        card.parentElement.querySelectorAll('[data-reveal-card].is-expanded').forEach((sibling) => {
          if (sibling !== card) {
            sibling.classList.remove('is-expanded');
            const sibToggle = sibling.querySelector('.card-reveal-toggle');
            if (sibToggle) sibToggle.setAttribute('aria-expanded', 'false');
          }
        });
      }

      card.classList.toggle('is-expanded', expanded);
      if (toggle) {
        toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      }
    };

    revealCards.forEach((card) => {
      let lastPointerType = '';

      card.addEventListener(
        'pointerdown',
        (e) => {
          lastPointerType = e.pointerType || '';
        },
        { passive: true }
      );

      card.addEventListener('click', (e) => {
        const link = e.target.closest('a[href]');
        if (link) {
          // Allow CTA links to navigate independently once visible
          return;
        }

        const toggleBtn = e.target.closest('.card-reveal-toggle');
        if (toggleBtn) {
          e.preventDefault();
          e.stopPropagation();
          setCardExpanded(card, !card.classList.contains('is-expanded'));
          return;
        }

        const isTouchLike =
          lastPointerType === 'touch' ||
          lastPointerType === 'pen' ||
          !fineHoverQuery.matches;

        if (isTouchLike) {
          setCardExpanded(card, !card.classList.contains('is-expanded'));
        }
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && card.classList.contains('is-expanded')) {
          setCardExpanded(card, false);
          const toggle = card.querySelector('.card-reveal-toggle');
          if (toggle) toggle.focus();
        }
      });
    });

    // Clear touch-expanded state cleanly if switching to a hover-capable desktop pointer
    if (typeof fineHoverQuery.addEventListener === 'function') {
      fineHoverQuery.addEventListener('change', (e) => {
        if (e.matches) {
          revealCards.forEach((card) => setCardExpanded(card, false));
        }
      });
    }
  }
});
