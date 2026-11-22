/* zzlltt · 共用交互：顶栏状态、滚动入场、截图灯箱 */
(function () {
  'use strict';

  /* 顶栏滚动时出现分隔线 */
  var head = document.querySelector('[data-head]');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 滚动入场 */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 灯箱 */
  var box = document.getElementById('lightbox');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (box && triggers.length) {
    var img = box.querySelector('img');
    var cap = box.querySelector('.lightbox-cap');
    var closeBtn = box.querySelector('.lightbox-close');
    var lastFocus = null;

    var open = function (trigger) {
      var source = trigger.querySelector('img');
      var full = trigger.getAttribute('data-full') || (source && source.getAttribute('src'));
      if (!full) return;
      lastFocus = document.activeElement;
      img.src = full;
      img.alt = (source && source.getAttribute('alt')) || '';
      var caption = trigger.getAttribute('data-caption') || '';
      cap.textContent = caption;
      cap.hidden = !caption;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    };

    var close = function () {
      box.hidden = true;
      img.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        open(trigger);
      });
    });

    closeBtn.addEventListener('click', close);
    box.addEventListener('click', function (event) {
      if (event.target === box) close();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !box.hidden) close();
    });
  }

  /* 年份 */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
