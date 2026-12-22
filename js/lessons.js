/* The course content: one PSC.lesson() call per lesson, with its starter code and goals.
   To add a lesson, see "How to add a lesson" in README.md. */
(function () {
  var text = PSC.text, any = PSC.any, items = PSC.items, skeleton = PSC.skeleton, lines = PSC.lines, PICS = PSC.PICS;

  // Same test used by Lesson 2 and the challenge: a real https:// link with link text.
  function goodLink(a) {
    return /^https:\/\/[^\/\s]+\.[^\/\s]+/.test(a.getAttribute('href')) && text(a) !== '';
  }
  function goodPicture(m) {
    return PICS.hasOwnProperty(m.getAttribute('src')) && (m.getAttribute('alt') || '').trim() !== '';
  }

  // ---- Level 1, Lesson 1: how a page is built ----
  PSC.lesson({
    id: '', key: 'psc-l1', badge: 'badge',
    start: skeleton('My first page', ['    <h1>Hello!</h1>']),
    check: function (d) {
      var t = text(d.head.querySelector('title')), h = text(d.body.querySelector('h1'));
      return [t !== '' && t !== 'My first page', h !== '' && h !== 'Hello!', any(d, 'p')];
    }
  });

  // ---- Level 1, Lesson 2: useful tags ----
  PSC.lesson({
    id: 'l2', key: 'psc-l2', badge: 'badge2',
    start: skeleton('My profile', ['    <h1>My profile</h1>', '    <p>Hi, I am Player One.</p>']),
    check: function (d) {
      return [
        any(d, 'h2'),
        any(d, 'strong') && any(d, 'em'),
        any(d, 'ul', function (l) { return items(l) >= 3; }),
        any(d, 'ol', function (l) { return items(l) >= 2; }),
        any(d, 'a[href]', goodLink),
        any(d, 'img', goodPicture)
      ];
    }
  });

  // ---- Level 1, Lesson 3: neon title ----
  // Starts from the page made in lesson 2 (or a sample), plus a style block.
  var L3STYLE = lines(['    <style>', '      body {', '        background-color: white;', '        color: black;', '      }', '', '      h1 {', '        color: black;', '      }', '    </style>']);

  function l3start() {
    var src = PSC.load('psc-l2-code');
    if (!(src && /<\/head>/i.test(src) && /<body[\s>]/i.test(src))) {
      src = skeleton('My profile', ['    <h1>Player One</h1>', '    <p>I <em>really</em> like <strong>retro games</strong>.</p>', '    <img src="cassette.svg" alt="A pink cassette tape">', '    <h2>Things I like</h2>', '    <ul>', '      <li>Synth music</li>', '      <li>Arcade games</li>', '      <li>Neon lights</li>', '    </ul>']);
    }
    return src.replace(/[ \t]*<\/head>/i, function () { return L3STYLE + '\n  </head>'; });
  }

  PSC.L3 = PSC.lesson({
    id: 'l3', key: 'psc-l3', badge: 'badge3', links: 'inherit', liveN: 5, start: l3start,
    live: function (doc) {
      var f = PSC.facts(doc);
      return [f.dark, f.color, f.glow, f.centre, f.big];
    }
  });

  // ---- Level 1 challenge: a nearly empty page, goals only ----
  PSC.CH = PSC.lesson({
    id: 'ch', key: 'psc-c1', badge: 'badgech', links: 'inherit', liveN: 2,
    start: skeleton('', ['    <!-- Your fan page starts here. Check your goals on the left. -->']),
    check: function (d) {
      var h2 = Array.prototype.filter.call(d.body.querySelectorAll('h2'), function (e) { return text(e) !== ''; }).length;
      return [
        text(d.head.querySelector('title')) !== '',
        text(d.body.querySelector('h1')) !== '',
        h2 >= 2,
        any(d, 'p', function (p) {
          return text(p) !== '' && Array.prototype.some.call(p.querySelectorAll('strong,em'), function (e) { return text(e) !== ''; });
        }),
        any(d, 'ul,ol', function (l) { return items(l) >= 3; }),
        any(d, 'a[href]', goodLink),
        any(d, 'img', goodPicture)
      ];
    },
    live: function (doc) {
      var f = PSC.facts(doc);
      return [f.dark, f.glow];
    }
  });

  // One hint per challenge goal, in goal order.
  var HINTS = [
    'The page title goes in the head, between the <code>title</code> tags. See Lesson 1, “Head and body”.',
    'The main heading goes in the body, inside <code>h1</code> tags. See Lesson 1, “Your first two tags”.',
    'Use <code>h2</code> for section headings, and write two of them. See Lesson 2, “Smaller headings”.',
    'Put <code>strong</code> or <code>em</code> around some words inside a <code>p</code> paragraph. See Lesson 2, “Important and stressed words”.',
    'A list is a <code>ul</code> with at least three <code>li</code> items inside it. See Lesson 2, “A list with bullets”.',
    'A link looks like <code>&lt;a href="https://…"&gt;text&lt;/a&gt;</code>. See Lesson 2, “Links”.',
    'A picture looks like <code>&lt;img src="floppy.svg" alt="…"&gt;</code>. Describe it in <code>alt</code>. See Lesson 2, “Pictures”.',
    'Add a <code>style</code> block at the end of the head. In a <code>body</code> rule, set <code>background-color</code> and <code>color</code>. See Lesson 3, “A dark page”.',
    'In an <code>h1</code> rule, add <code>text-shadow: 0 0 20px #ff2fb3;</code>. See Lesson 3, “Add the glow”.'
  ];

  PSC.$('chhint').addEventListener('click', function () {
    var cs = document.querySelectorAll('#chgoals .check'), i = -1;
    for (var k = 0; k < cs.length; k++) {
      if (!cs[k].classList.contains('done')) { i = k; break; }
    }
    PSC.$('chhinttext').innerHTML = i < 0 ? 'All goals are done. Great work!' : '<b>Goal ' + (i + 1) + ':</b> ' + HINTS[i];
  });
})();
