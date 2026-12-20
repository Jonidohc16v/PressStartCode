/* Hash router. Each screen is a <div id="view-NAME"> in index.html; the address (#lesson-1 ...) picks which one shows.
   #map is the home screen scrolled to the course map. Unknown addresses fall back to home. */
(function () {
  var $ = PSC.$;
  var VIEWS = ['home', 'lesson-1', 'lesson-2', 'lesson-3', 'challenge-1', 'about'];

  function route() {
    var h = location.hash.slice(1) || 'home';
    var v = VIEWS.indexOf(h) > -1 ? h : 'home';

    VIEWS.forEach(function (n) { $('view-' + n).hidden = n !== v; });
    document.body.classList.toggle('is-home', v === 'home');   // on home, the menu floats over the hero picture

    if (v === 'lesson-3') PSC.L3.refresh();
    if (v === 'challenge-1' && PSC.unlocked()) PSC.CH.refresh();
    PSC.progress();

    document.querySelectorAll('nav a').forEach(function (a) {
      if (a.getAttribute('href') === '#' + (h === 'map' ? 'map' : v)) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });

    if (v.indexOf('lesson-') === 0 || (v === 'challenge-1' && PSC.unlocked())) PSC.visit(v);
    PSC.cta();

    if (h === 'map') $('map').scrollIntoView(); else window.scrollTo(0, 0);
    if (v === 'home') PSC.grain();
  }

  addEventListener('hashchange', route);
  route();
})();
