// Leo Schwartz — Swiss editorial variant
// Small vanilla JS: rotating hero descriptor + subtle scroll-triggered fade-in.

(function () {
  "use strict";

  /* ---------- rotating descriptor ---------- */
  var descriptors = [
    "a biography reader.",
    "a Children's Miracle Network philanthropy event organizer.",
    "a mountain biker.",
    "a skier.",
    "a disc golf player.",
    "an AI enthusiast.",
    "an Eagles fan for better or worse."
  ];

  var rotatorEl = document.getElementById("rotator");
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (rotatorEl && !prefersReducedMotion) {
    var index = 0;
    setInterval(function () {
      index = (index + 1) % descriptors.length;
      rotatorEl.classList.add("fade");
      setTimeout(function () {
        rotatorEl.textContent = descriptors[index];
        rotatorEl.classList.remove("fade");
      }, 250);
    }, 2800);
  }

  /* ---------- scroll fade-in ---------- */
  var animatedEls = document.querySelectorAll("[data-animate]");

  if (animatedEls.length) {
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      animatedEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      // No IntersectionObserver support, or reduced motion requested:
      // show everything immediately.
      animatedEls.forEach(function (el) {
        el.classList.add("in-view");
      });
    }
  }
})();
