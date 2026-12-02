// ============================================
// LEO SCHWARTZ — KINETIC MAXIMALIST NOIR
// Typewriter / crossfade descriptor + cursor tilt
// ============================================

(function () {
  "use strict";

  /* ---------- TYPEWRITER ROTATOR ---------- */
  var descriptors = [
    "a biography reader.",
    "a Children's Miracle Network philanthropy event organizer.",
    "a mountain biker.",
    "a skier.",
    "a disc golf player.",
    "an AI enthusiast.",
    "an Eagles fan for better or worse."
  ];

  var el = document.getElementById("typewriter");

  if (el) {
    var prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    var idx = 0;
    var charIndex = 0;
    var typing = true;
    var typeSpeed = 42;
    var deleteSpeed = 26;
    var holdTime = 1700;
    var betweenTime = 350;

    function tick() {
      var current = descriptors[idx];

      if (typing) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          typing = false;
          setTimeout(tick, holdTime);
          return;
        }
        setTimeout(tick, typeSpeed);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          typing = true;
          idx = (idx + 1) % descriptors.length;
          setTimeout(tick, betweenTime);
          return;
        }
        setTimeout(tick, deleteSpeed);
      }
    }

    if (prefersReducedMotion) {
      // Simple crossfade fallback: swap full text with a fade, no per-char typing.
      el.textContent = descriptors[0];
      setInterval(function () {
        idx = (idx + 1) % descriptors.length;
        el.style.transition = "opacity 0.3s ease";
        el.style.opacity = 0;
        setTimeout(function () {
          el.textContent = descriptors[idx];
          el.style.opacity = 1;
        }, 300);
      }, 2600);
    } else {
      setTimeout(tick, 500);
    }
  }

  /* ---------- CURSOR TILT / PARALLAX ON HERO PHOTO ---------- */
  var card = document.getElementById("tiltCard");

  if (card) {
    var isTouch =
      window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
      "ontouchstart" in window;

    if (!isTouch) {
      var bounds = null;
      var rafId = null;
      var targetRotX = 0;
      var targetRotY = 0;
      var currentRotX = 0;
      var currentRotY = 0;

      function updateBounds() {
        bounds = card.getBoundingClientRect();
      }

      function onMove(e) {
        if (!bounds) updateBounds();
        var relX = (e.clientX - bounds.left) / bounds.width; // 0..1
        var relY = (e.clientY - bounds.top) / bounds.height; // 0..1
        var maxTilt = 10; // degrees
        targetRotY = (relX - 0.5) * maxTilt * 2;
        targetRotX = (0.5 - relY) * maxTilt * 2;

        if (!rafId) rafId = requestAnimationFrame(render);
      }

      function render() {
        rafId = null;
        currentRotX += (targetRotX - currentRotX) * 0.12;
        currentRotY += (targetRotY - currentRotY) * 0.12;
        card.style.transform =
          "rotateX(" + currentRotX.toFixed(2) + "deg) rotateY(" +
          currentRotY.toFixed(2) + "deg) scale3d(1.02, 1.02, 1.02)";

        if (
          Math.abs(targetRotX - currentRotX) > 0.05 ||
          Math.abs(targetRotY - currentRotY) > 0.05
        ) {
          rafId = requestAnimationFrame(render);
        }
      }

      function onLeave() {
        targetRotX = 0;
        targetRotY = 0;
        if (!rafId) rafId = requestAnimationFrame(render);
      }

      window.addEventListener("resize", updateBounds, { passive: true });
      document.addEventListener("mousemove", onMove, { passive: true });
      card.addEventListener("mouseleave", onLeave, { passive: true });
      updateBounds();
    }
  }

  /* ---------- SMOOTH-SCROLL FOR NAV / CTA LINKS (safety net) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = anchor.getAttribute("href");
      if (!targetId || targetId.length < 2) return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
