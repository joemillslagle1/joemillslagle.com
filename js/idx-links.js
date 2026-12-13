/* Routes links tagged data-idx-key to the URL in js/idx-config.js, and (when switched on) mounts a listing grid on area, golf and builder pages. */
(function () {
  var cfg = window.JM_IDX; if (!cfg || !cfg.sections) return;
  var params = cfg.params || {};
  function resolve(k) {
    var url = cfg.sections[k] || cfg.sections['all'] || cfg.placeholder;
    if (url && url === cfg.placeholder && params[k]) url = cfg.placeholder + '?' + params[k];
    return url;
  }
  var links = document.querySelectorAll('a[data-idx-key]');
  for (var i = 0; i < links.length; i++) {
    var url = resolve(links[i].getAttribute('data-idx-key'));
    if (url) links[i].setAttribute('href', url);
  }
  var g = cfg.grid, pages = cfg.pages;
  if (!g || !g.enabled || !pages) return;
  var path = location.pathname.replace(/index\.html$/, '');
  if (path.slice(-1) !== '/') path += '/';
  var ctx = pages[path]; if (!ctx) return;
  var anchor = document.querySelector(g.after || '.tablewrap') || document.querySelector('main h2');
  if (!anchor || !anchor.parentNode) return;
  var el = document.createElement('div');
  el.className = 'idx-grid';
  el.setAttribute('data-idx-key', ctx.key);
  anchor.parentNode.insertBefore(el, anchor.nextSibling);
  if (typeof g.mount === 'function') g.mount(el, { key: ctx.key, kind: ctx.kind, url: resolve(ctx.key), params: params[ctx.key] || '' });
})();
