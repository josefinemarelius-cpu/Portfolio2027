/* =========================================================
   Josefine Marelius – portfolio
   script.js – shared by every page

   0. Skip link to the main content
   1. Light / dark theme (remembered between visits)
   2. English / Swedish (remembered between visits)
   3. Image carousels (Foodsharing, Underbara Unge)
   4. Project filters (Projects page)
   ========================================================= */

(function () {
  'use strict';

  var root = document.querySelector('.site');
  if (!root) return;

  /* Safe localStorage helpers: some browsers block storage. */
  function load(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }


  /* ---------------------------------------------------------
     0. SKIP LINK
     "Skip to main content" appears when you press Tab.
     This makes sure keyboard focus really moves to the
     main content in every browser.
     --------------------------------------------------------- */
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a.skip');
    if (!link) return;
    var target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.focus();
    target.scrollIntoView();
  });

  /* ---------------------------------------------------------
     1. THEME
     Uses the saved choice, otherwise the visitor's system
     setting (prefers-color-scheme).
     --------------------------------------------------------- */
  function systemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark' : 'light';
  }

  function setTheme(theme) {
    root.classList.remove('th-light', 'th-dark');
    root.classList.add('th-' + theme);
    // Show the button label that matches: "Dark mode" in light theme, "Light mode" in dark theme.
    document.querySelectorAll('[data-theme-show]').forEach(function (el) {
      el.hidden = el.getAttribute('data-theme-show') !== theme;
    });
  }

  var theme = load('jm-theme');
  if (theme !== 'light' && theme !== 'dark') theme = systemTheme();
  setTheme(theme);

  /* ---------------------------------------------------------
     2. LANGUAGE
     Each page holds both versions; only one is shown.
     The <html lang> attribute is updated so screen readers
     use the right pronunciation.
     --------------------------------------------------------- */
  function browserLang() {
    var l = String(navigator.language || '').toLowerCase();
    return l.indexOf('sv') === 0 ? 'sv' : 'en';
  }

  function setLang(lang) {
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      el.hidden = el.getAttribute('data-lang') !== lang;
    });
    document.documentElement.lang = lang;
    // Use the page title from the visible version's heading if one is set.
    var t = document.querySelector('[data-lang="' + lang + '"] [data-title]');
    if (t) document.title = t.getAttribute('data-title');
  }

  var lang = load('jm-lang');
  if (lang !== 'en' && lang !== 'sv') lang = browserLang();
  setLang(lang);

  /* One click handler for the buttons that appear on every page. */
  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-action]');
    if (!btn) return;
    var action = btn.getAttribute('data-action');

    if (action === 'toggle-theme') {
      theme = theme === 'dark' ? 'light' : 'dark';
      save('jm-theme', theme);
      setTheme(theme);
    }

    if (action === 'toggle-lang') {
      lang = lang === 'sv' ? 'en' : 'sv';
      save('jm-lang', lang);
      setLang(lang);
      // Keep keyboard focus on the language button in the new version.
      var same = document.querySelector('[data-lang="' + lang + '"] [data-action="toggle-lang"]');
      if (same) same.focus();
    }
  });

  /* ---------------------------------------------------------
     3. CAROUSELS
     Slides are marked data-slide="d" data-index="0..n".
     Buttons are marked data-carousel="d" data-step="-1|1".
     --------------------------------------------------------- */
  var carousels = {};

  document.querySelectorAll('[data-slide]').forEach(function (slide) {
    var id = slide.getAttribute('data-slide');
    var i = Number(slide.getAttribute('data-index'));
    carousels[id] = carousels[id] || { index: 0, count: 0 };
    carousels[id].count = Math.max(carousels[id].count, i + 1);
  });

  function showSlide(id) {
    var c = carousels[id];
    document.querySelectorAll('[data-slide="' + id + '"]').forEach(function (slide) {
      slide.hidden = Number(slide.getAttribute('data-index')) !== c.index;
    });
    document.querySelectorAll('[data-slide-count="' + id + '"]').forEach(function (out) {
      var word = out.getAttribute('data-count-lang') === 'sv' ? 'Skärm ' : 'Screen ';
      var of = out.getAttribute('data-count-lang') === 'sv' ? ' av ' : ' of ';
      var box = out.closest('[aria-roledescription]');
      var cur = box && box.querySelector('[data-slide="' + id + '"][data-index="' + c.index + '"] figcaption');
      out.textContent = word + (c.index + 1) + of + c.count + (cur ? ': ' + cur.textContent.trim() : '');
    });
  }

  Object.keys(carousels).forEach(showSlide);

  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-carousel]');
    if (!btn) return;
    var id = btn.getAttribute('data-carousel');
    var c = carousels[id];
    if (!c) return;
    c.index = (c.index + Number(btn.getAttribute('data-step')) + c.count) % c.count;
    showSlide(id);
  });

  /* ---------------------------------------------------------
     4. PROJECT FILTERS
     Each project card has a number (data-card); the list below
     says which categories each card belongs to.
     --------------------------------------------------------- */
  var cardCategories = [
    ['ux', 'brand'],      // 0 Foodsharing Sweden
    ['ux'],               // 1 Underbara Unge
    ['product', 'graphic'], // 2 Tao Teaware
    ['graphic', 'motion'],// 3 Byteatern
    ['motion'],           // 4 ToxicCorp
    ['graphic', 'product'], // 5 Hotel & Restaurant Guide
    ['ux', 'brand']       // 6 Behind the scenes
  ];

  function applyFilter(filter) {
    var shown = 0;
    document.querySelectorAll('[data-card]').forEach(function (card) {
      var cats = cardCategories[Number(card.getAttribute('data-card'))] || [];
      var visible = filter === 'all' || cats.indexOf(filter) !== -1;
      card.hidden = !visible;
    });
    cardCategories.forEach(function (cats) {
      if (filter === 'all' || cats.indexOf(filter) !== -1) shown++;
    });
    document.querySelectorAll('[data-filter]').forEach(function (btn) {
      var on = btn.getAttribute('data-filter') === filter;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.classList.toggle('is-on', on);
    });
    document.querySelectorAll('[data-count]').forEach(function (out) {
      out.textContent = out.getAttribute('data-count') === 'sv'
        ? 'Visar ' + shown + ' av ' + cardCategories.length + ' projekt'
        : 'Showing ' + shown + ' of ' + cardCategories.length + ' projects';
    });
  }

  if (document.querySelector('[data-filter]')) {
    applyFilter('all');
    document.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-filter]');
      if (btn) applyFilter(btn.getAttribute('data-filter'));
    });
  }
})();
