// Leo Schwartz — Swiss editorial variant
// Small vanilla JS: rotating hero descriptor + subtle scroll-triggered fade-in.

(function () {
  "use strict";

  /* ---------- theme toggle ---------- */
  (function themeToggle() {
    var btn = document.getElementById("theme-toggle");
    var metaTheme = document.getElementById("theme-color-meta");
    if (!btn) return;
    var root = document.documentElement;

    function apply(theme, persist) {
      if (theme === "dark") {
        root.setAttribute("data-theme", "dark");
      } else {
        root.removeAttribute("data-theme");
      }
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      if (metaTheme) {
        metaTheme.setAttribute("content", theme === "dark" ? "#0A0A0A" : "#FAFAF8");
      }
      if (persist) {
        try {
          localStorage.setItem("swiss-theme", theme);
        } catch (e) {}
      }
    }

    apply(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next, true);
    });
  })();

  /* ---------- mobile hamburger nav ---------- */
  (function mobileNav() {
    var burger = document.getElementById("nav-burger");
    var menu = document.getElementById("mobile-nav");
    if (!burger || !menu) return;

    function close() {
      burger.classList.remove("is-open");
      menu.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }
    function open() {
      burger.classList.add("is-open");
      menu.classList.add("is-open");
      burger.setAttribute("aria-expanded", "true");
    }

    burger.addEventListener("click", function () {
      if (burger.classList.contains("is-open")) close();
      else open();
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 640) close();
    });
  })();

  /* ---------- interest card flip ---------- */
  (function flipCards() {
    var cards = document.querySelectorAll(".interest-card");
    cards.forEach(function (card) {
      function toggle() {
        var flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", flipped ? "true" : "false");
      }
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  })();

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
