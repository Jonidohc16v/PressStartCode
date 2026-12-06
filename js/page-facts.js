/* Reads how the student's page really looks (from the rendered preview), for the styling goals. */
(function () {
  var cv = document.createElement('canvas').getContext('2d');

  // Any CSS colour -> {r,g,b,a}. rgb()/rgba() are parsed; named, hex and other syntaxes go through a canvas.
  function rgb(c) {
    var m = /^rgba?\(([^)]+)\)$/.exec(c || ''), p;
    if (m) {
      p = m[1].split(/[,\s\/]+/).filter(Boolean).map(Number);
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    }
    if (!cv || !c) return null;
    cv.clearRect(0, 0, 1, 1); cv.fillStyle = '#000'; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1);
    p = cv.getImageData(0, 0, 1, 1).data;
    return { r: p[0], g: p[1], b: p[2], a: p[3] / 255 };
  }

  // WCAG relative luminance and contrast ratio.
  function lum(c) {
    function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  function contrast(a, b) {
    var x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function same(c, r, g, b) { return c.r === r && c.g === g && c.b === b; }

  PSC.facts = function (doc) {
    var f = { dark: false, color: false, glow: false, centre: false, big: false }, win = doc.defaultView;
    if (!win) return f;
    var bs = win.getComputedStyle(doc.body);
    if (!bs) return f;
    var bg = rgb(bs.backgroundColor);
    if (!bg || bg.a === 0) bg = { r: 255, g: 255, b: 255, a: 1 };
    var fg = rgb(bs.color);
    f.dark = lum(bg) < 0.1 && !!fg && contrast(fg, bg) >= 4.5;
    var h = doc.querySelector('h1');
    if (!h) return f;
    var hs = win.getComputedStyle(h);
    if (!hs) return f;
    var tc = rgb(hs.color), re = /(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/g, m;
    f.color = !!tc && contrast(tc, bg) >= 4.5 && !same(tc, 0, 0, 0) && !same(tc, 23, 18, 31);
    while ((m = re.exec(hs.textShadow || ''))) { if (parseFloat(m[3]) >= 4) f.glow = true; }
    f.centre = hs.textAlign === 'center';
    f.big = parseFloat(hs.fontSize) >= 40;
    return f;
  };
})();
