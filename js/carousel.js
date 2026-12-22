/* Lesson carousel: shows one part of a lesson at a time, with Back / Next buttons and clickable dots.
   Opt in by adding data-carousel="KEY" to a <div> in index.html (KEY is used to remember the position).
   Only the .step blocks directly inside it become slides.
   Optional data-finish="Your turn": the last button gets that label and, when pressed, fires a
   'carousel-finish' event on the carousel (practice-gate.js listens to it). */
(function () {
  function build(box) {
    var slides = Array.prototype.slice.call(box.querySelectorAll(':scope > .step')),
      key = 'psc-step-' + box.getAttribute('data-carousel'), finish = box.getAttribute('data-finish'),
      n = slides.length, cur = 0, ready = false;
    if (n < 2) return;

    var saved = parseInt(PSC.load(key), 10);
    if (saved >= 0 && saved < n) cur = saved;

    // Top: "Step 2 of 7" + dots
    var top = document.createElement('div'), label = document.createElement('p'), dots = document.createElement('div'), dotEls = [];
    top.className = 'cr-top';
    label.className = 'cr-label'; label.setAttribute('aria-live', 'polite');
    dots.className = 'cr-dots';
    slides.forEach(function (s, i) {
      var d = document.createElement('button');
      d.type = 'button'; d.className = 'cr-dot';
      d.setAttribute('aria-label', 'Go to part ' + (i + 1) + ': ' + (s.querySelector('h2') ? s.querySelector('h2').textContent : ''));
      d.addEventListener('click', function () { go(i); });
      dots.appendChild(d); dotEls.push(d);
    });
    top.appendChild(label); top.appendChild(dots);

    // Bottom: Back / Next
    var nav = document.createElement('div'), back = document.createElement('button'), next = document.createElement('button');
    nav.className = 'cr-nav';
    back.type = next.type = 'button';
    back.className = 'btn ghost'; next.className = 'btn';
    back.textContent = '← Back';
    back.addEventListener('click', function () { go(cur - 1); });
    next.addEventListener('click', function () {
      if (cur === n - 1) { if (finish) box.dispatchEvent(new CustomEvent('carousel-finish')); }
      else go(cur + 1);
    });
    nav.appendChild(back); nav.appendChild(next);

    box.insertBefore(top, slides[0]);
    slides[n - 1].insertAdjacentElement('afterend', nav);

    function go(i) {
      if (i < 0 || i >= n) return;
      cur = i;
      PSC.save(key, String(cur));
      render();
      // After a click, bring the top of the lesson back into view (useful on phones, where the steps are long).
      if (ready && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: 'start' });
    }

    function render() {
      slides.forEach(function (s, i) { s.hidden = i !== cur; });
      dotEls.forEach(function (d, i) {
        d.classList.toggle('on', i === cur);
        d.classList.toggle('seen', i < cur);
        if (i === cur) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current');
      });
      label.textContent = 'Part ' + (cur + 1) + ' of ' + n;
      back.disabled = cur === 0;
      next.disabled = cur === n - 1 && !finish;
      next.textContent = cur === n - 1 ? finish + ' ▶' : 'Next →';
    }

    render();
    ready = true;
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-carousel]'), build);
})();
