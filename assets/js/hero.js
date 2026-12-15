/* Hero view switcher: toggles between the 3D stacked-trace and 2D spectrum
   hero screenshots while keeping keyboard navigation and ARIA state in sync. */
(function () {
  var shot = document.querySelector('.hero-shot');
  if (!shot) return;

  var tabs = Array.prototype.slice.call(shot.querySelectorAll('.hero-tab'));
  var slides = Array.prototype.slice.call(shot.querySelectorAll('.hero-slide'));
  var title = shot.querySelector('.frame-bar .title');
  if (tabs.length < 2 || slides.length < 2) return;

  function activate(id, focusTab) {
    tabs.forEach(function (tab) {
      var active = tab.getAttribute('data-hero-view') === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.tabIndex = active ? 0 : -1;
      if (active && title && tab.getAttribute('data-hero-title')) {
        title.textContent = tab.getAttribute('data-hero-title');
      }
      if (active && focusTab) tab.focus();
    });
    slides.forEach(function (slide) {
      var active = slide.getAttribute('data-hero-panel') === id;
      slide.classList.toggle('is-active', active);
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () {
      activate(tab.getAttribute('data-hero-view'), false);
    });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        activate(tabs[next].getAttribute('data-hero-view'), true);
      }
    });
  });
})();
