/* Family Connect – Download Website
   Vanilla JavaScript only. No backend, no tracking, no external libraries. */

(function () {
  'use strict';

  /* ------------------------------------------------------------------
     CONFIGURATION
     Replace the support email with your real address before publishing.
     The site never invents an address; this value is the only place to change it.
     ------------------------------------------------------------------ */
  var SUPPORT_EMAIL = 'your-email@example.com';
  var SUPPORT_SUBJECT = 'Family Connect support';

  /* ------------------------------------------------------------------
     Support email links (any element with data-support-email)
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-support-email]').forEach(function (el) {
    el.setAttribute('href', 'mailto:' + SUPPORT_EMAIL + '?subject=' + encodeURIComponent(SUPPORT_SUBJECT));
  });

  /* ------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav-links');

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    // Close the menu after choosing a link.
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    // Close with Escape and return focus to the toggle.
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    // Clean up the open state when the layout becomes desktop-wide.
    var desktop = window.matchMedia('(min-width: 860px)');
    var resetOnDesktop = function (mq) { if (mq.matches) setMenu(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', resetOnDesktop);
    else if (desktop.addListener) desktop.addListener(resetOnDesktop);
  }

  // Close the menu when tapping outside it.
  document.addEventListener('click', function (event) {
    if (!header || !toggle) return;
    if (toggle.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) {
      setMenu(false);
    }
  });

  /* ------------------------------------------------------------------
     Sticky header shadow once the page scrolls
     ------------------------------------------------------------------ */
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------
     Highlight the current section in the navigation
     ------------------------------------------------------------------ */
  var sectionLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  if ('IntersectionObserver' in window && sectionLinks.length) {
    var linkFor = {};
    sectionLinks.forEach(function (a) { linkFor[a.getAttribute('href').slice(1)] = a; });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        sectionLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
        if (linkFor[id]) linkFor[id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(linkFor).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ------------------------------------------------------------------
     Screenshot gallery: buttons scroll the track by one card width
     ------------------------------------------------------------------ */
  var track = document.querySelector('[data-gallery]');
  var prevBtn = document.querySelector('[data-gallery-prev]');
  var nextBtn = document.querySelector('[data-gallery-next]');

  if (track && prevBtn && nextBtn) {
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Position of a card inside the scrollable track (scroll coordinates).
    var cardPosition = function (card) {
      return card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    };

    // Move to the next or previous card, aligned to the left edge of the track.
    var scrollByCard = function (direction) {
      var cards = Array.prototype.slice.call(track.querySelectorAll(".shot"));
      if (!cards.length) return;
      var current = track.scrollLeft;
      var target = 0;
      if (direction > 0) {
        var next = cards.find(function (c) { return cardPosition(c) > current + 8; });
        target = next ? cardPosition(next) - 4 : track.scrollWidth;
      } else {
        var prev = cards.filter(function (c) { return cardPosition(c) < current - 8; }).pop();
        target = prev ? cardPosition(prev) - 4 : 0;
      }
      track.scrollTo({ left: target, behavior: reduceMotion ? "auto" : "smooth" });
    };

    var updateButtons = function () {
      var max = track.scrollWidth - track.clientWidth - 2;
      prevBtn.disabled = track.scrollLeft <= 2;
      nextBtn.disabled = track.scrollLeft >= max;
    };

    prevBtn.addEventListener('click', function () { scrollByCard(-1); });
    nextBtn.addEventListener('click', function () { scrollByCard(1); });
    track.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);

    // Keyboard support when the track itself has focus.
    track.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') { event.preventDefault(); scrollByCard(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); scrollByCard(-1); }
    });

    updateButtons();
  }
})();
