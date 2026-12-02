// Leo Schwartz portfolio — terminal variant
// Typewriter / cycling descriptor effect for the hero lede.

(function () {
  var phrases = [
    'a biography reader.',
    "a Children's Miracle Network philanthropy event organizer.",
    'a mountain biker.',
    'a skier.',
    'a disc golf player.',
    'an AI enthusiast.',
    'an Eagles fan for better or worse.'
  ];

  var el = document.getElementById('rotating-text');
  if (!el) return;

  var phraseIndex = 0;
  var charIndex = 0;
  var typing = true;
  var TYPE_SPEED = 45;
  var DELETE_SPEED = 25;
  var HOLD_MS = 1600;

  function tick() {
    var current = phrases[phraseIndex];

    if (typing) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);

      if (charIndex >= current.length) {
        typing = false;
        setTimeout(tick, HOLD_MS);
        return;
      }
      setTimeout(tick, TYPE_SPEED);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);

      if (charIndex <= 0) {
        typing = true;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, DELETE_SPEED);
    }
  }

  // Respect users who prefer reduced motion: show the first phrase statically.
  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    el.textContent = phrases[0];
  } else {
    tick();
  }
})();
