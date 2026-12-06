# Press Start Code

Self-paced coding lessons with an 80s arcade look. English only. No accounts, no server, no build step.

## Open it

- Double-click `index.html`, or
- run a tiny local server from this folder: `python -m http.server 8000`, then visit http://localhost:8000

It is plain HTML, CSS and JavaScript, so any static host works (GitHub Pages, Netlify, your own server). Upload the whole folder.

## Folder structure

```
press-start-code/
├── index.html            All screens (home, lessons, challenge, about) in one page
├── README.md
├── style/
│   ├── base.css          Colours, fonts, reset, header, buttons, footer
│   ├── home.css          Home screen: hero, course map
│   ├── lesson.css        Lesson and challenge pages: steps, editor, preview, goals
│   └── about.css         About page
├── js/                   Load order matters (see index.html)
│   ├── storage.js        PSC namespace, safe localStorage helpers
│   ├── samples.js        Sample pictures (cassette, sunset, floppy) as data URIs
│   ├── html-tools.js     Starter page, safe preview page, small readers
│   ├── lesson-engine.js  PSC.lesson(): editor + live preview + goals + saving
│   ├── page-facts.js     Reads how the student's page really looks (colours, glow...)
│   ├── lessons.js        The course content: Lessons 1-3, Level 1 challenge, hints
│   ├── jump-buttons.js   Phone helpers: "Try it in the editor" / "Back to the lesson"
│   ├── grain.js          Film grain on the home screen
│   ├── progress.js       Locks, badges, "Start coding" / "Resume coding"
│   └── router.js         Shows the right screen for the address (#lesson-1 ...)
├── images/               Backgrounds (tunnel, horizon, keys, car) and favicon
└── fonts/                Good Times (display), Levi Brush (script)
```

## How it works

- **Routing.** Each screen is a `<div id="view-NAME">`. `js/router.js` shows the one that matches the address hash (`#home`, `#map`, `#lesson-1`, `#lesson-2`, `#lesson-3`, `#challenge-1`, `#about`).
- **Lessons.** `PSC.lesson({...})` in `js/lessons.js` connects one editor, one preview and one goal list. Goals come from the student's code (`check`) and from how the rendered page looks (`live`).
- **Safe preview.** The student's code runs in a sandboxed iframe with a Content Security Policy: no scripts, nothing loaded from other sites, links do not navigate.
- **Progress.** Saved in the browser's `localStorage`: `psc-l1`, `psc-l2`, `psc-l3`, `psc-c1`, each with `-code` and `-done`, plus `psc-last`.
- **Locks.** The challenge opens when Lessons 1-3 are done. Level 2 opens when the challenge is done. Locks live in the browser, so a curious student can bypass them. They guide, they do not protect.

## How to add a lesson

1. In `index.html`, copy a `view-lesson-N` block. Give every id a new prefix (for example `l4editor`, `l4preview`, `l4c1`...).
2. In `js/lessons.js`, add a `PSC.lesson({ id: 'l4', key: 'psc-l4', badge: 'badge4', start: ..., check: ... })` call.
3. In `js/progress.js`, add the lesson to `LESSONS` and `TITLES`.
4. In `js/router.js`, add its name to `VIEWS`. In `js/jump-buttons.js`, add its view id to the list.
5. Add a link on the course map in `index.html`.

## Fonts and licences

- Orbitron, Mr Dafoe, Atkinson Hyperlegible and JetBrains Mono load from Google Fonts (link in `index.html`). That means visitors' browsers contact Google. To avoid it, download these fonts into `fonts/` and add `@font-face` rules in `style/base.css`.
- `fonts/` (Good Times, Levi Brush) and the photos in `images/` come from the portfolio project. **Check their licences before publishing the site.** Replace them if the licence does not allow web or commercial use.

## Known limitations

- Sample pictures (`cassette.svg`, `sunset.svg`, `floppy.svg`) exist only inside the preview. If a student saves their page as a file, those pictures will not be next to it.
- Levels 2 and 3 are not written yet.
