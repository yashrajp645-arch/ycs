/* ============================================
   YCS SOLUTIONS — Main JavaScript
   ============================================ */

(function () {
  'use strict';

  // --- Constants ---
  const WHATSAPP_NUMBER = '917355275047';
  const WHATSAPP_DEFAULT_MSG = 'Hello YCS Solutions, I want assistance regarding NGO registration/compliance. Please share the details and process.';

  // --- Utility: Generate WhatsApp URL ---
  function whatsappURL(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message || WHATSAPP_DEFAULT_MSG)}`;
  }

  // --- Mobile Menu Toggle ---
  function initMobileMenu() {
    const toggle = document.querySelector('.mobile-toggle');
    const nav = document.querySelector('.nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      nav.classList.toggle('active');
      document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        nav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Sticky Header ---
  function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = scrollY;
    }, { passive: true });
  }

  // --- Smooth Scroll for Anchor Links ---
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // --- Scroll Reveal Animations ---
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(el => observer.observe(el));
  }

  // --- FAQ Accordion ---
  function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!question || !answer) return;

      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close all
        faqItems.forEach(i => {
          i.classList.remove('active');
          const a = i.querySelector('.faq-answer');
          if (a) a.style.maxHeight = null;
        });

        // Open clicked if not already active
        if (!isActive) {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  // --- Enquiry Form ---
  function initForm() {
    const form = document.getElementById('enquiry-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      const name = form.querySelector('[name="name"]');
      const mobile = form.querySelector('[name="mobile"]');
      const email = form.querySelector('[name="email"]');

      if (name && !name.value.trim()) {
        name.focus();
        return;
      }
      if (mobile && !mobile.value.trim()) {
        mobile.focus();
        return;
      }

      // Show success message
      const formContent = form.querySelector('.form-fields');
      const successMsg = form.querySelector('.form-success');
      if (formContent && successMsg) {
        formContent.style.display = 'none';
        successMsg.classList.add('active');
      }

      // In production, submit to backend here
      console.log('Form submitted:', new FormData(form));
    });
  }

  // --- WhatsApp Links ---
  function initWhatsAppLinks() {
    document.querySelectorAll('[data-whatsapp]').forEach(el => {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        const msg = this.dataset.whatsapp || WHATSAPP_DEFAULT_MSG;
        window.open(whatsappURL(msg), '_blank');
      });
    });

    // Floating WhatsApp button
    const floatWA = document.querySelector('.float-btn-whatsapp');
    if (floatWA) {
      floatWA.addEventListener('click', (e) => {
        e.preventDefault();
        window.open(whatsappURL(), '_blank');
      });
    }
  }

  // --- Active Nav Link Highlighting ---
  function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${entry.target.id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: '-80px 0px -50% 0px'
    });

    sections.forEach(section => observer.observe(section));
  }

  // --- Service Page Form Pre-select ---
  function initServicePreSelect() {
    const urlParams = new URLSearchParams(window.location.search);
    const service = urlParams.get('service');
    if (service) {
      const serviceSelect = document.querySelector('[name="service"]');
      if (serviceSelect) {
        const option = serviceSelect.querySelector(`option[value="${service}"]`);
        if (option) {
          serviceSelect.value = service;
        }
      }
    }
  }

  // --- Counter Animation ---
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count);
          const duration = 2000;
          const start = 0;
          const increment = target / (duration / 16);
          let current = start;

          const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(counter);
            }
            el.textContent = Math.round(current);
          }, 16);

          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => observer.observe(el));
  }

  // --- Initialize Everything ---
  function init() {
    initMobileMenu();
    initStickyHeader();
    initSmoothScroll();
    initScrollReveal();
    initFAQ();
    initForm();
    initWhatsAppLinks();
    initActiveNav();
    initServicePreSelect();
    initCounters();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
