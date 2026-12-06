/* Helpers for working with the student's HTML: building the starter page,
   making a safe preview page, and reading the parsed code. */
(function () {
  PSC.lines = function (x) { return x.join('\n'); };

  PSC.skeleton = function (title, body) {
    return PSC.lines(['<!DOCTYPE html>', '<html lang="en">', '  <head>', '    <meta charset="UTF-8">', '    <title>' + title + '</title>', '  </head>', '  <body>'].concat(body, ['    ', '  </body>', '</html>']));
  };

  // Preview rules: no scripts, nothing loaded from other sites.
  var CSP = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:">';

  PSC.parse = function (code) {
    return new DOMParser().parseFromString(code, 'text/html');
  };

  // Turns the student's code into the page shown in the preview frame. Links stay put (no navigation).
  PSC.page = function (code, links) {
    var d = PSC.parse(code);
    d.querySelectorAll('meta[http-equiv],base').forEach(function (m) { m.remove(); });
    d.querySelectorAll('img').forEach(function (m) {
      var n = m.getAttribute('src');
      if (PSC.PICS.hasOwnProperty(n)) m.setAttribute('src', PSC.PICS[n]);
    });
    d.querySelectorAll('a[href],area[href]').forEach(function (a) {
      a.setAttribute('data-link', '');
      a.removeAttribute('href');
    });
    var linkCss = links === 'inherit'
      ? ':where(a[data-link]){color:inherit;text-decoration:underline}'
      : 'a[data-link]{color:#0645ad;text-decoration:underline}';
    d.head.insertAdjacentHTML('afterbegin', CSP + '<style>body{font-family:system-ui,sans-serif;color:#17121f;background:#fff;margin:16px;overflow-wrap:anywhere}img{max-width:100%}' + linkCss + '</style>');
    return '<!DOCTYPE html>' + d.documentElement.outerHTML;
  };

  // Small readers used by the lesson checks.
  PSC.text = function (el) { return el ? el.textContent.trim() : ''; };

  PSC.any = function (d, sel, test) {
    return Array.prototype.some.call(d.body.querySelectorAll(sel), test || function (e) { return PSC.text(e) !== ''; });
  };

  // Counts the list items that have text or a picture.
  PSC.items = function (list) {
    return Array.prototype.filter.call(list.children, function (e) {
      return e.tagName === 'LI' && (PSC.text(e) !== '' || e.querySelector('img'));
    }).length;
  };
})();
