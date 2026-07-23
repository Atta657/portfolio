/* =====================================================
   MAIN.JS — Three.js + Anime.js Portfolio Engine
   Muhammad Saqlain Atta
   ===================================================== */

'use strict';

/* ─── LOADER ─────────────────────────────────────────── */
(function initLoader() {
  const fill = document.querySelector('.loader-fill');
  const text = document.querySelector('.loader-text');
  const loader = document.getElementById('loader');
  const messages = ['Initializing...', 'Loading Assets...', 'Building World...', 'Almost Ready...'];
  let progress = 0;
  let msgIdx = 0;

  const tick = setInterval(() => {
    progress += Math.random() * 18 + 4;
    if (progress >= 100) { progress = 100; clearInterval(tick); }
    fill.style.width = progress + '%';
    text.textContent = messages[Math.min(msgIdx, messages.length - 1)];
    msgIdx = Math.floor((progress / 100) * messages.length);

    if (progress === 100) {
      setTimeout(() => {
        loader.classList.add('hidden');
        startAnimations();
      }, 400);
    }
  }, 80);
})();

/* ─── THREE.JS — PARTICLE FIELD BACKGROUND ──────────── */
function initThreeJS() {
  const canvas = document.getElementById('bg-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 80;

  /* Particle geometry */
  const count = 2800;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  const palette = [
    new THREE.Color('#00d4ff'),
    new THREE.Color('#7c3aed'),
    new THREE.Color('#06ffa5'),
    new THREE.Color('#3b82f6'),
  ];

  for (let i = 0; i < count; i++) {
    positions[i * 3 + 0] = (Math.random() - 0.5) * 280;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 280;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 180;
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3 + 0] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
    sizes[i] = Math.random() * 1.8 + 0.4;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.8,
    vertexColors: true,
    transparent: true,
    opacity: 0.65,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  /* Connecting lines (sparse) */
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.06,
  });

  /* Mouse parallax */
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* Resize */
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  /* Scroll Y for drift */
  let scrollY = 0;
  window.addEventListener('scroll', () => { scrollY = window.scrollY; });

  /* Animation loop */
  let frame = 0;
  function animate() {
    requestAnimationFrame(animate);
    frame += 0.003;

    particles.rotation.y = frame * 0.12 + mouseX * 0.08;
    particles.rotation.x = Math.sin(frame * 0.5) * 0.04 + mouseY * 0.04;
    particles.position.y = -scrollY * 0.018;

    /* Breathing opacity */
    mat.opacity = 0.45 + Math.sin(frame * 2) * 0.12;

    renderer.render(scene, camera);
  }
  animate();
}

/* ─── ANIME.JS — HERO ENTRANCE ──────────────────────── */
function animateHero() {
  /* Tag slide in */
  anime({
    targets: '.animate-tag',
    opacity: [0, 1],
    translateY: [-20, 0],
    duration: 700,
    delay: 200,
    easing: 'easeOutExpo',
  });

  /* Title lines stagger */
  anime({
    targets: '.title-line',
    opacity: [0, 1],
    translateY: [60, 0],
    duration: 900,
    delay: anime.stagger(160, { start: 400 }),
    easing: 'easeOutExpo',
  });

  /* CTA buttons */
  anime({
    targets: '.hero-actions .btn-primary, .hero-actions .btn-secondary',
    opacity: [0, 1],
    translateY: [30, 0],
    scale: [0.92, 1],
    duration: 700,
    delay: anime.stagger(120, { start: 900 }),
    easing: 'easeOutBack',
  });

  /* Socials */
  anime({
    targets: '.hero-socials .social-icon',
    opacity: [0, 1],
    translateX: [-20, 0],
    duration: 500,
    delay: anime.stagger(80, { start: 1100 }),
    easing: 'easeOutExpo',
  });

  /* Floating badges pulse loop */
  anime({
    targets: '.floating-badge',
    scale: [0, 1],
    opacity: [0, 1],
    duration: 600,
    delay: anime.stagger(200, { start: 1400 }),
    easing: 'easeOutBack',
  });

  /* Hero desc */
  anime({
    targets: '.hero-desc',
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 700,
    delay: 700,
    easing: 'easeOutExpo',
  });

  /* Profile photo ring + container */
  anime({
    targets: '.photo-container',
    scale: [0.7, 1],
    opacity: [0, 1],
    duration: 900,
    delay: 600,
    easing: 'easeOutElastic(1, 0.6)',
  });
}

/* ─── TYPED TEXT EFFECT ─────────────────────────────── */
function initTyped() {
  const roles = [
    'Web Developer',
    'CS Student @ UET',
    'Article Writer',
    'Web Page Designer',
    'Problem Solver',
    'Team Leader',
  ];
  const el = document.getElementById('typed');
  if (!el) return;

  let roleIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = roles[roleIdx];
    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 75);
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 40);
    }
  }
  setTimeout(tick, 1600);
}

/* ─── STAT COUNTER ──────────────────────────────────── */
function initCounters() {
  const nums = document.querySelectorAll('.stat-num');
  const observed = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      anime({
        targets: el,
        innerHTML: [0, target],
        duration: 1600,
        delay: 200,
        round: 1,
        easing: 'easeOutExpo',
      });
      observed.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => observed.observe(n));
}

/* ─── SCROLL REVEAL ─────────────────────────────────── */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    '.glass-card, .timeline-item, .project-card, .skill-category, .about-para, .section-header'
  ).forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });
}

/* ─── SECTION PILL ANIMATIONS ───────────────────────── */
function initSectionAnims() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const section = entry.target;
      anime({
        targets: section.querySelectorAll('.pill'),
        opacity: [0, 1],
        translateY: [12, 0],
        scale: [0.85, 1],
        delay: anime.stagger(40),
        duration: 380,
        easing: 'easeOutBack',
      });
      anime({
        targets: section.querySelectorAll('.project-card'),
        opacity: [0, 1],
        translateY: [40, 0],
        delay: anime.stagger(120),
        duration: 600,
        easing: 'easeOutExpo',
      });
      io.unobserve(section);
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.skills-section, .projects-section').forEach(s => io.observe(s));
}

/* ─── NAVBAR SCROLL + ACTIVE LINK ───────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });

  /* Hamburger */
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobile-menu');
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    mob.classList.toggle('open');
  });
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      ham.classList.remove('open');
      mob.classList.remove('open');
    });
  });
}

/* ─── CUSTOM CURSOR ─────────────────────────────────── */
function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  let ringX = 0, ringY = 0, dotX = 0, dotY = 0;

  document.addEventListener('mousemove', (e) => {
    dotX = e.clientX; dotY = e.clientY;
    dot.style.left = dotX + 'px';
    dot.style.top = dotY + 'px';
  });

  function lerp(a, b, t) { return a + (b - a) * t; }
  function animCursor() {
    ringX = lerp(ringX, dotX, 0.14);
    ringY = lerp(ringY, dotY, 0.14);
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animCursor);
  }
  animCursor();

  document.querySelectorAll('a, button, .pill, .social-icon').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });
}

/* ─── CONTACT FORM (Web3Forms — no backend needed) ─── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn       = document.getElementById('submit-btn');
    const btnText   = document.getElementById('btn-text');
    const btnIcon   = document.getElementById('btn-icon');
    const btnLoader = document.getElementById('btn-loader');
    const msg       = document.getElementById('form-message');

    /* Loading state */
    btnText.textContent = 'Sending...';
    btnIcon.classList.add('hidden');
    btnLoader.classList.remove('hidden');
    btn.disabled = true;
    msg.className = 'form-message hidden';

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: '8f47c269-353f-4d39-b350-fac72444eed9',
          name:       form.name.value.trim(),
          email:      form.email.value.trim(),
          subject:    form.subject.value.trim(),
          message:    form.message.value.trim(),
          from_name:  'Portfolio Contact Form',
        }),
      });

      const json = await res.json();

      if (res.ok && json.success) {
        msg.className = 'form-message success';
        msg.textContent = '✓ Message sent! I will get back to you soon.';
        form.reset();
        anime({ targets: msg, opacity: [0,1], translateY: [-10,0], duration: 500, easing: 'easeOutExpo' });
      } else {
        throw new Error(json.message || 'Failed to send. Please try again.');
      }
    } catch (err) {
      msg.className = 'form-message error';
      msg.textContent = '✗ ' + (err.message || 'Network error. Please try again.');
      anime({ targets: msg, opacity: [0,1], translateX: [-6, 0, 6, 0], duration: 400, easing: 'easeOutExpo' });
    } finally {
      btnText.textContent = 'Send Message';
      btnIcon.classList.remove('hidden');
      btnLoader.classList.add('hidden');
      btn.disabled = false;
    }
  });
}

/* ─── SMOOTH ANCHOR LINKS ───────────────────────────── */
function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ─── LOOP: NAV LOGO GLITCH EFFECT ─────────────────── */
function initLogoLoop() {
  const bracket1 = document.querySelector('.logo-bracket');
  if (!bracket1) return;
  setInterval(() => {
    anime({
      targets: '.logo-bracket',
      color: ['#00d4ff', '#7c3aed', '#06ffa5', '#00d4ff'],
      duration: 1200,
      easing: 'easeInOutQuad',
    });
  }, 3500);
}

/* ─── START ALL ANIMATIONS (after loader) ──────────── */
function startAnimations() {
  initThreeJS();
  animateHero();
  initTyped();
  initCounters();
  initReveal();
  initSectionAnims();
  initNavbar();
  initCursor();
  initContactForm();
  initSmoothLinks();
  initLogoLoop();
}
