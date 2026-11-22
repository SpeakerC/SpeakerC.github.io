/* zzlltt · 交互：顶栏、入场、练法切换、灯箱、轻微视差 */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 顶栏分隔线 */
  var nav = document.querySelector('[data-nav]');
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 6);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 滚动入场 */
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
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* 五种练法切换 */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-mode]'));
  var shotImg = document.getElementById('modeShot');
  var capTitle = document.getElementById('modeCapTitle');
  var capText = document.getElementById('modeCapText');
  var capIdx = document.getElementById('modeCapIdx');

  if (tabs.length && shotImg) {
    var swap = function (tab, focus) {
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        t.tabIndex = t === tab ? 0 : -1;
      });
      var src = tab.getAttribute('data-src');
      var alt = tab.getAttribute('data-alt') || '';
      var caption = tab.getAttribute('data-caption') || '';
      var idx = tab.getAttribute('data-idx') || '';
      if (shotImg.getAttribute('src') === src) return;

      var finish = function () {
        shotImg.src = src;
        shotImg.alt = alt;
        shotImg.classList.remove('is-fading');
      };
      if (reduce) { finish(); } else {
        shotImg.classList.add('is-fading');
        window.setTimeout(finish, 180);
      }
      if (capTitle) capTitle.textContent = tab.getAttribute('data-title') || tab.textContent;
      if (capText) capText.textContent = caption;
      if (capIdx) capIdx.textContent = idx;
      if (focus) tab.focus();
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { swap(tab, false); });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (event.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) {
          event.preventDefault();
          swap(next, true);
        }
      });
    });
  }

  /* 轻微视差 */
  var art = document.querySelector('[data-parallax]');
  if (art && !reduce) {
    var ticking = false;
    var move = function () {
      ticking = false;
      if (window.innerWidth <= 1080) { art.style.transform = ''; return; }
      var y = window.scrollY;
      if (y > 900) return;
      art.style.transform = 'translate3d(0,' + Math.round(y * 0.055) + 'px,0)';
    };
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(move);
      }
    }, { passive: true });
  }

  /* 灯箱 */
  var box = document.getElementById('lightbox');
  var zooms = Array.prototype.slice.call(document.querySelectorAll('[data-zoom]'));
  if (box && zooms.length) {
    var lbImg = box.querySelector('img');
    var lbCap = box.querySelector('.lightbox-cap');
    var lbClose = box.querySelector('.lightbox-close');
    var lastFocus = null;

    var openBox = function (el) {
      var img = el.querySelector('img');
      var full = el.getAttribute('data-full') || (img && img.getAttribute('src'));
      if (!full) return;
      lastFocus = document.activeElement;
      lbImg.src = full;
      lbImg.alt = (img && img.getAttribute('alt')) || '';
      var caption = el.getAttribute('data-caption') || '';
      lbCap.textContent = caption;
      lbCap.hidden = !caption;
      box.hidden = false;
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    };

    var closeBox = function () {
      box.hidden = true;
      lbImg.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    };

    zooms.forEach(function (el) {
      el.addEventListener('click', function (event) {
        event.preventDefault();
        openBox(el);
      });
    });
    lbClose.addEventListener('click', closeBox);
    box.addEventListener('click', function (event) {
      if (event.target === box) closeBox();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !box.hidden) closeBox();
    });
  }

  /* 年份 */
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();