/* France-Neshin — shared navigation behaviour */
(function () {
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () { menu.classList.toggle('open'); });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }
  /* active section highlight on the home page */
  var links = document.querySelectorAll('nav.main a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (l) { map[l.getAttribute('href').slice(1)] = l; });
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (l) { l.style.color = ''; });
          map[e.target.id].style.color = 'var(--gold-2)';
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) obs.observe(el);
    });
  }

  /* close other menu groups when one opens */
  document.querySelectorAll('nav.main details.navitem').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) {
        document.querySelectorAll('nav.main details.navitem').forEach(function (o) {
          if (o !== d) o.open = false;
        });
      }
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('nav.main')) {
      document.querySelectorAll('nav.main details.navitem[open]').forEach(function (d) { d.open = false; });
    }
  });
})();
