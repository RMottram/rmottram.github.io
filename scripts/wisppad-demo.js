// wisppad-demo.js: the hero's note to practise on, and the pickers for kinds of note and skies
(function () {
  var demo = document.querySelector('.wp-demo');
  var says = demo.querySelector('.wp-says');
  var button = demo.querySelector('.wp-yes');
  var face = demo.querySelector('.wp-peek img');
  var line = demo.querySelector('.wp-line');
  var items = demo.querySelector('.wp-items');
  var hint = demo.querySelector('.wp-hint');
  var boxes = Array.prototype.slice.call(items.querySelectorAll('input'));

  // What Wisp says and does at each step, in the app's own words
  function show(step, words, label, look) {
    demo.dataset.step = step;
    says.textContent = words;
    button.textContent = label;
    button.hidden = !label;
    face.src = face.src.replace(/\w+\.webp$/, look + '.webp');
    line.hidden = step !== 'write';
    hint.hidden = step !== 'write';
    items.hidden = step === 'write';
  }

  button.addEventListener('click', function () {
    var step = demo.dataset.step;
    if (step === 'write') {
      show('list', 'Ta-da! Tick one off.', '', 'happy');
      boxes[0].focus({ preventScroll: true });
    } else if (step === 'done') {
      show('gone', 'Off it goes.', 'Undo', 'happy');
    } else {
      // Undo brings the note back as it was
      show('done', 'All done! Shall I take it?', 'Let it go', 'happy');
    }
  });

  items.addEventListener('change', function () {
    var left = boxes.filter(function (box) { return !box.checked; }).length;
    if (left) show('list', left + ' to go.', '', 'happy');
    else show('done', 'All done! Shall I take it?', 'Let it go', 'happy');
  });

  var kinds = document.querySelectorAll('.wp-kind');
  kinds.forEach(function (kind) {
    kind.addEventListener('click', function () {
      kinds.forEach(function (other) { other.setAttribute('aria-pressed', String(other === kind)); });
      document.querySelectorAll('.wp-made').forEach(function (made) { made.hidden = made.dataset.made !== kind.dataset.kind; });
    });
  });

  var skies = document.querySelectorAll('.wp-sky');
  skies.forEach(function (sky) {
    sky.addEventListener('click', function () {
      document.body.dataset.sky = sky.dataset.sky;
      skies.forEach(function (other) { other.setAttribute('aria-pressed', String(other === sky)); });
    });
  });
})();
