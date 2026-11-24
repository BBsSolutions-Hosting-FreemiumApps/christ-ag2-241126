/**
 * Christenen in Nederland — Lichte, foutloze vanilla JavaScript
 * Bevat: mobiele navigatie, foto-lightbox ("Klik op de foto"),
 * categoriefilter voor berichten, tijdlijn-sectie-indicator,
 * formulierbevestiging en scroll-naar-boven knop.
 */
(function () {
  'use strict';

  /* 1. Mobiel hoofdmenu */
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('#site-nav');

  if (menuToggle && siteNav) {
    const closeMenu = function () {
      menuToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    };

    menuToggle.addEventListener('click', function () {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      siteNav.classList.toggle('is-open', !isExpanded);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && siteNav.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  /* 2. Scroll naar boven */
  const scrollTopBtn = document.querySelector('.scroll-top');
  if (scrollTopBtn) {
    const updateScrollBtn = function () {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 480);
    };

    window.addEventListener('scroll', updateScrollBtn, { passive: true });
    updateScrollBtn();

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 3. Lightbox voor "Klik op de foto" (Storytellers diptiek) */
  const lightboxTriggers = document.querySelectorAll('[data-lightbox]');
  const lightbox = document.querySelector('#photo-lightbox');

  if (lightboxTriggers.length > 0 && lightbox && typeof lightbox.showModal === 'function') {
    const lightboxImg = lightbox.querySelector('.lightbox__img');
    const lightboxClose = lightbox.querySelector('.lightbox__close');

    lightboxTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        const href = trigger.getAttribute('href');
        const img = trigger.querySelector('img');
        if (!href || !lightboxImg) return;

        event.preventDefault();
        lightboxImg.src = href;
        lightboxImg.alt = img ? img.alt : '';
        lightbox.showModal();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', function () {
        lightbox.close();
      });
    }

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox || event.target.classList.contains('lightbox__inner')) {
        lightbox.close();
      }
    });
  }

  /* 4. Categoriefilter op Berichtenpagina */
  const filterButtons = document.querySelectorAll('[data-filter]');
  const journalItems = document.querySelectorAll('[data-categories]');

  if (filterButtons.length > 0 && journalItems.length > 0) {
    const applyFilter = function (category) {
      filterButtons.forEach(function (btn) {
        const active = btn.getAttribute('data-filter') === category;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      journalItems.forEach(function (item) {
        const cats = (item.getAttribute('data-categories') || '').split(',');
        const show = category === 'all' || cats.indexOf(category) !== -1;
        item.hidden = !show;
      });
    };

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const category = btn.getAttribute('data-filter') || 'all';
        applyFilter(category);
      });
    });

    const hash = window.location.hash.replace('#', '');
    if (hash && document.querySelector('[data-filter="' + hash + '"]')) {
      applyFilter(hash);
    }
  }

  /* 5. Actieve tijdperk-markering op Claude Timeline */
  const eraLinks = document.querySelectorAll('.era-subnav__link');
  const eraBlocks = document.querySelectorAll('.era-block[id]');

  if (eraLinks.length > 0 && eraBlocks.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          eraLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-22% 0px -65% 0px', threshold: 0 }
    );

    eraBlocks.forEach(function (block) {
      observer.observe(block);
    });
  }

  /* 6. Vriendelijke formulierafhandeling op statische GitHub Pages omgeving */
  const forms = document.querySelectorAll('[data-static-form]');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const statusBox = form.querySelector('.form-status');
      if (statusBox) {
        statusBox.hidden = false;
      }
      form.reset();
    });
  });
})();
