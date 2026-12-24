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
      skySync();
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

  /* ── Starfield ──────────────────────────────────────────────────────────
     The CSS tiles are the baseline and the fallback. This takes over so that
     a star can carry its own speed, twinkle phase and trail instead of being
     frozen into a repeating image. If it never runs — no canvas, reduced
     motion, this file missing — the tiles stay and the sky is simply still.

     Every star travels the same way, a little left and a little down, between
     0.18 and 0.46 CSS px/s depending on how near it reads. Trails point
     straight back along that heading, so a star always sits at the leading
     tip of its own. Motion is integrated from the frame delta rather than
     read off a clock, so pausing costs nothing and resuming never lurches. */
  var SKY = {
    dx: -0.961, dy: 0.276,     // one shared heading, normalised
    slow: 0.18, fast: 0.46,    // CSS px per second, by apparent nearness
    twinkleShare: 0.12,
    // a trail is only offered to a star with brightness to spare: hung off a
    // 0.16-alpha star it lands under the perceptual floor and is wasted work.
    // Roughly 62% of stars clear the bar, so 0.12 of those is ~7% overall.
    trailShare: 0.12,
    trailMinAlpha: 0.32,
    trailSeconds: 9,           // length = speed x this, so slower stars trail shorter
    trailMin: 2, trailMax: 4.5,
    density: 190,              // stars per megapixel
    densityNarrow: 120,        // ... and fewer where the screen is small
    narrowAt: 700,
    maxStars: 420,
    pad: 6                     // wrap margin, so nothing pops in at an edge
  };

  var skyCanvas = document.querySelector('canvas.sky');
  var skyCtx = null;
  var stars = [];
  var skyW = 0, skyH = 0, skyRaf = 0, skyLast = null, skyOn = false;

  function skyRange(a, b) { return a + Math.random() * (b - a); }

  function skyStar() {
    // about one in seven reads as near: larger and brighter. The rest stay
    // tiny and dim, which is what keeps the field quiet.
    var near = Math.random() < 0.15;
    var r = near ? skyRange(1, 1.7) : skyRange(0.45, 1);
    var depth = (r - 0.45) / 1.25;
    var s = {
      x: Math.random() * (skyW + SKY.pad * 2) - SKY.pad,
      y: Math.random() * (skyH + SKY.pad * 2) - SKY.pad,
      r: r,
      a: near ? skyRange(0.4, 0.79) : skyRange(0.16, 0.52),
      spd: SKY.slow + depth * (SKY.fast - SKY.slow),
      trail: 0, period: 0, phase: 0
    };
    if (s.a >= SKY.trailMinAlpha && Math.random() < SKY.trailShare) {
      s.trail = Math.max(SKY.trailMin, Math.min(SKY.trailMax, s.spd * SKY.trailSeconds));
    }
    if (Math.random() < SKY.twinkleShare) {
      s.period = skyRange(6, 12);
      s.phase = Math.random() * Math.PI * 2;
    }
    return s;
  }

  function skyWrap(s) {
    var p = SKY.pad, fw = skyW + p * 2, fh = skyH + p * 2;
    s.x = ((s.x + p) % fw + fw) % fw - p;
    s.y = ((s.y + p) % fh + fh) % fh - p;
  }

  function skyFit() {
    if (!skyCtx) return;
    var w = skyCanvas.clientWidth, h = skyCanvas.clientHeight;
    if (!w || !h) return;                  // hidden in light mode; refit on the way back
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    skyW = w; skyH = h;
    skyCanvas.width = Math.round(w * dpr);
    skyCanvas.height = Math.round(h * dpr);
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // top up or trim rather than rebuild: regenerating on every resize tick
    // would reshuffle the whole sky while someone drags a window edge
    var want = Math.max(24, Math.min(SKY.maxStars, Math.round(
      (w * h) / 1e6 * (w < SKY.narrowAt ? SKY.densityNarrow : SKY.density)
    )));
    while (stars.length < want) stars.push(skyStar());
    if (stars.length > want) stars.length = want;
    for (var i = 0; i < stars.length; i++) skyWrap(stars[i]);
  }

  function skyDraw(now) {
    skyRaf = 0;
    if (!skyOn) return;

    var dt = skyLast === null ? 0 : (now - skyLast) / 1000;
    skyLast = now;
    if (dt > 0.1) dt = 0.1;                // a long frame must not teleport the sky

    var t = now / 1000;
    skyCtx.clearRect(0, 0, skyW, skyH);

    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      s.x += SKY.dx * s.spd * dt;
      s.y += SKY.dy * s.spd * dt;
      skyWrap(s);

      var a = s.a;
      if (s.period) {
        // a slow breath between 55% and 100% of its own brightness:
        // never a blink, never all the way out
        a *= 1 - 0.45 * (0.5 - 0.5 * Math.cos(t / s.period * Math.PI * 2 + s.phase));
      }

      if (s.trail) {
        // Four steps back along the heading, each fainter than the last: the
        // cheap way to fade a short line to nothing, with no gradient object
        // built per star per frame. The tail starts just inside the star's
        // own edge rather than at its centre — measured from the centre, most
        // of the length hides under the disc and only a stub shows.
        // NB: not named `root` — a var here would hoist and shadow the
        // module-level `root` (document.documentElement) for this whole
        // function, and the js-sky handover at the bottom would throw
        var n = 4, tailFrom = s.r * 0.7, seg = s.trail / n;
        skyCtx.lineWidth = Math.max(0.6, s.r * 0.8);
        for (var k = 0; k < n; k++) {
          var d0 = tailFrom + seg * k, d1 = tailFrom + seg * (k + 1);
          skyCtx.strokeStyle = 'rgba(214,228,250,' + (a * 0.55 * (1 - k / n)).toFixed(3) + ')';
          skyCtx.beginPath();
          skyCtx.moveTo(s.x - SKY.dx * d0, s.y - SKY.dy * d0);
          skyCtx.lineTo(s.x - SKY.dx * d1, s.y - SKY.dy * d1);
          skyCtx.stroke();
        }
      }

      skyCtx.fillStyle = 'rgba(214,228,250,' + a.toFixed(3) + ')';
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fill();
    }

    // only now blank the CSS tiles: if drawing had failed we would still
    // have the static sky rather than no sky at all
    root.classList.add('js-sky');
    if (skyOn && !skyRaf) skyRaf = requestAnimationFrame(skyDraw);
  }

  function skySync() {
    if (!skyCtx) return;
    if (document.hidden || root.getAttribute('data-theme') !== 'dark') {
      skyOn = false;
      if (skyRaf) { cancelAnimationFrame(skyRaf); skyRaf = 0; }
      return;
    }
    skyFit();
    if (!skyOn) {
      skyOn = true;
      skyLast = null;                      // first frame after a pause moves nothing
      if (!skyRaf) skyRaf = requestAnimationFrame(skyDraw);
    }
  }

  if (skyCanvas && !reduced && skyCanvas.getContext) {
    skyCtx = skyCanvas.getContext('2d');
    if (skyCtx) {
      skyFit();
      window.addEventListener('resize', skyFit);
      document.addEventListener('visibilitychange', skySync);
      skySync();
    }
  }

  /* ── Footer year ────────────────────────────────────────────────────────── */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
