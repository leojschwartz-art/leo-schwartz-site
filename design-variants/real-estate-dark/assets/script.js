// --- Print the real resume PDF instead of the page ---
(function printResume() {
  window.addEventListener('beforeprint', function () {
    window.location.href = 'assets/Leo-Schwartz-Resume.pdf';
  });
})();

// --- Dark / light theme toggle ---
(function themeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const root = document.documentElement;

  function apply(theme, persist) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    btn.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    btn.setAttribute('aria-label', theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) {}
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
  }

  apply(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);

  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    apply(next, true);
  });
})();

// --- Mobile nav menu ---
(function navMenu() {
  const burger = document.getElementById('nav-burger');
  const menu = document.getElementById('nav-mobile-menu');
  if (!burger || !menu) return;

  function close() {
    burger.classList.remove('is-open');
    menu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-menu-open');
  }

  function open() {
    burger.classList.add('is-open');
    menu.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-menu-open');
  }

  burger.addEventListener('click', () => {
    if (burger.classList.contains('is-open')) close();
    else open();
  });

  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 640) close(); });
})();

// --- Typewriter hero tagline ---
const phrases = [
  "a biography reader.",
  "a Children's Miracle Network philanthropy event organizer.",
  "a mountain biker.",
  "a skier.",
  "a disc golf player.",
  "an AI enthusiast.",
  "an Eagles fan for better or worse.",
];

(function typewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const phrase = phrases[phraseIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = phrase.slice(0, charIndex);
      if (charIndex === phrase.length) {
        deleting = true;
        setTimeout(tick, 3500);
        return;
      }
    } else {
      charIndex--;
      el.textContent = phrase.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 55);
  }
  tick();
})();

// --- Nav background on scroll ---
(function scrollChrome() {
  const nav = document.getElementById('nav');
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// --- Timeline reveal ---
(function timeline() {
  const container = document.getElementById('timeline-list');
  if (!container) return;
  const items = container.querySelectorAll('.timeline-item');

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.3 });
  items.forEach((item) => io.observe(item));
})();

// --- Email copy-to-clipboard ---
(function emailCopy() {
  const btn = document.getElementById('email-copy');
  const feedback = document.getElementById('copy-feedback');
  if (!btn || !feedback) return;
  const email = btn.dataset.email;
  let hideTimer;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      const temp = document.createElement('textarea');
      temp.value = email;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try { document.execCommand('copy'); } catch (e2) {}
      temp.remove();
    }
    feedback.classList.add('show');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => feedback.classList.remove('show'), 1600);
  }

  btn.addEventListener('click', copyEmail);
})();

// --- LinkedIn link ---
(function linkedin() {
  const link = document.getElementById('linkedin-link');
  if (!link) return;
  link.href = 'https://www.linkedin.com/in/leojschwartz/';
  link.target = '_blank';
  link.rel = 'noopener';
})();

// --- Hero photo graceful fallback ---
(function heroPhoto() {
  const wrap = document.getElementById('hero-photo-wrap');
  const img = document.getElementById('hero-photo-img');
  if (!wrap || !img) return;
  let retried = false;
  function markMissing() { wrap.classList.add('img-missing'); }
  function handleError() {
    if (!retried) {
      retried = true;
      const src = img.getAttribute('src');
      img.src = src + (src.includes('?') ? '&' : '?') + 'retry=' + Date.now();
    } else {
      markMissing();
    }
  }
  img.addEventListener('error', handleError);
  if (img.complete && img.naturalWidth === 0) handleError();
})();

// --- Beyond-the-resume photo graceful fallback ---
(function railPhotos() {
  document.querySelectorAll('.rail-photo').forEach((wrap) => {
    const img = wrap.querySelector('.rail-photo-img');
    if (!img) return;
    let retried = false;
    function markLoaded() { wrap.classList.add('photo-loaded'); }
    function markMissing() { wrap.classList.add('photo-missing'); }
    function handleError() {
      if (!retried) {
        retried = true;
        const src = img.getAttribute('src');
        img.src = src + (src.includes('?') ? '&' : '?') + 'retry=' + Date.now();
      } else {
        markMissing();
      }
    }
    img.addEventListener('load', markLoaded);
    img.addEventListener('error', handleError);
    if (img.complete) {
      if (img.naturalWidth > 0) markLoaded();
      else handleError();
    }
  });
})();

// --- Timeline company logo graceful fallback ---
(function timelineLogos() {
  document.querySelectorAll('.timeline-logo').forEach((img) => {
    function markMissing() { img.classList.add('logo-missing'); }
    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    } else {
      img.addEventListener('error', markMissing);
    }
  });
})();

// --- Beyond-the-resume flip cards ---
(function flipCards() {
  document.querySelectorAll('.rail-card').forEach((card) => {
    let downX = 0;
    let downY = 0;
    card.addEventListener('pointerdown', (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });
    card.addEventListener('click', (e) => {
      const moved = Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY);
      if (moved > 8) return;
      const revealing = !card.classList.contains('is-flipped');
      const firstReveal = revealing && !card.classList.contains('seen');
      card.classList.toggle('is-flipped');

      if (firstReveal) {
        card.classList.add('seen');
        rewardBurst(card, e.clientX, e.clientY);
      }
    });
  });
})();

function rewardBurst(card, x, y) {
  const accent = getComputedStyle(card).getPropertyValue('--rail-accent').trim()
    || getComputedStyle(document.documentElement).getPropertyValue('--lime').trim();

  card.classList.remove('pop');
  void card.offsetWidth;
  card.classList.add('pop');
  card.addEventListener('animationend', () => card.classList.remove('pop'), { once: true });

  const glow = document.createElement('span');
  glow.className = 'reward-glow';
  glow.style.background = `radial-gradient(circle, ${accent}99 0%, transparent 70%)`;
  glow.style.left = x + 'px';
  glow.style.top = y + 'px';
  document.body.appendChild(glow);
  const glowAnim = glow.animate([
    { transform: 'scale(0.4)', opacity: 0.9 },
    { transform: 'scale(5)', opacity: 0 },
  ], { duration: 550, easing: 'ease-out' });
  glowAnim.onfinish = () => glow.remove();

  const colors = [accent, '#f4ede1'];
  for (let i = 0; i < 10; i++) {
    const spark = document.createElement('span');
    spark.className = 'reward-spark';
    spark.style.background = colors[i % colors.length];
    spark.style.left = x + 'px';
    spark.style.top = y + 'px';
    document.body.appendChild(spark);
    const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.3;
    const distance = 40 + Math.random() * 30;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const anim = spark.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 },
    ], { duration: 500 + Math.random() * 200, easing: 'cubic-bezier(.2,.7,.3,1)' });
    anim.onfinish = () => spark.remove();
  }

  if (navigator.vibrate) navigator.vibrate(12);
}

// --- Wiggle links (per-letter hover animation) ---
(function wiggleLinks() {
  const links = document.querySelectorAll('.wiggle-link');
  links.forEach((link) => {
    const text = link.textContent;
    link.textContent = '';
    const chars = [];
    text.split('').forEach((char) => {
      const span = document.createElement('span');
      span.className = 'ch';
      span.textContent = char === ' ' ? ' ' : char;
      link.appendChild(span);
      chars.push(span);
    });
    link.addEventListener('mouseenter', () => {
      chars.forEach((span, i) => {
        span.animate([
          { transform: 'translateY(0) rotate(0deg)' },
          { transform: `translateY(${-7 - Math.random() * 4}px) rotate(${Math.random() > 0.5 ? '-' : ''}6deg)` },
          { transform: 'translateY(0) rotate(0deg)' },
        ], { duration: 420, delay: i * 22, easing: 'ease-out' });
      });
    });
  });
})();

// --- Custom cursor ---
(function cursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let ringVX = 0;
  let ringVY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function loop() {
    const prevX = ringX;
    const prevY = ringY;
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ringVX += ((ringX - prevX) - ringVX) * 0.3;
    ringVY += ((ringY - prevY) - ringVY) * 0.3;

    const speed = Math.hypot(ringVX, ringVY);
    const stretch = Math.min(speed * 0.09, 0.45);
    const angle = speed > 0.05 ? Math.atan2(ringVY, ringVX) * (180 / Math.PI) : 0;

    ring.style.transform =
      `translate(${ringX}px, ${ringY}px) translate(-50%, -50%) ` +
      `rotate(${angle}deg) scale(${1 + stretch}, ${1 - stretch * 0.6})`;
    requestAnimationFrame(loop);
  }
  loop();

  const interactive = document.querySelectorAll('a, button, .rail-card');
  interactive.forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
  });
})();

// --- Static city skyline background ---
(function citySkyline() {
  const canvas = document.getElementById('net-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, buildings;
  let flashUntil = 0;
  let buildingRGB = document.documentElement.getAttribute('data-theme') === 'light' ? '28, 26, 23' : '244, 237, 225';
  let windowRGB = document.documentElement.getAttribute('data-theme') === 'light' ? '13, 59, 87' : '255, 196, 110';
  window.addEventListener('themechange', (e) => {
    buildingRGB = e.detail === 'light' ? '28, 26, 23' : '244, 237, 225';
    windowRGB = e.detail === 'light' ? '13, 59, 87' : '255, 196, 110';
  });

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    buildings = [];
    let x = -20;
    while (x < w) {
      const bw = 46 + Math.random() * 80;
      const bh = h * (0.14 + Math.random() * 0.3);
      const cols = 2 + Math.floor(bw / 24);
      const rows = Math.max(2, Math.floor(bh / 20));
      const windows = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() < 0.7) {
            windows.push({ r, c, phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random() * 0.8 });
          }
        }
      }
      buildings.push({ x, bw, bh, cols, rows, windows });
      x += bw - 3;
    }
  }

  function frame(t) {
    ctx.clearRect(0, 0, w, h);
    const flashing = Date.now() < flashUntil;

    buildings.forEach((b) => {
      const by = h - b.bh;
      ctx.fillStyle = `rgba(${buildingRGB}, 0.5)`;
      ctx.fillRect(b.x, by, b.bw, b.bh);

      const padX = b.bw * 0.12;
      const padY = 10;
      const cellW = (b.bw - padX * 2) / b.cols;
      const cellH = (b.bh - padY * 2) / b.rows;
      b.windows.forEach((win) => {
        const flicker = flashing ? 1 : 0.35 + 0.55 * Math.abs(Math.sin(t * 0.0009 * win.speed + win.phase));
        ctx.fillStyle = `rgba(${windowRGB}, ${flicker * 0.9})`;
        ctx.fillRect(
          b.x + padX + win.c * cellW + cellW * 0.2,
          by + padY + win.r * cellH + cellH * 0.2,
          cellW * 0.6,
          cellH * 0.55
        );
      });
    });
    requestAnimationFrame(frame);
  }

  const egg = document.getElementById('footer-egg');
  if (egg) egg.addEventListener('click', () => { flashUntil = Date.now() + 550; });

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(frame);
})();
