/* ═══════════════════════════════════════════════════════════════════════════
   ELISHA STREET FOOD — Main JS
   Nav, mobile menu, card tilt, smooth scroll, misc
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Mobile Navigation ──────────────────────────────────────────────────── */
  function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.contains('open');

      if (!isOpen) {
        /* Open */
        hamburger.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        navLinks.classList.add('open');
        document.body.style.overflow = 'hidden';
      } else {
        /* Close */
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    /* Close on any nav link click */
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    /* Close on outside click */
    document.addEventListener('click', (e) => {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    /* Close on Escape */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Smooth anchor scroll ───────────────────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        const navHeight = document.getElementById('navbar')?.offsetHeight || 70;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ── 3D Card Tilt (custom — no library dependency) ─────────────────────── */
  function initCardTilt() {
    /* Skip on touch-primary devices */
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const cards = document.querySelectorAll('.menu-card');

    cards.forEach((card) => {
      let animating = false;
      let targetRotX = 0, targetRotY = 0;
      let currentRotX = 0, currentRotY = 0;

      function lerp(a, b, t) { return a + (b - a) * t; }

      function applyTransform() {
        if (!animating) return;
        currentRotX = lerp(currentRotX, targetRotX, 0.12);
        currentRotY = lerp(currentRotY, targetRotY, 0.12);

        card.style.transform =
          `perspective(900px) rotateX(${currentRotX}deg) rotateY(${currentRotY}deg) scale3d(1.03, 1.03, 1.03)`;

        requestAnimationFrame(applyTransform);
      }

      card.addEventListener('mouseenter', () => {
        animating = true;
        applyTransform();
      });

      card.addEventListener('mousemove', (e) => {
        const rect   = card.getBoundingClientRect();
        const cx     = rect.left + rect.width  / 2;
        const cy     = rect.top  + rect.height / 2;
        const dx     = (e.clientX - cx) / (rect.width  / 2);
        const dy     = (e.clientY - cy) / (rect.height / 2);

        targetRotY   =  dx * 10;
        targetRotX   = -dy * 8;
      });

      card.addEventListener('mouseleave', () => {
        targetRotX = 0;
        targetRotY = 0;

        /* Smoothly reset */
        function reset() {
          currentRotX = lerp(currentRotX, 0, 0.1);
          currentRotY = lerp(currentRotY, 0, 0.1);
          card.style.transform =
            `perspective(900px) rotateX(${currentRotX}deg) rotateY(${currentRotY}deg) scale3d(1, 1, 1)`;

          if (Math.abs(currentRotX) > 0.05 || Math.abs(currentRotY) > 0.05) {
            requestAnimationFrame(reset);
          } else {
            card.style.transform = '';
            animating = false;
          }
        }

        requestAnimationFrame(reset);
      });
    });
  }

  /* ── Hero scroll indicator hide ─────────────────────────────────────────── */
  function initScrollHint() {
    const hint = document.querySelector('.hero-scroll-hint');
    if (!hint) return;

    const hide = () => {
      if (window.scrollY > 120) {
        hint.style.opacity = '0';
        hint.style.transition = 'opacity 0.4s';
      }
    };

    window.addEventListener('scroll', hide, { passive: true });
  }

  /* ── Cursor glow effect (subtle, desktop only) ──────────────────────────── */
  function initCursorGlow() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 320px;
      height: 320px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      background: radial-gradient(circle, rgba(196,112,58,0.1) 0%, transparent 70%);
      transform: translate(-50%, -50%);
      transition: opacity 0.4s;
      opacity: 0;
      mix-blend-mode: screen;
    `;
    document.body.appendChild(glow);

    let mx = 0, my = 0, gx = 0, gy = 0;
    let visible = false;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        glow.style.opacity = '1';
        visible = true;
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
      visible = false;
    });

    function updateGlow() {
      gx += (mx - gx) * 0.08;
      gy += (my - gy) * 0.08;
      glow.style.left = gx + 'px';
      glow.style.top  = gy + 'px';
      requestAnimationFrame(updateGlow);
    }

    updateGlow();
  }

  /* ── Active nav link on scroll ───────────────────────────────────────────── */
  function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    if (!sections.length || !navLinks.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const href = link.getAttribute('href').replace('#', '');
            link.classList.toggle('active', href === id);
          });
        }
      });
    }, { threshold: 0.35 });

    sections.forEach((sec) => io.observe(sec));
  }

  /* ── Section parallax strip ─────────────────────────────────────────────── */
  function initIntroStrip() {
    const strip = document.getElementById('intro-strip');
    if (!strip) return;

    /* Simple floating animation on the strip items */
    const items = strip.querySelectorAll('.strip-item');
    items.forEach((item, i) => {
      item.style.animation = `itemFloat ${2.5 + i * 0.3}s ease-in-out infinite alternate`;
      item.style.animationDelay = `${i * 0.2}s`;
    });

    /* Inject the keyframes once */
    if (!document.getElementById('strip-anim')) {
      const style = document.createElement('style');
      style.id = 'strip-anim';
      style.textContent = `
        @keyframes itemFloat {
          from { transform: translateY(0px); }
          to   { transform: translateY(-5px); }
        }
      `;
      document.head.appendChild(style);
    }
  }

  /* ── Hover glow on social links ─────────────────────────────────────────── */
  function initSocialHover() {
    document.querySelectorAll('.footer-socials a').forEach((a) => {
      a.addEventListener('mouseenter', () => {
        a.style.transform = 'translateY(-3px)';
        a.style.transition = 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1)';
      });
      a.addEventListener('mouseleave', () => {
        a.style.transform = '';
      });
    });
  }

  /* ── Init ───────────────────────────────────────────────────────────────── */
  function init() {
    initMobileNav();
    initSmoothScroll();
    initCardTilt();
    initScrollHint();
    initCursorGlow();
    initActiveNavLink();
    initIntroStrip();
    initSocialHover();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
