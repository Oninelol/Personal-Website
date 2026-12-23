/* ==========================================================================
   Alex Zhong — personal site
   No dependencies. The page works fine with this file missing.
   ========================================================================== */
(function () {
  'use strict';

  /* ── Reveal on scroll ───────────────────────────────────────────────────
     A rAF-throttled sweep, not an IntersectionObserver: a fast scroll or an
     anchor jump can carry an element from below the fold to above it in one
     frame, which an observer never reports — leaving it invisible for good. */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (reduced) {
    targets.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var ticking = false;

    function sweep() {
      ticking = false;
      var line = window.innerHeight * 0.92;
      targets = targets.filter(function (el) {
        if (el.getBoundingClientRect().top < line) {
          el.classList.add('is-in');
          return false;
        }
        return true;
      });
      if (!targets.length) {
        window.removeEventListener('scroll', request);
        window.removeEventListener('resize', request);
      }
    }

    function request() {
      if (!ticking) { ticking = true; requestAnimationFrame(sweep); }
    }

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    window.addEventListener('load', request);
    window.addEventListener('hashchange', request);
    sweep();
    requestAnimationFrame(sweep);
  }

  /* ── Colour scheme ──────────────────────────────────────────────────────
     The initial value is set by an inline script in <head>, before first
     paint; this only handles the switch. */
  var root = document.documentElement;
  var toggle = document.querySelector('[data-theme-toggle]');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') !== 'dark';
      root.setAttribute('data-theme', dark ? 'dark' : 'light');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
      navFade();
    });
  }

  /* ── Nav: fade the right edge only when it really runs off-screen ───────── */
  var nav = document.querySelector('.topbar nav');

  function navFade() {
    if (!nav) return;
    nav.classList.toggle('is-scrollable', nav.scrollWidth - nav.clientWidth > 2);
  }

  navFade();
  window.addEventListener('resize', navFade);
  window.addEventListener('load', navFade);
  // the webfont changes the nav's width when it swaps in
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(navFade);

  /* ── Footer year ────────────────────────────────────────────────────────── */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
