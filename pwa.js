/* Noryvello PWA: registers the service worker and offers install. */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(function () {});
    });
  }

  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (localStorage.getItem('noryvello-install-dismissed')) return;
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    showBar();
  });

  function showBar() {
    if (document.getElementById('noryvello-install')) return;
    var bar = document.createElement('div');
    bar.id = 'noryvello-install';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Install Noryvello app');
    bar.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:460px;margin:0 auto;display:flex;align-items:center;gap:12px;background:#0b1c12;color:#f2f5f1;border:1px solid rgba(52,232,154,.4);border-radius:18px;padding:12px 14px;box-shadow:0 18px 44px rgba(0,0,0,.5);font-family:Manrope,system-ui,sans-serif';
    bar.innerHTML =
      '<img src="/icons/icon-192.png" alt="" width="44" height="44" style="border-radius:11px;flex:none">' +
      '<div style="flex:1;min-width:0"><strong style="display:block;font-size:15px">Install Noryvello</strong>' +
      '<span style="font-size:13px;color:#9fb3a6">Free tools on your home screen, works offline.</span></div>' +
      '<button id="noryvello-install-btn" style="flex:none;border:0;cursor:pointer;background:linear-gradient(180deg,#46f2a6,#22cf82);color:#04160c;font-weight:800;font-size:14px;padding:11px 18px;border-radius:999px">Install</button>' +
      '<button id="noryvello-install-x" aria-label="Dismiss" style="flex:none;border:0;cursor:pointer;background:transparent;color:#9fb3a6;font-size:18px;padding:6px">✕</button>';
    document.body.appendChild(bar);
    document.getElementById('noryvello-install-btn').addEventListener('click', function () {
      bar.remove();
      if (!deferred) return;
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; });
    });
    document.getElementById('noryvello-install-x').addEventListener('click', function () {
      bar.remove();
      try { localStorage.setItem('noryvello-install-dismissed', '1'); } catch (err) {}
    });
  }

  window.addEventListener('appinstalled', function () {
    deferred = null;
    var bar = document.getElementById('noryvello-install');
    if (bar) bar.remove();
  });
})();
