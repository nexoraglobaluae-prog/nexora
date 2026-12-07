/**
 * Nexora Global — Centralized Site Configuration
 * ------------------------------------------------------------
 * Single source of truth for contact details, WhatsApp link,
 * and social media destinations across all pages.
 *
 * NOTE:
 * - Phone / WhatsApp (+971 50 756 2756) is CONFIRMED.
 * - Email, Address, and Social Media URLs below are TEMPORARY
 *   DEMO PLACEHOLDERS. Update them here once finalized and
 *   every page will reflect the changes automatically.
 */

window.NEXORA_SITE_CONFIG = {
  brandName: 'Nexora Global',

  contact: {
    // CONFIRMED phone & WhatsApp number
    phoneDisplay: '+971 50 756 2756',
    phoneHref: 'tel:+971507562756',
    whatsappHref: 'https://wa.me/971507562756',
    whatsappLabel: 'WhatsApp Us',

    // DEMO PLACEHOLDER — replace before production launch
    email: 'info@nexoraglobal.example',
    emailHref: 'mailto:info@nexoraglobal.example',
    isEmailDemo: true,

    // DEMO PLACEHOLDER — replace before production launch
    address: 'Office 000, Business Centre, Business Bay, Dubai, United Arab Emirates.',
    isAddressDemo: true
  },

  // DEMO PLACEHOLDER SOCIAL LINKS — replace with live profile URLs later
  socials: {
    linkedin: {
      label: 'LinkedIn',
      href: '#linkedin-demo',
      isDemo: true
    },
    instagram: {
      label: 'Instagram',
      href: '#instagram-demo',
      isDemo: true
    },
    facebook: {
      label: 'Facebook',
      href: '#facebook-demo',
      isDemo: true
    },
    x: {
      label: 'X (Twitter)',
      href: '#x-demo',
      isDemo: true
    },
    youtube: {
      label: 'YouTube',
      href: '#youtube-demo',
      isDemo: true
    }
  }
};
