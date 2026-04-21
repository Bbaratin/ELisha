/* ═══════════════════════════════════════════════════════════════════════════
   ELISHA — GSAP ScrollTrigger Animations
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  function initAnimations() {
    if (typeof gsap === 'undefined') {
      console.warn('GSAP not loaded');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    /* ── Hero entrance sequence ─────────────────────────────────────────────── */
    const heroTL = gsap.timeline({ delay: 0.25, defaults: { ease: 'power3.out' } });

    heroTL
      .to('.hero-hebrew', {
        opacity: 1,
        y: 0,
        duration: 0.9,
      })
      .to('.hero-title', {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'power4.out',
      }, '-=0.5')
      .to('.hero-tagline', {
        opacity: 1,
        duration: 0.8,
      }, '-=0.4')
      .to('.hero-content .btn', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'back.out(1.4)',
      }, '-=0.3')
      .to('.hero-scroll-hint', {
        opacity: 1,
        duration: 1,
        ease: 'power1.inOut',
      }, '-=0.2');

    /* ── Intro strip — marquee-style entry ─────────────────────────────────── */
    gsap.from('.strip-item', {
      scrollTrigger: {
        trigger: '#intro-strip',
        start: 'top 90%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 18,
      stagger: 0.12,
      duration: 0.6,
      ease: 'power2.out',
    });

    /* ── Menu section header ────────────────────────────────────────────────── */
    gsap.from('#menu .section-header > *', {
      scrollTrigger: {
        trigger: '#menu .section-header',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
      y: 45,
      opacity: 0,
      stagger: 0.14,
      duration: 0.85,
      ease: 'power3.out',
    });

    /* ── Menu cards — staggered reveal ─────────────────────────────────────── */
    gsap.to('.menu-card', {
      scrollTrigger: {
        trigger: '.menu-grid',
        start: 'top 78%',
        toggleActions: 'play none none none',
      },
      opacity: 1,
      y: 0,
      stagger: { amount: 0.7, from: 'start' },
      duration: 0.8,
      ease: 'power3.out',
    });

    /* ── Story section ─────────────────────────────────────────────────────── */
    gsap.from('.story-text > *', {
      scrollTrigger: {
        trigger: '#story',
        start: 'top 72%',
        toggleActions: 'play none none none',
      },
      x: -55,
      opacity: 0,
      stagger: 0.15,
      duration: 0.95,
      ease: 'power3.out',
    });

    gsap.from('.story-visual', {
      scrollTrigger: {
        trigger: '#story',
        start: 'top 72%',
        toggleActions: 'play none none none',
      },
      x: 55,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      delay: 0.1,
    });

    /* ── Signature section ─────────────────────────────────────────────────── */
    gsap.from('.signature-label', {
      scrollTrigger: {
        trigger: '#signature',
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 20,
      duration: 0.7,
      ease: 'power2.out',
    });

    gsap.from('.signature-title', {
      scrollTrigger: {
        trigger: '#signature',
        start: 'top 72%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 50,
      duration: 1.0,
      ease: 'power4.out',
      delay: 0.1,
    });

    gsap.from(['.signature-sub', '.signature-body'], {
      scrollTrigger: {
        trigger: '#signature',
        start: 'top 68%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 30,
      stagger: 0.18,
      duration: 0.85,
      ease: 'power3.out',
      delay: 0.2,
    });

    gsap.from('.sig-fact', {
      scrollTrigger: {
        trigger: '.signature-facts',
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 25,
      scale: 0.92,
      stagger: 0.15,
      duration: 0.75,
      ease: 'back.out(1.5)',
    });

    /* Parallax on signature background text */
    gsap.to('.signature-bg-text', {
      scrollTrigger: {
        trigger: '#signature',
        start: 'top bottom',
        end:   'bottom top',
        scrub: 1.5,
      },
      x: '-8%',
    });

    /* ── Location section ──────────────────────────────────────────────────── */
    gsap.from('#location .section-header > *', {
      scrollTrigger: {
        trigger: '#location .section-header',
        start: 'top 82%',
        toggleActions: 'play none none none',
      },
      y: 40,
      opacity: 0,
      stagger: 0.14,
      duration: 0.85,
      ease: 'power3.out',
    });

    gsap.from('.location-map', {
      scrollTrigger: {
        trigger: '.location-inner',
        start: 'top 78%',
        toggleActions: 'play none none none',
      },
      x: -50,
      opacity: 0,
      duration: 1.0,
      ease: 'power3.out',
    });

    gsap.from('.info-block', {
      scrollTrigger: {
        trigger: '.location-inner',
        start: 'top 78%',
        toggleActions: 'play none none none',
      },
      x: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 0.9,
      ease: 'power3.out',
    });

    /* ── Footer brand reveal ───────────────────────────────────────────────── */
    gsap.from('.footer-top > *', {
      scrollTrigger: {
        trigger: '#footer',
        start: 'top 88%',
        toggleActions: 'play none none none',
      },
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.75,
      ease: 'power2.out',
    });

    /* ── Hero canvas fades on scroll ────────────────────────────────────────── */
    gsap.to('#hero-canvas', {
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end:   'bottom top',
        scrub: true,
      },
      opacity: 0,
    });

    /* ── Subtle hero content parallax ──────────────────────────────────────── */
    gsap.to('.hero-content', {
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end:   'bottom top',
        scrub: 1,
      },
      y: -80,
    });

    /* ── Signature section — parallax depth ────────────────────────────────── */
    gsap.to('.signature-inner', {
      scrollTrigger: {
        trigger: '#signature',
        start: 'top bottom',
        end:   'bottom top',
        scrub: 0.8,
      },
      y: -30,
    });

    /* ── Nav scroll state ───────────────────────────────────────────────────── */
    ScrollTrigger.create({
      start: 60,
      onUpdate(self) {
        const nav = document.getElementById('navbar');
        if (nav) {
          nav.classList.toggle('scrolled', self.scroll() > 60);
        }
      },
    });
  }

  /* ── Boot ───────────────────────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimations);
  } else {
    initAnimations();
  }

})();
