document.addEventListener('DOMContentLoaded', () => {
  // 1. Hydrate centralized contact & social configuration across the page
  const config = window.NEXORA_SITE_CONFIG;
  if (config) {
    document.querySelectorAll('[data-site-phone]').forEach(el => {
      el.textContent = config.contact.phoneDisplay;
      if (el.tagName === 'A') el.setAttribute('href', config.contact.phoneHref);
    });

    document.querySelectorAll('[data-site-phone-link]').forEach(el => {
      el.setAttribute('href', config.contact.phoneHref);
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

  // 2. Mobile Nav Toggle Menu
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  function setMenuState(isOpen) {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle('active', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    const lines = navToggle.querySelectorAll('.hamburger-line');
    if (lines.length === 3) {
      if (isOpen) {
        lines[0].style.transform = 'translateY(6.5px) rotate(45deg)';
        lines[1].style.opacity = '0';
        lines[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
      } else {
        lines[0].style.transform = 'none';
        lines[1].style.opacity = '1';
        lines[2].style.transform = 'none';
      }
    }
  }

  if (navToggle && navMenu) {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.addEventListener('click', () => {
      setMenuState(!navMenu.classList.contains('active'));
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        setMenuState(false);
      }
    });
  }

  // 3. Header scroll state
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // 4. Highlight active navigation link based on current page filename
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageName || ((pageName === '' || pageName === '/') && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // 5. Dynamic copyright year in Footer
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // 6. Contact Form Handler (Transparently indicates backend integration is pending)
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
            For immediate assistance, please reach us directly by phone at
            <a href="${phoneHref}">${phoneDisplay}</a> or
            <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
          </p>
        `;
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  // 7. Smooth scroll helper for hero scroll indicator
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const targetSection = document.querySelector('.section');
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 76,
          behavior: 'smooth'
        });
      }
    });
  }
});
