/* Max Bus: зберігає графік водіїв на телефоні й показує його без інтернету */
(function () {
  var KEY = 'maxbus-offline-v1';
  var CACHED = ['maxbus/trips', 'maxbus/drivers'];

  if ('serviceWorker' in navigator && !/\.github\.io$/.test(location.hostname)) {
    addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(path, val) {
    var c = load(); c[path] = val; c.at = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
  }
  function when(t) {
    var d = new Date(t);
    return d.toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' }) + ' о ' +
      d.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' });
  }
  function offlineNote() {
    var s = document.getElementById('status'); if (!s) return;
    var c = load();
    s.textContent = c.at
      ? 'Немає інтернету — показано збережений графік (оновлено ' + when(c.at) + ').'
      : 'Немає інтернету, а збереженого графіка на цьому телефоні ще немає.';
    s.className = 'status warn';
  }

  var fb = window.firebase;
  if (!fb || !fb.database || !fb.database.Query) return;
  var proto = fb.database.Query.prototype, orig = proto.on;
  var connected = false, timer = null;

  proto.on = function (ev, cb) {
    var self = this, args = Array.prototype.slice.call(arguments), path = '';
    try { path = decodeURIComponent(String(this.toString()).replace(/^https?:\/\/[^\/]+\/?/, '')); } catch (e) {}
    if (ev === 'value' && typeof cb === 'function') {
      if (CACHED.indexOf(path) >= 0) {
        var got = false, c = load();
        if (Object.prototype.hasOwnProperty.call(c, path)) {
          setTimeout(function () { if (!got) cb({ val: function () { return c[path]; } }); }, 0);
        }
        args[1] = function (snap) { got = true; save(path, snap.val()); return cb.apply(this, arguments); };
        return orig.apply(self, args);
      }
      if (path === '.info/connected') {
        args[1] = function (snap) {
          var r = cb.apply(this, arguments);
          connected = !!snap.val();
          clearTimeout(timer);
          if (!connected) timer = setTimeout(function () { if (!connected) offlineNote(); }, 2500);
          return r;
        };
        return orig.apply(self, args);
      }
    }
    return orig.apply(this, arguments);
  };
})();
