/* Max Bus: маршрути на вибір у вікні поїздки. Список можна доповнювати тут. */
(function () {
  var ROUTES = ['Черкаси — Варшава', 'Варшава — Черкаси'];

  function setup() {
    var inp = document.getElementById('trRoute');
    if (!inp || inp.dataset.routes) return;
    inp.dataset.routes = '1';
    inp.placeholder = 'Виберіть вище або напишіть свій маршрут';

    var box = document.createElement('div');
    box.className = 'tchips';
    ROUTES.forEach(function (r) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = r;
      b.addEventListener('click', function () { inp.value = r; sync(); });
      box.appendChild(b);
    });
    // Кнопки маршрутів — між підписом «Маршрут» і полем, куди можна написати свій.
    inp.parentNode.insertBefore(box, inp);

    function sync() {
      var v = inp.value.trim();
      Array.prototype.forEach.call(box.children, function (b) { b.setAttribute('aria-pressed', String(b.textContent === v)); });
    }
    inp.addEventListener('input', sync);
    var dlg = document.getElementById('trDlg');
    if (dlg) new MutationObserver(sync).observe(dlg, { attributes: true, attributeFilter: ['open'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();
