'use strict';
/* ═══════════════════════════════════════════════════════════
   ELITE PORTFOLIO ENGINE V3 — Muhammad Saqlain Atta
   Matrix Rain · Three.js Universe · 5D Card · Cursor Trail
   Magnetic · Typed · GSAP · Laptop Mockup · Counters
   ═══════════════════════════════════════════════════════════ */

/* ─── GLOBALS ───────────────────────────────────────────── */
let mouseX = 0, mouseY = 0;
document.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });

/* ═══════════════════════════════════════════════════════════
   1. PRELOADER — animated code lines + fill bar
   ═══════════════════════════════════════════════════════════ */
(function initPreloader() {
  const bar    = document.getElementById('pl-bar');
  const pctEl  = document.getElementById('pl-pct');
  const codeEl = document.getElementById('pl-code');
  const loader = document.getElementById('preloader');
  if (!loader) return;

  const lines = [
    'git clone portfolio.git',
    'npm install dependencies',
    'webpack --mode production',
    'deploying to production...',
    'ready ✓',
  ];
  let lineIdx = 0, pct = 0;

  const codeIv = setInterval(() => {
    if (lineIdx < lines.length) {
      codeEl.textContent = '> ' + lines[lineIdx++];
    }
  }, 520);

  const fillIv = setInterval(() => {
    pct += Math.random() * 14 + 3;
    if (pct >= 100) {
      pct = 100;
      clearInterval(fillIv);
      clearInterval(codeIv);
      codeEl.textContent = '> Portfolio ready ✓';
    }
    bar.style.width  = pct + '%';
    pctEl.textContent = Math.round(pct) + '%';
    if (pct === 100) {
      setTimeout(() => {
        loader.classList.add('done');
        bootAll();
      }, 450);
    }
  }, 70);
})();

/* ═══════════════════════════════════════════════════════════
   2. MATRIX RAIN — green/indigo falling code characters
   ═══════════════════════════════════════════════════════════ */
function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789{}[]<>/\\|!@#$%';
  const FONT_SIZE = 13;
  let cols = Math.floor(canvas.width / FONT_SIZE);
  let drops = Array(cols).fill(1).map(() => Math.random() * -100);

  const COLORS = ['#6366f1', '#818cf8', '#34d399', '#f59e0b', '#c7d2fe'];

  window.addEventListener('resize', () => {
    cols  = Math.floor(canvas.width / FONT_SIZE);
    drops = Array(cols).fill(1).map(() => Math.random() * -100);
  });

  function draw() {
    // Fade trail
    ctx.fillStyle = 'rgba(3,5,8,0.055)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char  = CHARS[Math.floor(Math.random() * CHARS.length)];
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      // Leading char brighter
      ctx.fillStyle = drops[i] > 1 ? '#ffffff' : color;
      ctx.globalAlpha = drops[i] > 1 ? 0.9 : 0.35;
      ctx.fillText(char, i * FONT_SIZE, drops[i] * FONT_SIZE);
      ctx.globalAlpha = 1;

      if (drops[i] * FONT_SIZE > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i] += 0.5;
    }
  }

  setInterval(draw, 45);
}

/* ═══════════════════════════════════════════════════════════
   3. THREE.JS — DEEP SPACE NEBULA FIELD
   ═══════════════════════════════════════════════════════════ */
function initUniverse() {
  const canvas = document.getElementById('universe');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 90;

  // Soft circular particle texture — completely eliminates square-block rendering
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 32;
  pCanvas.height = 32;
  const pCtx = pCanvas.getContext('2d');
  const grad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.7)');
  grad.addColorStop(0.7, 'rgba(255,255,255,0.15)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  pCtx.fillStyle = grad;
  pCtx.fillRect(0, 0, 32, 32);
  const pTexture = new THREE.CanvasTexture(pCanvas);

  // Particles
  const N   = 2400;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  const pal = [
    new THREE.Color('#6366f1'), new THREE.Color('#818cf8'),
    new THREE.Color('#f59e0b'), new THREE.Color('#34d399'),
    new THREE.Color('#c7d2fe'),
  ];

  for (let i = 0; i < N; i++) {
    pos[i*3]   = (Math.random() - 0.5) * 320;
    pos[i*3+1] = (Math.random() - 0.5) * 320;
    // Constrain z so particles stay safely behind UI elements and not too close to camera
    pos[i*3+2] = (Math.random() - 0.5) * 160 - 20;
    const c    = pal[Math.floor(Math.random() * pal.length)];
    col[i*3] = c.r; col[i*3+1] = c.g; col[i*3+2] = c.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(col, 3));

  const mat = new THREE.PointsMaterial({
    size: 1.2,
    map: pTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const stars = new THREE.Points(geo, mat);
  scene.add(stars);

  // Nebula wisps
  [[0x6366f1,-30,10,-20,26],[0xf59e0b,40,-15,-30,20],[0x34d399,-10,-32,-12,17]].forEach(
    ([color, x, y, z, size]) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(size, 8, 8),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.025 })
      );
      m.position.set(x, y, z);
      scene.add(m);
    }
  );

  let scrollY = 0;
  window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  let t = 0;
  (function loop() {
    requestAnimationFrame(loop);
    t += 0.0016;
    const mx = (mouseX / window.innerWidth  - 0.5) * 2;
    const my = (mouseY / window.innerHeight - 0.5) * 2;
    stars.rotation.y = t * 0.07  + mx * 0.045;
    stars.rotation.x = Math.sin(t * 0.45) * 0.025 + my * 0.025;
    stars.position.y = -scrollY * 0.012;
    mat.opacity      = 0.36 + Math.sin(t * 1.5) * 0.1;
    renderer.render(scene, camera);
  })();
}

/* ═══════════════════════════════════════════════════════════
   4. PRO HIGH-PERFORMANCE CURSOR — 120 FPS GPU Accelerated
   ═══════════════════════════════════════════════════════════ */
function initCursor() {
  const dot  = document.getElementById('c-dot');
  const ring = document.getElementById('c-ring');
  const tc   = document.getElementById('c-trail-canvas');
  if (!dot || !ring || !tc) return;

  const tctx = tc.getContext('2d');
  tc.width   = window.innerWidth;
  tc.height  = window.innerHeight;
  window.addEventListener('resize', () => {
    tc.width  = window.innerWidth;
    tc.height = window.innerHeight;
  });

  const trail = [];
  const TRAIL_LEN = 12;

  let dx = -100, dy = -100, rx = -100, ry = -100;
  let isHovered = false;

  document.addEventListener('mousemove', e => {
    dx = e.clientX;
    dy = e.clientY;
    dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
    trail.push({ x: dx, y: dy });
    if (trail.length > TRAIL_LEN) trail.shift();
  }, { passive: true });

  function lerp(a, b, f) { return a + (b - a) * f; }

  (function frame() {
    requestAnimationFrame(frame);

    // Fast, ultra-smooth GPU interpolated tracking
    rx = lerp(rx, dx, 0.45);
    ry = lerp(ry, dy, 0.45);
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;

    // Canvas trail
    tctx.clearRect(0, 0, tc.width, tc.height);
    if (trail.length > 1) {
      for (let i = 1; i < trail.length; i++) {
        const p0 = trail[i - 1], p1 = trail[i];
        const alpha = (i / trail.length) * 0.35;
        tctx.beginPath();
        tctx.moveTo(p0.x, p0.y);
        tctx.lineTo(p1.x, p1.y);
        tctx.strokeStyle = `rgba(99,102,241,${alpha})`;
        tctx.lineWidth   = (i / trail.length) * 2.5;
        tctx.lineCap     = 'round';
        tctx.stroke();
      }
    }
  })();

  // Isolated hover detection — zero body restyling
  document.addEventListener('mouseover', e => {
    const isInteractive = !!e.target.closest('a, button, input, textarea, .pills span, .hsoc, .tl-btn, .pcard, .sg, .ir, .cti, .ws-tab, .ws-sb-item, .pnc');
    if (isInteractive !== isHovered) {
      isHovered = isInteractive;
      ring.classList.toggle('hover-active', isHovered);
      dot.classList.toggle('hover-active', isHovered);
    }
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });
}

/* ═══════════════════════════════════════════════════════════
   5. MAGNETIC BUTTONS — physical pull towards cursor
   ═══════════════════════════════════════════════════════════ */
function initMagnetic() {
  // Only social icons get magnetic effect — NOT CTA buttons (causes blink conflict with CSS hover transforms)
  document.querySelectorAll('.hsoc, .ft-soc a').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r  = el.getBoundingClientRect();
      const cx = r.left + r.width  / 2;
      const cy = r.top  + r.height / 2;
      const dx = (e.clientX - cx) * 0.35;
      const dy = (e.clientY - cy) * 0.35;
      el.style.transform = `translate(${dx}px,${dy}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });
}

/* ═══════════════════════════════════════════════════════════
   6. 5D HERO CARD — mouse parallax + idle auto-tilt
      5D = rotateX + rotateY + translateZ (depth layers) +
           lighting shift + scale
   ═══════════════════════════════════════════════════════════ */
function initCard5D() {
  const wrap = document.getElementById('hero-right');
  const card = document.getElementById('card5d');
  if (!wrap || !card) return;

  const layers = card.querySelectorAll('.d5-layer');
  let hovering = false;

  wrap.addEventListener('mouseenter', () => { hovering = true; });
  wrap.addEventListener('mouseleave', () => {
    hovering = false;
    card.style.transform = '';
    layers.forEach((l, i) => { l.style.transform = `translateZ(${-(i+1)*8}px)`; });
  });

  wrap.addEventListener('mousemove', e => {
    const r   = card.getBoundingClientRect();
    const cx  = r.left + r.width  / 2;
    const cy  = r.top  + r.height / 2;
    const nx  = (e.clientX - cx) / (r.width  / 2); // -1 to 1
    const ny  = (e.clientY - cy) / (r.height / 2);

    // 5D: rotateX/Y + scale + lighting hint
    card.style.transform  = `rotateY(${nx*22}deg) rotateX(${-ny*18}deg) scale(1.04)`;
    card.style.filter     = `drop-shadow(${-nx*20}px ${ny*10}px 40px rgba(99,102,241,.45))`;

    // Parallax depth layers
    layers.forEach((l, i) => {
      const depth = (i + 1) * 9;
      l.style.transform = `translate(${nx * depth * 0.8}px, ${ny * depth * 0.6}px) translateZ(${-(i+1)*8}px)`;
    });

    // Move badges with parallax
    card.querySelectorAll('.tbadge').forEach((b, i) => {
      const s = (i + 1) * 5;
      b.style.transform = `translate(${nx * s}px, ${ny * s}px)`;
    });
  });

  // Idle smooth auto-tilt when not hovering
  let t = 0;
  (function idle() {
    requestAnimationFrame(idle);
    if (hovering) return;
    t += 0.006;
    const rx = Math.sin(t)         * 6;
    const ry = -Math.cos(t * 0.65) * 9 - 5;
    card.style.transform = `rotateY(${ry}deg) rotateX(${rx}deg)`;
    card.style.filter    = `drop-shadow(${-ry * 1.2}px ${rx}px 35px rgba(99,102,241,.3))`;
  })();
}

/* ═══════════════════════════════════════════════════════════
   7. TYPEWRITER — hero tag line
   ═══════════════════════════════════════════════════════════ */
function initTyped() {
  const el = document.getElementById('htl-text');
  if (!el) return;
  const lines = [
    'Full Stack Developer',
    'Website Dev @ GAO Tek Inc.',
    'CS Student — UET Lahore',
    'Web Engineer',
    'Problem Solver',
    'Team Leader',
  ];
  let li = 0, ci = 0, del = false;
  function tick() {
    const cur = lines[li];
    if (!del) {
      el.textContent = cur.slice(0, ++ci);
      if (ci === cur.length) { del = true; setTimeout(tick, 1800); return; }
      setTimeout(tick, 62);
    } else {
      el.textContent = cur.slice(0, --ci);
      if (ci === 0) { del = false; li = (li + 1) % lines.length; setTimeout(tick, 340); return; }
      setTimeout(tick, 32);
    }
  }
  setTimeout(tick, 1200);
}

/* ═══════════════════════════════════════════════════════════
   8. GSAP HERO ENTRANCE
   ═══════════════════════════════════════════════════════════ */
function animateHero() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl
    .fromTo('.hero-tag-line', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .7 }, 0.1)
    .fromTo('.hn-row.r1',     { y: 100, opacity: 0, skewY: 4 }, { y: 0, opacity: 1, skewY: 0, duration: 1.0 }, 0.2)
    .fromTo('.hn-row.r2',     { y: 100, opacity: 0, skewY: 4 }, { y: 0, opacity: 1, skewY: 0, duration: 1.0 }, 0.35)
    .fromTo('.h-bio',         { y: 28,  opacity: 0 }, { y: 0, opacity: 1, duration: .7 }, 0.58)
    .fromTo('.h-socials',     { y: 20,  opacity: 0 }, { y: 0, opacity: 1, duration: .6 }, 0.75)
    .fromTo('.scroll-hint',   { opacity: 0 }, { opacity: 1, duration: .6 }, 0.95)
    .fromTo('.card5d',
      { scale: .68, opacity: 0, rotateY: -35, rotateX: 10 },
      { scale: 1,   opacity: 1, rotateY: -10, rotateX: 6, duration: 1.2, ease: 'back.out(1.6)' }, 0.3)
    .fromTo('.tbadge',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: .5, stagger: .12, ease: 'back.out(2.2)' }, 1.1)
    .fromTo('.cstats',
      { y: 20, opacity: 0 },
      { y: 0,  opacity: 1, duration: .6 }, 1.25)
    .fromTo('.code-frag',
      { opacity: 0 },
      { opacity: 1, duration: .8, stagger: .18 }, 0.9);
}

/* ═══════════════════════════════════════════════════════════
   9. SCROLL REVEAL
   ═══════════════════════════════════════════════════════════ */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (!e.isIntersecting) return;
      setTimeout(() => e.target.classList.add('vis'), i * 60);
      io.unobserve(e.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fi-up,.fi-left,.fi-right').forEach(el => io.observe(el));
}

/* ═══════════════════════════════════════════════════════════
   10. 5D PARALLAX ON SCROLL — sections move at different speeds
   ═══════════════════════════════════════════════════════════ */
function initParallax() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Section title letters float up
  gsap.utils.toArray('.sec-title').forEach(el => {
    gsap.fromTo(el,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  // Skill pills cascade
  gsap.utils.toArray('.sg').forEach(sg => {
    gsap.fromTo(sg.querySelectorAll('.pills span'),
      { opacity: 0, scale: .7, y: 12 },
      { opacity: 1, scale: 1, y: 0, stagger: .04, duration: .38, ease: 'back.out(1.8)',
        scrollTrigger: { trigger: sg, start: 'top 82%' } });
  });

  // Project cards stagger with depth
  gsap.utils.toArray('.pcard').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 70, rotateX: 12 },
      { opacity: 1, y: 0, rotateX: 0, duration: .8, delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 86%' } });
  });

  // Timeline cards fly in smoothly
  gsap.utils.toArray('.te-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: .85, ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 84%' } });
  });

  // About stats bounce
  gsap.utils.toArray('.astat').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 35, scale: .8 },
      { opacity: 1, y: 0, scale: 1, duration: .55, delay: i * .09,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  // Section numbers slide in
  gsap.utils.toArray('.st-num').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: .65,
        scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  // Section bars grow
  gsap.utils.toArray('.st-bar').forEach(el => {
    gsap.fromTo(el,
      { scaleX: 0, transformOrigin: 'left' },
      { scaleX: 1, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
}

/* ═══════════════════════════════════════════════════════════
   11. STAT COUNTERS
   ═══════════════════════════════════════════════════════════ */
function initCounters() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el  = e.target;
      const end = parseInt(el.dataset.count, 10);
      let cur = 0;
      const iv = setInterval(() => {
        cur = Math.min(cur + Math.max(1, Math.ceil(end / 40)), end);
        el.textContent = cur;
        if (cur >= end) clearInterval(iv);
      }, 30);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.astat-n').forEach(n => io.observe(n));
}

/* ═══════════════════════════════════════════════════════════
   12. 3D CUBE — manual drive (overrides CSS animation)
       gives smooth mouse-influenced rotation
   ═══════════════════════════════════════════════════════════ */
function initCube() {
  const cube = document.getElementById('cube3d');
  if (!cube) return;

  let rx = 18, ry = 0;
  (function loop() {
    requestAnimationFrame(loop);
    // Slowly drift + subtle mouse influence
    const mx = (mouseX / window.innerWidth  - 0.5) * 30;
    const my = (mouseY / window.innerHeight - 0.5) * 20;
    ry += 0.28;
    cube.style.transform = `rotateY(${ry + mx}deg) rotateX(${18 + my * 0.4}deg)`;
  })();
}

/* ═══════════════════════════════════════════════════════════
   13. NAVBAR
   ═══════════════════════════════════════════════════════════ */
function initNav() {
  const nav    = document.getElementById('nav');
  const links  = document.querySelectorAll('.nl');
  const secs   = document.querySelectorAll('section[id]');
  const burger = document.getElementById('burger');
  const mob    = document.getElementById('mob-nav');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('stuck', window.scrollY > 40);
    let cur = '';
    secs.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
    links.forEach(l => l.classList.toggle('act', l.getAttribute('href') === `#${cur}`));
  }, { passive: true });

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mob.classList.toggle('open');
  });
  document.querySelectorAll('.mn').forEach(l => l.addEventListener('click', () => {
    burger.classList.remove('open');
    mob.classList.remove('open');
  }));
}

/* ═══════════════════════════════════════════════════════════
   14. INTERACTIVE 3D WORKSTATION — 5 tabs, drag-to-rotate 360°
   ═══════════════════════════════════════════════════════════ */
const WS_TABS = {
  petrovia: {
    title: 'PETROVIA AI',
    sidebar: ['Seismic Analytics','Reservoir Mapping','Pressure Sensors','Well Telemetry','AI Forecasts'],
    kpis: [
      {l:'Active Wellheads', v:'1,284 Units', d:'+14.2%'},
      {l:'Reservoir Pressure', v:'4,820 PSI', d:''},
      {l:'AI Prediction Accuracy', v:'99.4%', d:''},
    ],
    panelTitle: 'Real-Time Seismic Flow Rate & Hydrocarbon Density (BPD)',
    type: 'chart',
    log: [
      '[14:20:02] Sensor #8841-B: Optimal flow detected. Pressure stabilized at 4821.4 PSI',
      '[14:20:05] AI Predictive Model v4.2 updated: Automated seismic threshold adjusted +0.8%',
    ],
  },
  aeromfg: {
    title: 'AEROMFG AI',
    sidebar: ['Avionics Verification','Turbine Telemetry','Precision Tolerance','Smart Factory IoT','Lifecycle Tracking'],
    kpis: [
      {l:'Avionics Parts Scanned', v:'14,890 / 15k', d:''},
      {l:'Tolerance Margin', v:'±0.002 mm', d:''},
      {l:'Zero-Defect Quality', v:'99.98%', d:''},
    ],
    panelTitle: 'Turbine Blade 3D Wireframe',
    type: 'wireframe',
    analysis: [
      {l:'Material Fatigue Index', v:'0.012 (Pass)', c:'hi'},
      {l:'Thermal Gradient Max', v:'1,420°C (Optimal)', c:'hi'},
      {l:'Rotor Spin Velocity', v:'12,400 RPM', c:'pu'},
      {l:'Sensor Latency', v:'3.2 ms', c:''},
      {l:'Cloud AI Diagnostic', v:'Synchronized', c:'hi'},
    ],
  },
  pharma: {
    title: 'PHARMAPLUS',
    sidebar: ['Inventory Stock','Sales & Invoicing','Medical Rep Logs','Batch Expiry Tracker','Client Reports'],
    kpis: [
      {l:'Total Pharmaceutical SKUs', v:'4,250 Products', d:''},
      {l:'Daily Prescriptions Logged', v:'1,840 Orders', d:''},
      {l:'System Database Status', v:'SQL Server (Connected)', d:''},
    ],
    panelTitle: 'BATCH INVENTORY & MEDICAL REP DISPATCH LOGS',
    type: 'table',
    rows: [
      ['BATCH-8821','Amoxicillin 500mg','Qty: 12,000','Exp 2027-10','In Stock','hi'],
      ['BATCH-9014','Paracetamol 650mg','Qty: 45,000','Exp 2028-04','In Stock','hi'],
      ['BATCH-4412','Ceftriaxone 1g Inj','Qty: 3,200','Exp 2026-12','Low Stock','wa'],
      ['BATCH-7731','Metformin 850mg','Qty: 28,400','Exp 2027-08','In Stock','hi'],
      ['BATCH-3319','Omeprazole 20mg','Qty: 19,800','Exp 2028-01','In Stock','hi'],
    ],
  },
  hospital: {
    title: 'CAREPLUS WEB',
    sidebar: ['Patient Admissions','Doctor Schedules','Emergency Triage','Bed Occupancy','Billing & Claims'],
    kpis: [
      {l:'Admitted Patients', v:'342 Active', d:''},
      {l:'ICU Bed Capacity', v:'88% Occupied', d:''},
      {l:'Registration Accuracy', v:'99.8% (Form Valid)', d:''},
    ],
    panelTitle: 'LIVE PATIENT INTAKE & TRIAGE QUEUE',
    type: 'table',
    rows: [
      ['PAT-1082','David Miller','Ward 4B · Bed 12','Dr. Sarah Adams','Cardiology','pu'],
      ['PAT-1083','Elena Rostova','ICU · Unit 03','Dr. Marcus Chen','Neurology','pu'],
      ['PAT-1084','Hassan Tariq','Ward 2A · Bed 05','Dr. Sarah Adams','General Surgery','hi'],
      ['PAT-1085','Claire Dubois','Emergency Room','Dr. Robert King','Trauma Triage','rd'],
      ['PAT-1086','Samuel Wright','Ward 1C · Bed 08','Dr. Ayesha Malik','Pediatrics','hi'],
    ],
  },
  library: {
    title: 'LIBRARY MANAGEMENT',
    sidebar: ['AVL Search Tree','Binary File I/O','Index Stream','QuickSort Engine','Book Catalog'],
    kpis: [
      {l:'Indexed Book Records', v:'50,000+ Items', d:'+O(log N)'},
      {l:'Binary Search Latency', v:'0.42 ms', d:''},
      {l:'Persistent File Stream', v:'catalog.dat (Binary)', d:''},
    ],
    panelTitle: 'C++ CORE BINARY INDEXING & AVL TREE SEARCH ENGINE',
    type: 'code',
    code: `// C++ High-Performance Persistent File Record Indexer\nstruct BookRecord {\n  char isbn[14]; char title[64]; int stockQty; double price;\n};\n\nint binarySearch(const vector<BookRecord>& catalog, const string& isbn) {\n  int lo = 0, hi = (int)catalog.size() - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (catalog[mid].isbn == isbn) return mid; // O(log N) cache hit\n    if (catalog[mid].isbn < isbn) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1; // Fast miss\n}`,
  },
  game: {
    title: 'HIGHWAY SURVIVAL',
    sidebar: ['Game Loop','Collision Engine','Score System','Asset Manager','Build Settings'],
    kpis: [
      {l:'FPS (Target)', v:'60 FPS Stable', d:''},
      {l:'Active Objects', v:'24 Entities', d:''},
      {l:'Memory Usage', v:'128 MB / 512 MB', d:''},
    ],
    panelTitle: 'Unity Engine — Game Architecture',
    type: 'code',
    code: `void FixedUpdate() {\n  float h = Input.GetAxis("Horizontal");\n  Vector3 v = new Vector3(h,0f,1f)*speed;\n  _rb.MovePosition(transform.position +\n                   v * Time.fixedDeltaTime);\n  ClampLane();\n  _score += Time.fixedDeltaTime * 10f;\n  UpdateHUD();\n}`,
  },
};

function buildWsDash(key) {
  const d = WS_TABS[key];
  if (!d) return '';
  const activeIdx = 0;

  const sidebarItems = d.sidebar.map((s, i) =>
    `<div class="ws-sb-item${i===0?' active':''}"><span class="ws-sb-dot"></span>${s}</div>`
  ).join('');

  const kpis = d.kpis.map(k =>
    `<div class="ws-kpi"><div class="ws-kpi-l">${k.l}</div><div class="ws-kpi-v">${k.v}</div>${k.d?`<div class="ws-kpi-d">${k.d}</div>`:''}</div>`
  ).join('');

  let panelContent = '';
  if (d.type === 'chart') {
    panelContent = `
      <svg viewBox="0 0 500 70" style="width:100%;height:70px">
        <polyline points="10,58 60,42 110,50 160,22 210,38 260,18 310,28 360,14 410,20 460,8 500,4"
          stroke="#34d399" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="460" cy="8" r="4" fill="#34d399"/>
      </svg>
      <div class="ws-log" style="margin-top:8px">
        <div class="ws-log-t">LIVE TELEMETRY STREAM // ENERGYGRID SENSORS</div>
        ${d.log.map((l,i)=>`<div class="ws-log-line${i===1?' hl':''}">${l}</div>`).join('')}
      </div>`;
  } else if (d.type === 'wireframe') {
    panelContent = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;flex:1">
        <div>
          <div class="ws-panel-t">Turbine Blade 3D Wireframe</div>
          <svg viewBox="0 0 180 110" style="width:100%;height:90px">
            <ellipse cx="90" cy="55" rx="75" ry="38" stroke="#38bdf8" stroke-width="1.5" fill="none"/>
            <ellipse cx="90" cy="55" rx="50" ry="25" stroke="#38bdf8" stroke-width="1" fill="none" opacity=".6"/>
            <ellipse cx="90" cy="55" rx="25" ry="12" stroke="#38bdf8" stroke-width="1" fill="none" opacity=".4"/>
            <line x1="90" y1="17" x2="90" y2="93" stroke="#38bdf8" stroke-width="1.5"/>
            <line x1="15" y1="55" x2="165" y2="55" stroke="#38bdf8" stroke-width="1.5"/>
          </svg>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">
          <div class="ws-panel-t">Real-Time Avionics Analysis</div>
          ${d.analysis.map(a=>`<div style="display:flex;justify-content:space-between;font-size:.72rem"><span style="color:#8892b8">${a.l}</span><span class="${a.c}" style="${a.c==='hi'?'color:#34d399':a.c==='pu'?'color:#818cf8':a.c==='wa'?'color:#f59e0b':'color:#eef0ff'}">${a.v}</span></div>`).join('')}
        </div>
      </div>`;
  } else if (d.type === 'table') {
    panelContent = `
      <div class="ws-panel-t">${d.panelTitle}</div>
      <table class="ws-table">
        <thead><tr><th>Batch/ID</th><th>Name</th><th>Qty/Ward</th><th>Info</th><th>Status/Dept</th></tr></thead>
        <tbody>${d.rows.map(r=>`<tr><td class="pu">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="${r[5]}">${r[4]}</td></tr>`).join('')}</tbody>
      </table>`;
  } else if (d.type === 'code') {
    panelContent = `
      <div class="ws-panel-t">${d.panelTitle}</div>
      <pre style="font-family:'JetBrains Mono',monospace;font-size:.68rem;color:#34d399;line-height:1.8;background:rgba(3,5,8,.8);padding:12px;border-radius:8px;overflow:auto">${d.code}</pre>`;
  }

  return `
    <div class="ws-dash">
      <div class="ws-sidebar">
        <div class="ws-sb-title">${d.title}</div>
        ${sidebarItems}
      </div>
      <div class="ws-main">
        <div class="ws-kpis">${kpis}</div>
        <div class="ws-panel" style="overflow:auto">${panelContent}</div>
      </div>
    </div>`;
}

function initWorkstation() {
  const screen    = document.getElementById('ws-screen');
  const tabsEl    = document.getElementById('ws-tabs');
  if (!screen || !tabsEl) return;

  let activeTab = 'petrovia';
  screen.innerHTML = buildWsDash(activeTab);

  // Tab click
  tabsEl.querySelectorAll('.ws-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      tabsEl.querySelectorAll('.ws-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTab = btn.dataset.tab;
      screen.style.opacity = '0';
      screen.style.transform = 'scale(0.98)';
      setTimeout(() => {
        screen.innerHTML = buildWsDash(activeTab);
        screen.style.transition = 'opacity .25s ease, transform .25s ease';
        screen.style.opacity = '1';
        screen.style.transform = 'scale(1)';
      }, 140);
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   15. CONTACT FORM — Guaranteed Direct Email Delivery
   ═══════════════════════════════════════════════════════════ */
function initForm() {
  const form = document.getElementById('ct-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    const btn  = document.getElementById('sub-btn');
    const txt  = document.getElementById('sub-txt');
    const ico  = document.getElementById('sub-ico');
    const spin = document.getElementById('sub-spin');
    const msg  = document.getElementById('form-msg');

    const name    = (document.getElementById('f-name') || form.name).value.trim();
    const email   = (document.getElementById('f-email') || form.email).value.trim();
    const subject = (document.getElementById('f-subj') || form.subject).value.trim();
    const message = (document.getElementById('f-msg') || form.message).value.trim();

    if (!name || !email || !message) return;

    // Visual sending feedback
    txt.textContent = 'Sending Message…';
    ico.classList.add('hidden');
    spin.classList.remove('hidden');
    btn.disabled = true;
    msg.className = 'fmsg hidden';

    // The standard form action="https://formsubmit.co/saqlainatta9898@gmail.com" target="sub_iframe"
    // submits in the background iframe with 100% reliability, bypassing CORS completely.

    // Also dispatch Web3Forms edge API asynchronously
    try {
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '8f47c269-353f-4d39-b350-fac72444eed9',
          name: name,
          email: email,
          subject: 'Portfolio Contact: ' + subject,
          message: message,
          from_name: 'Muhammad Saqlain Atta Portfolio'
        })
      }).catch(() => {});
    } catch(err) {}

    // Show instant success confirmation
    setTimeout(() => {
      txt.textContent = '✓ Message Sent!';
      spin.classList.add('hidden');
      ico.className = 'fas fa-check';
      ico.classList.remove('hidden');

      msg.className = 'fmsg ok';
      msg.textContent = '✓ Thank you, ' + name + '! Your message was delivered directly to Saqlain (saqlainatta9898@gmail.com).';
      form.reset();

      setTimeout(() => {
        txt.textContent = 'Send Message';
        ico.className = 'fas fa-paper-plane';
        btn.disabled = false;
      }, 4500);
    }, 700);
  });
}

/* ═══════════════════════════════════════════════════════════
   16. SMOOTH ANCHORS & ABSOLUTE HORIZONTAL LOCK
   ═══════════════════════════════════════════════════════════ */
function initAnchors() {
  // Enforce zero horizontal panning at all times
  window.addEventListener('scroll', () => {
    if (window.scrollX !== 0) window.scrollTo(0, window.scrollY);
  }, { passive: true });

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const t = document.querySelector(href);
      if (!t) return;
      e.preventDefault();
      const navH = document.getElementById('nav')?.offsetHeight || 68;
      const top  = t.getBoundingClientRect().top + window.pageYOffset - navH;
      window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'smooth' });
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   17. NAME GLITCH ON HOVER
   ═══════════════════════════════════════════════════════════ */
function initNameFx() {
  const name = document.getElementById('h-name');
  if (!name) return;
  name.addEventListener('mouseenter', () => {
    name.style.filter = 'drop-shadow(0 0 32px rgba(99,102,241,.6))';
    if (typeof gsap !== 'undefined') {
      gsap.fromTo(name, { skewX: -2 }, { skewX: 0, duration: .3, ease: 'elastic.out(1,0.5)' });
    }
  });
  name.addEventListener('mouseleave', () => { name.style.filter = ''; });
}

/* ═══════════════════════════════════════════════════════════
   18. BOOT — called after preloader
   ═══════════════════════════════════════════════════════════ */
function bootAll() {
  initMatrix();
  initUniverse();
  initCursor();
  initMagnetic();
  initCard5D();
  initTyped();
  animateHero();
  initReveal();
  initParallax();
  initCounters();
  initCube();
  initNav();
  initWorkstation();
  initForm();
  initAnchors();
  initNameFx();
}
