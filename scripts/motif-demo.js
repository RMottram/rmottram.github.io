// motif-demo.js — the hero's brand disc, and the niche picker that recolours the page
(function () {
  var demo = document.querySelector('.mo-demo');
  var disc = demo.querySelector('.mo-disc');

  function brand(on) {
    demo.classList.toggle('is-branded', on);
    disc.setAttribute('aria-pressed', String(on));
  }

  // Brands itself once, so the point is made even if nobody taps
  var first = setTimeout(function () { brand(true); }, 1500);
  disc.addEventListener('click', function () {
    clearTimeout(first);
    brand(!demo.classList.contains('is-branded'));
  });

  var chips = document.querySelectorAll('.mo-chip');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var niche = chip.dataset.niche;
      document.body.dataset.niche = niche;
      chips.forEach(function (other) { other.setAttribute('aria-pressed', String(other === chip)); });
      document.querySelectorAll('.mo-kit').forEach(function (kit) { kit.hidden = kit.dataset.kit !== niche; });
    });
  });
})();
