/* Film grain on the home screen (same idea as the portfolio). Paused with reduced motion or a hidden tab. */
(function () {
  var c = PSC.$('grain'), g = c.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)');

  PSC.grain = function () {
    if (!g || !c.clientWidth) return;
    c.width = Math.ceil(c.clientWidth / 2);
    c.height = Math.ceil(c.clientHeight / 2);
    var im = g.createImageData(c.width, c.height), d = im.data;
    for (var i = 0; i < d.length; i += 4) {
      d[i] = d[i + 1] = d[i + 2] = Math.random() * 255;
      d[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  };

  setInterval(function () {
    if (!calm.matches && !document.hidden) PSC.grain();
  }, 100);
  addEventListener('resize', PSC.grain);
})();
