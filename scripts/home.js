// home.js: the portfolio home page (index.html)
(function () {
  var body = document.body;
  var wall = document.querySelector('.hero-wall');
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var KEY = 'home-mode';

  // ---- At work / After work ----
  // The page opens on At work. The choice is kept for this visit only, so
  // coming back from an app page doesn't undo it.
  function setMode(mode, save) {
    var eve = mode === 'eve';

    if (eve && wall.hidden) {
      wall.hidden = false;      // the screens only download once they're needed
      void wall.offsetWidth;    // so the first fade in still runs
    }
    body.classList.toggle('eve', eve);
    body.classList.toggle('day', !eve);
    if (themeColor) themeColor.content = eve ? '#15121f' : '#bba8ff';

    document.querySelectorAll('.mode-switch button').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    });
    if (save) {
      try { sessionStorage.setItem(KEY, mode); } catch (e) { /* private mode */ }
    }
  }

  document.querySelectorAll('[data-mode]').forEach(function (button) {
    button.addEventListener('click', function () {
      setMode(button.dataset.mode, true);
      if (button.closest('.band')) {
        window.scrollTo(0, 0);
        document.querySelector('.mode-switch [data-mode="' + button.dataset.mode + '"]').focus({ preventScroll: true });
      }
    });
  });

  setMode(body.classList.contains('eve') ? 'eve' : 'day', false);

  // ---- App panels: one open at a time ----
  function openPanel(name) {
    document.querySelectorAll('.panel').forEach(function (panel) {
      var open = panel.dataset.app === name;
      panel.classList.toggle('open', open);
      panel.querySelector('.panel-name').setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('.panel-name').forEach(function (button) {
    button.addEventListener('click', function () {
      // Closing a panel further up moves everything on a phone, so keep the
      // one that was tapped where it is on screen.
      var before = button.getBoundingClientRect().top;
      openPanel(button.closest('.panel').dataset.app);
      var moved = button.getBoundingClientRect().top - before;
      if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' });
    });
  });

  // ---- App names in the after work intro ----
  // Pointing at one lights up its screens behind the name. Clicking opens
  // its panel on the way down the page.
  document.querySelectorAll('.hero-intro [data-app]').forEach(function (link) {
    function light() { wall.dataset.lit = link.dataset.app; }
    function reset() { delete wall.dataset.lit; }
    link.addEventListener('mouseenter', light);
    link.addEventListener('focus', light);
    link.addEventListener('mouseleave', reset);
    link.addEventListener('blur', reset);
    link.addEventListener('click', function () { openPanel(link.dataset.app); });
  });

  // ---- Footer year ----
  document.getElementById('year').textContent = new Date().getFullYear();
})();
