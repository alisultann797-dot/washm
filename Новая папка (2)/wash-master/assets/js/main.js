/* ============================================
   WASH-MASTER.KZ — общий JS
   ============================================ */
(function () {
  'use strict';

  /* ---------- Мобильное меню ---------- */
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    var closeMenu = function () {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeMenu();
    });

    // Закрыть по клику вне меню
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && e.target !== toggle) {
        closeMenu();
      }
    });

    // Закрыть по Esc и вернуть фокус на кнопку меню
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* ---------- События для будущей аналитики (GA4 / Google Ads) ----------
     Как только на сайт будет подключён Google Tag Manager, эти события
     уже готовы к использованию: клик по телефону, клик по WhatsApp,
     клик «Вызвать мастера». Пока просто пишем в dataLayer, если он есть,
     ничего не ломаем если его нет. */
  function pushEvent(eventName, extra) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: eventName }, extra || {}));
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (!link) return;
    var href = link.getAttribute('href') || '';

    if (href.indexOf('tel:') === 0) {
      pushEvent('click_call', { link_url: href });
    } else if (href.indexOf('wa.me') !== -1 || href.indexOf('whatsapp') !== -1) {
      pushEvent('click_whatsapp', { link_url: href });
    } else if (link.hasAttribute('data-cta-master')) {
      pushEvent('click_call_master', { link_url: href });
    }
  });
})();
