/* AetherTX slide show. The track is a plain scroll-snap row, so swiping, a
   trackpad and no-JS all work without this file. It adds the arrows, the stage
   buttons, the arrow keys and a way to stop the moving pictures. */
(function () {
  var root = document.querySelector('.atx');
  if (!root) return;

  var track = root.querySelector('.atx-track');
  var cards = Array.prototype.slice.call(track.querySelectorAll('.atx-card'));
  var picks = Array.prototype.slice.call(root.querySelectorAll('[data-atx-go]'));
  var steps = Array.prototype.slice.call(root.querySelectorAll('[data-atx-step]'));
  var count = root.querySelector('.atx-count');
  var motion = root.querySelector('.atx-motion');
  var nav = root.querySelector('.atx-nav');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var current = -1;
  root.classList.add('is-live');

  function left(i) { return cards[i].offsetLeft - cards[0].offsetLeft; }

  function show(i) {
    if (i === current) return;
    current = i;
    picks.forEach(function (b, k) {
      if (k === i) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
    steps.forEach(function (b) {
      var to = i + Number(b.getAttribute('data-atx-step'));
      // aria-disabled, not disabled: the button keeps keyboard focus at the ends.
      b.setAttribute('aria-disabled', to < 0 || to >= cards.length ? 'true' : 'false');
    });
    count.textContent = (i + 1) + ' / ' + cards.length;
    // Only the strip of names moves; scrollIntoView would move the page too.
    var b = picks[i];
    nav.scrollTo({ left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  }

  function go(i) {
    if (i < 0 || i >= cards.length) return;
    track.scrollTo({ left: left(i), behavior: calm.matches ? 'auto' : 'smooth' });
  }

  function nearest() {
    var best = 0;
    cards.forEach(function (c, i) {
      if (Math.abs(left(i) - track.scrollLeft) < Math.abs(left(best) - track.scrollLeft)) best = i;
    });
    return best;
  }

  var waiting = false;
  track.addEventListener('scroll', function () {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () { waiting = false; show(nearest()); });
  }, { passive: true });

  picks.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
  steps.forEach(function (b) {
    b.addEventListener('click', function () { go(current + Number(b.getAttribute('data-atx-step'))); });
  });

  // Left and right page the slides whenever the section is what's on screen,
  // unless another control wants those keys.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var at = e.target;
    if (at !== document.body && !root.contains(at)) return;
    var box = track.getBoundingClientRect();
    var middle = window.innerHeight / 2;
    if (box.top > middle || box.bottom < middle) return;
    e.preventDefault();
    go(current + (e.key === 'ArrowRight' ? 1 : -1));
  });

  motion.addEventListener('click', function () {
    var stop = motion.getAttribute('aria-pressed') !== 'true';
    motion.setAttribute('aria-pressed', stop ? 'true' : 'false');
    cards.forEach(function (c) {
      var img = c.querySelector('img');
      if (!img.dataset.moving) img.dataset.moving = img.getAttribute('src');
      img.src = stop ? c.querySelector('source').getAttribute('srcset') : img.dataset.moving;
    });
  });

  show(nearest());
})();
