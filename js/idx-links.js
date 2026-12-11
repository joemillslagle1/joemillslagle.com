/* Routes links tagged data-idx-key to the URL in js/idx-config.js. */
(function () {
  var cfg = window.JM_IDX; if (!cfg || !cfg.sections) return;
  var links = document.querySelectorAll('a[data-idx-key]');
  for (var i = 0; i < links.length; i++) {
    var k = links[i].getAttribute('data-idx-key');
    var url = cfg.sections[k] || cfg.sections['all'] || cfg.placeholder;
    if (url) links[i].setAttribute('href', url);
  }
})();
