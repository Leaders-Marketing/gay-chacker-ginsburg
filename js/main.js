(function () {
  'use strict';

  var NAV_BREAKPOINT = 1240;

  var header = document.querySelector('.header');
  var topbar = document.querySelector('.header__topbar');
  var navRow = document.querySelector('.header__nav-row');
  var burger = document.querySelector('.header__burger');
  var nav = document.querySelector('.header__nav');
  var overlay = document.querySelector('.header__overlay');
  var body = document.body;

  function setChromeHeight() {
    var height = 0;
    if (topbar) height += topbar.offsetHeight;
    if (navRow) height += navRow.offsetHeight;
    document.documentElement.style.setProperty(
      '--site-chrome-height',
      height + 'px'
    );
  }

  function isMenuOpen() {
    return body.classList.contains('is-menu-open');
  }

  function syncNavAria() {
    var isMobile = window.innerWidth <= NAV_BREAKPOINT;
    if (!nav) return;
    if (!isMobile) {
      nav.removeAttribute('aria-hidden');
      return;
    }
    nav.setAttribute('aria-hidden', isMenuOpen() ? 'false' : 'true');
  }

  function openMenu() {
    body.classList.add('is-menu-open');
    if (burger) {
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Close menu');
    }
    if (overlay) overlay.setAttribute('aria-hidden', 'false');
    syncNavAria();
  }

  function closeMenu() {
    body.classList.remove('is-menu-open');
    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Open menu');
    }
    if (overlay) overlay.setAttribute('aria-hidden', 'true');
    syncNavAria();
  }

  function toggleMenu() {
    if (isMenuOpen()) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  if (burger) {
    burger.addEventListener('click', function () {
      toggleMenu();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function () {
      closeMenu();
    });
  }

  if (nav) {
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      closeMenu();
    }
  });

  window.addEventListener('resize', function () {
    setChromeHeight();
    if (window.innerWidth > NAV_BREAKPOINT && isMenuOpen()) {
      closeMenu();
    } else {
      syncNavAria();
    }
  });

  var chromeTargets = [topbar, navRow].filter(Boolean);
  if (typeof ResizeObserver !== 'undefined' && chromeTargets.length) {
    var observer = new ResizeObserver(function () {
      setChromeHeight();
    });
    chromeTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  setChromeHeight();
  syncNavAria();
  window.addEventListener('load', setChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(setChromeHeight);
  }

  var contactForm = document.querySelector('.contact__form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
    });
  }
})();
