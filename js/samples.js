/* Sample pictures for Lesson 2 and the challenge.
   They are drawn here as data: URIs, so the preview never loads anything from other sites. */
(function () {
  function svg(inner) {
    return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="220" height="150" viewBox="0 0 220 150">' + inner + '</svg>');
  }

  PSC.PICS = {
    'cassette.svg': svg('<rect x="10" y="20" width="200" height="115" rx="10" fill="#e5309b"/><rect x="28" y="36" width="164" height="62" rx="6" fill="#fff1fa"/><rect x="58" y="55" width="104" height="30" rx="15" fill="#241033"/><circle cx="76" cy="70" r="10" fill="#fff"/><circle cx="144" cy="70" r="10" fill="#fff"/><path d="M55 135l12-24h86l12 24z" fill="#7d145a"/>'),
    'sunset.svg': svg('<rect width="220" height="150" fill="#25083f"/><circle cx="110" cy="88" r="52" fill="#ffb13d"/><path d="M0 92h220v58H0z" fill="#12021f"/><path d="M0 92h220M0 106h220M0 126h220M110 92v58M90 92L30 150M130 92l60 58M70 92L0 130M150 92l70 38" stroke="#ea00ff" stroke-width="2"/>'),
    'floppy.svg': svg('<path d="M45 10h115l20 20v110H45z" fill="#2457c5"/><rect x="75" y="10" width="75" height="42" fill="#c9cfdb"/><rect x="123" y="16" width="16" height="30" fill="#2457c5"/><rect x="62" y="72" width="101" height="68" fill="#fff"/><path d="M74 90h77M74 106h77M74 122h50" stroke="#e5309b" stroke-width="4"/>')
  };
})();
