/* Tasbih app PWA: registers the tasbih-only service worker + install. */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js', { scope: '/id/tasbih-counter/' }).catch(function () {});
    });
  }
  var deferred = null;
  var btn = document.getElementById('installBtn');
  var box = document.getElementById('installBox');
  var hint = document.getElementById('installHint');
  function installed() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }
  if (installed()) {
    if (box) box.style.display = 'none';
    if (hint) hint.style.display = 'none';
  }
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
  });
  if (btn) btn.addEventListener('click', function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; });
    } else if (hint) {
      hint.scrollIntoView({ behavior: 'smooth', block: 'center' });
      hint.style.color = '#ffb020';
      hint.style.fontWeight = '700';
    }
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    if (box) box.style.display = 'none';
    if (hint) hint.style.display = 'none';
  });
})();
