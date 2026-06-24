/*
 * ============================================================
 * RESPONSIVE FRONTEND INTERFACE — script.js
 * Vanilla JavaScript for: Mobile Nav | Dark Mode | Smooth Scroll
 *                         Form Validation | Scroll Effects | Counters
 * ============================================================
 */

/* ─── UTILITY: DOM HELPERS ─────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ─── 1. MOBILE NAVIGATION ─────────────────────────────────── */
(function initMobileNav() {
  const hamburger   = $('#hamburger');
  const mobileNav   = $('#mobile-nav');
  const mobileLinks = $$('.mobile-nav-link');
  const body        = document.body;
  let isOpen = false;

  /**
   * Toggle mobile navigation menu open / closed.
   * Updates aria-expanded, CSS classes, and body scroll lock.
   */
  function toggleNav() {
    isOpen = !isOpen;
    hamburger.classList.toggle('active', isOpen);
    mobileNav.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    // Prevent background scroll when nav is open
    body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeNav() {
    if (!isOpen) return;
    isOpen = false;
    hamburger.classList.remove('active');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleNav);

  // Close on any mobile link click
  mobileLinks.forEach(link => link.addEventListener('click', closeNav));

  // Close when clicking outside
  document.addEventListener('click', e => {
    if (isOpen && !mobileNav.contains(e.target) && !hamburger.contains(e.target)) {
      closeNav();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen) closeNav();
  });
})();

/* ─── 2. DARK / LIGHT MODE TOGGLE ──────────────────────────── */
(function initThemeToggle() {
  const toggleBtn = $('#theme-toggle');
  const html      = document.documentElement;
  const DARK_KEY  = 'rfi-dark-mode';

  // Icons for each mode
  const ICON_DARK  = '🌙';
  const ICON_LIGHT = '☀️';

  // Restore saved preference (or system default)
  const savedTheme    = localStorage.getItem(DARK_KEY);
  const prefersDark   = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark        = savedTheme ? savedTheme === 'dark' : prefersDark;

  /**
   * Apply a theme ('dark' | 'light') and persist to localStorage.
   */
  function applyTheme(dark) {
    html.classList.toggle('dark-mode', dark);
    toggleBtn.textContent = dark ? ICON_LIGHT : ICON_DARK;
    toggleBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    localStorage.setItem(DARK_KEY, dark ? 'dark' : 'light');
  }

  applyTheme(isDark);

  toggleBtn.addEventListener('click', () => {
    applyTheme(!html.classList.contains('dark-mode'));
  });
})();

/* ─── 3. HEADER SCROLL EFFECTS & ACTIVE NAV LINKS ──────────── */
(function initScrollEffects() {
  const header    = $('#header');
  const scrollTop = $('#scroll-top');
  const navLinks  = $$('.nav-link');
  const sections  = $$('section[id]');

  function onScroll() {
    const scrollY = window.scrollY;

    // Add shadow to header when scrolled
    header.classList.toggle('scrolled', scrollY > 20);

    // Show / hide scroll-to-top button
    if (scrollTop) {
      scrollTop.classList.toggle('visible', scrollY > 400);
    }

    // Highlight the active nav link based on viewport position
    let currentId = '';
    sections.forEach(section => {
      const offsetTop = section.offsetTop - 100;
      if (scrollY >= offsetTop) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  // Throttle scroll handler for performance
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => { onScroll(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });

  onScroll(); // Run once on load
})();

/* ─── 4. SMOOTH SCROLL FOR ANCHOR LINKS ────────────────────── */
(function initSmoothScroll() {
  // Already handled by CSS `scroll-behavior: smooth`, but we add
  // offset compensation here for the fixed header.
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;

    const targetId = link.getAttribute('href');
    if (targetId === '#') return; // Skip empty hashes

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const headerHeight = document.getElementById('header').offsetHeight;
    const targetTop    = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  });
})();

/* ─── 5. SCROLL-TO-TOP BUTTON ───────────────────────────────── */
(function initScrollTop() {
  const btn = $('#scroll-top');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ─── 6. INTERSECTION OBSERVER — REVEAL ANIMATIONS ─────────── */
(function initRevealAnimations() {
  const revealEls = $$('.reveal, .reveal-left, .reveal-right');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
})();

/* ─── 7. ANIMATED COUNTER (HERO STATS) ─────────────────────── */
(function initCounters() {
  const counters = $$('[data-count]');
  if (!counters.length) return;

  /**
   * Animate a number from 0 to its target over ~1.5 seconds.
   * Supports optional suffix (e.g., '+', '%', 'k').
   * Adds 'popped' CSS class at completion for the counterPop flash.
   */
  function animateCounter(el) {
    const target  = parseFloat(el.dataset.count);
    const suffix  = el.dataset.suffix || '';
    const isFloat = target % 1 !== 0;
    const duration = 1500;
    const start   = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased    = 1 - Math.pow(1 - progress, 3);
      const value    = target * eased;
      el.textContent = (isFloat ? value.toFixed(1) : Math.round(value)) + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        // Trigger counterPop flash at end
        el.classList.add('popped');
        setTimeout(() => el.classList.remove('popped'), 450);
      }
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ─── 8. CONTACT FORM VALIDATION ───────────────────────────── */
(function initFormValidation() {
  const form = $('#contact-form');
  if (!form) return;

  /**
   * Validation rules: each field's validators.
   * Returns null if valid, or an error string if invalid.
   */
  const validators = {
    'name': value => {
      if (!value.trim()) return 'Full name is required.';
      if (value.trim().length < 2) return 'Name must be at least 2 characters.';
      return null;
    },
    'email': value => {
      if (!value.trim()) return 'Email address is required.';
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRe.test(value.trim())) return 'Please enter a valid email address.';
      return null;
    },
    'subject': value => {
      if (!value.trim()) return 'Subject is required.';
      if (value.trim().length < 4) return 'Subject must be at least 4 characters.';
      return null;
    },
    'message': value => {
      if (!value.trim()) return 'Message is required.';
      if (value.trim().length < 20) return 'Message must be at least 20 characters.';
      return null;
    }
  };

  /**
   * Show or clear an error message for a form group.
   */
  function setFieldState(input, errorMsg) {
    const group    = input.closest('.form-group');
    const errorEl  = group?.querySelector('.form-error');
    const isError  = Boolean(errorMsg);

    input.classList.toggle('error',   isError);
    input.classList.toggle('success', !isError && input.value.trim() !== '');

    if (errorEl) {
      errorEl.textContent = errorMsg || '';
      errorEl.classList.toggle('visible', isError);
    }
    input.setAttribute('aria-invalid', String(isError));
  }

  /**
   * Validate a single field and return whether it's valid.
   */
  function validateField(input) {
    const rule   = validators[input.name];
    if (!rule) return true;
    const error  = rule(input.value);
    setFieldState(input, error);
    return !error;
  }

  // Real-time validation on blur (touch the field and leave)
  $$('.form-control', form).forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    // Re-validate on input after first touch
    input.addEventListener('input', () => {
      if (input.classList.contains('error') || input.classList.contains('success')) {
        validateField(input);
      }
    });
  });

  /**
   * Handle form submission.
   */
  form.addEventListener('submit', async e => {
    e.preventDefault();

    // Validate all fields
    const inputs  = $$('.form-control', form);
    let   isValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) isValid = false;
    });

    if (!isValid) {
      // Focus the first invalid input
      const firstError = form.querySelector('.form-control.error');
      firstError?.focus();
      return;
    }

    // Simulate async form submission
    const submitBtn = form.querySelector('.btn-submit');
    submitBtn.disabled    = true;
    submitBtn.textContent = '⏳ Sending…';

    await new Promise(resolve => setTimeout(resolve, 1500));

    submitBtn.disabled    = false;
    submitBtn.textContent = '✉️ Send Message';

    // Reset form and show success toast
    form.reset();
    inputs.forEach(input => {
      input.classList.remove('error', 'success');
      const errorEl = input.closest('.form-group')?.querySelector('.form-error');
      if (errorEl) { errorEl.textContent = ''; errorEl.classList.remove('visible'); }
    });

    showToast('✅', 'Message sent!', "Thank you, we'll get back to you soon.");
  });

  /**
   * Display a toast notification.
   * @param {string} icon  - Emoji icon
   * @param {string} title - Bold title text
   * @param {string} desc  - Secondary text
   */
  function showToast(icon, title, desc) {
    const toast = $('#toast');
    if (!toast) return;

    toast.innerHTML = `
      <span class="toast-icon" aria-hidden="true">${icon}</span>
      <div>
        <strong style="display:block;font-family:var(--ff-heading);font-size:var(--fs-sm);color:var(--clr-heading)">${title}</strong>
        <span style="font-size:var(--fs-xs);color:var(--clr-body)">${desc}</span>
      </div>`;

    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4500);
  }
})();

/* ─── 9. FEATURE CARD TILT EFFECT ──────────────────────────── */
(function initTiltEffect() {
  const cards = $$('.feature-card');
  const MAX_TILT = 6; // degrees

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left; // mouse X within card
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const rotateY = ((x - cx) / cx) * MAX_TILT;
      const rotateX = -((y - cy) / cy) * MAX_TILT;

      card.style.transform     = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
      card.style.transition    = 'transform 0.1s linear';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.4s ease, box-shadow 0.3s ease, border-color 0.3s ease';
    });
  });
})();

/* ─── 10. ACTIVE SECTION HIGHLIGHT IN MOBILE NAV ───────────── */
(function syncMobileNavLinks() {
  const mobileLinks = $$('.mobile-nav-link');

  // Use the same scroll logic as desktop nav
  const sections = $$('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    let currentId = '';
    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 120) currentId = section.id;
    });

    mobileLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.style.color = href === `#${currentId}` ? 'var(--clr-mocha)' : '';
    });
  }, { passive: true });
})();

/* ─── 11. TESTIMONIALS AUTO-SCROLL (mobile only) ─────────────
   A lightweight horizontal scroll-snap carousel for mobile.
   On desktop the grid handles layout naturally.
   ──────────────────────────────────────────────────────────── */
(function initTestimonialHint() {
  // Provide a subtle "drag-to-scroll" hint animation on the
  // testimonials section on mobile (scroll indicator dot)
  // The CSS already has grid layout; this is a non-essential UX hint.
  // Left intentionally minimal to keep JS lightweight.
})();

/* ─── 12. KEYBOARD NAVIGATION TRAP FOR MOBILE NAV ──────────── */
(function initFocusTrap() {
  const mobileNav = $('#mobile-nav');
  if (!mobileNav) return;

  document.addEventListener('keydown', e => {
    if (!mobileNav.classList.contains('open')) return;
    if (e.key !== 'Tab') return;

    const focusable = $$('a, button, [tabindex]:not([tabindex="-1"])', mobileNav);
    if (!focusable.length) return;

    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();
