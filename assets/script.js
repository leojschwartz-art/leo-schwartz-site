// --- Typewriter hero tagline ---
const phrases = [
  "finance & real estate analyst.",
  "Children's Miracle Network organizer.",
  "mountain biker & skier.",
  "Syracuse '26.",
  "Eagles fan for better or worse.",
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
        setTimeout(tick, 1600);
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

// --- Nav background on scroll + top progress bar ---
(function scrollChrome() {
  const nav = document.getElementById('nav');
  const fill = document.getElementById('progress-fill');
  function onScroll() {
    if (!nav || !fill) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 12);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    fill.style.width = pct + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// --- Scroll reveal ---
(function scrollReveal() {
  const targets = document.querySelectorAll('.section-head, .rail-card, .number-item, .contact-title, .contact-sub, .contact-links');
  targets.forEach((t) => t.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  targets.forEach((t) => io.observe(t));
})();

// --- Animated stat counters ---
(function animateNumbers() {
  const items = document.querySelectorAll('.number-item');
  function animate(item) {
    const target = parseFloat(item.dataset.target);
    const prefix = item.dataset.prefix || '';
    const suffix = item.dataset.suffix !== undefined ? item.dataset.suffix : '';
    const decimal = item.dataset.decimal === 'true';
    const valueEl = item.querySelector('.number-value');
    const duration = 1200;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      valueEl.textContent = prefix + (decimal ? current.toFixed(2) : Math.round(current)) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  items.forEach((item) => io.observe(item));
})();

// --- Timeline reveal + scroll-fill line ---
(function timeline() {
  const container = document.getElementById('timeline-list');
  const fill = document.getElementById('timeline-fill');
  if (!container || !fill) return;
  const items = container.querySelectorAll('.timeline-item');

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
    });
  }, { threshold: 0.3 });
  items.forEach((item) => io.observe(item));

  function updateFill() {
    const rect = container.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const total = rect.height - viewportH * 0.4;
    const traveled = viewportH * 0.75 - rect.top;
    const pct = total > 0 ? Math.min(Math.max(traveled / total, 0), 1) : 0;
    fill.style.height = (pct * 100) + '%';
  }
  window.addEventListener('scroll', updateFill, { passive: true });
  window.addEventListener('resize', updateFill);
  updateFill();
})();

// --- Beyond-the-resume horizontal rail: wheel redirect + progress bar ---
(function rail() {
  const track = document.getElementById('rail-track');
  const progressFill = document.getElementById('rail-progress-fill');
  if (!track) return;

  track.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      const atStart = track.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1 && e.deltaY > 0;
      if (!atStart && !atEnd) {
        e.preventDefault();
        track.scrollLeft += e.deltaY;
      }
    }
  }, { passive: false });

  function updateProgress() {
    if (!progressFill) return;
    const max = track.scrollWidth - track.clientWidth;
    const pct = max > 0 ? (track.scrollLeft / max) * 100 : 0;
    progressFill.style.width = Math.max(pct, 4) + '%';
  }
  track.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
})();

// --- LinkedIn link ---
(function linkedin() {
  const link = document.getElementById('linkedin-link');
  if (!link) return;
  // TODO: confirm/replace with Leo's real LinkedIn profile URL
  link.href = 'https://www.linkedin.com/in/leo-schwartz';
  link.target = '_blank';
  link.rel = 'noopener';
})();

// --- Hero photo graceful fallback ---
(function heroPhoto() {
  const wrap = document.getElementById('hero-photo-wrap');
  const img = document.getElementById('hero-photo-img');
  if (!wrap || !img) return;
  function markMissing() { wrap.classList.add('img-missing'); }
  if (img.complete && img.naturalWidth === 0) {
    markMissing();
  } else {
    img.addEventListener('error', markMissing);
  }
})();

// --- Beyond-the-resume photo graceful fallback ---
(function railPhotos() {
  document.querySelectorAll('.rail-photo').forEach((wrap) => {
    const img = wrap.querySelector('.rail-photo-img');
    if (!img) return;
    function markMissing() { wrap.classList.add('photo-missing'); }
    if (img.complete && img.naturalWidth === 0) {
      markMissing();
    } else {
      img.addEventListener('error', markMissing);
    }
  });
})();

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

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function loop() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  }
  loop();

  const interactive = document.querySelectorAll('a, button, .rail-card');
  interactive.forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
  });
})();

// --- Particle constellation background ---
(function particleNetwork() {
  const canvas = document.getElementById('net-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;
  const LINK_DIST = 130;
  const MOUSE_DIST = 160;
  let mouse = { x: -9999, y: -9999 };

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.round((w * h) / 16000);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    });

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < LINK_DIST) {
          ctx.strokeStyle = `rgba(244, 237, 225, ${0.12 * (1 - dist / LINK_DIST)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
      const dmx = particles[i].x - mouse.x;
      const dmy = particles[i].y - mouse.y;
      const mdist = Math.sqrt(dmx * dmx + dmy * dmy);
      if (mdist < MOUSE_DIST) {
        ctx.strokeStyle = `rgba(215, 255, 78, ${0.35 * (1 - mdist / MOUSE_DIST)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(244, 237, 225, 0.5)';
      ctx.beginPath();
      ctx.arc(particles[i].x, particles[i].y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; });
  window.addEventListener('resize', resize);
  resize();
  frame();
})();
