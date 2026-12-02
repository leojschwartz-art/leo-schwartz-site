// Rotating descriptor in the hero lede — simple fade/swap cycle, no dependencies.
(function () {
  var words = [
    "a biography reader.",
    "a Children's Miracle Network philanthropy event organizer.",
    "a mountain biker.",
    "a skier.",
    "a disc golf player.",
    "an AI enthusiast.",
    "an Eagles fan for better or worse."
  ];

  var el = document.getElementById("rotatorWord");
  if (!el) return;

  var i = 0;
  var intervalMs = 2600;

  function showNext() {
    i = (i + 1) % words.length;
    el.style.opacity = 0;
    setTimeout(function () {
      el.textContent = words[i];
      el.style.opacity = 1;
    }, 220);
  }

  el.style.transition = "opacity 0.22s ease";

  // Respect reduced-motion preferences: still show the list, just without cycling.
  var prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) {
    setInterval(showNext, intervalMs);
  }
})();
