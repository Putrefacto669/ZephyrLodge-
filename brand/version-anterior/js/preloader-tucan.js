/* =========================================================
   Preloader de Zephyr Lodge: tucán pico iris dibujado a mano.
   Se carga justo después del markup del preloader para que la
   animación arranque antes de que se pinte el resto de la página.
   El progreso sigue la carga real (imágenes, fuentes y "load").
   ========================================================= */
(() => {
  const root = document.querySelector('.preloader.zt');
  if (!root) return;

  const $ = (sel) => root.querySelector(sel);
  const NS = 'http://www.w3.org/2000/svg';
  const rand = (min, max) => Math.random() * (max - min) + min;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tiempos (ms)
  const MIN_FIRST_VISIT = 1200; // deja ver al tucán dibujarse y volar la primera vez
  const MIN_REPEAT_VISIT = 400; // recargas dentro de la misma sesión
  const MAX_WAIT = 3500;        // nunca bloquear la página más que esto

  let seen = false;
  try {
    seen = sessionStorage.getItem('zt-seen') === '1';
    sessionStorage.setItem('zt-seen', '1');
  } catch (e) { /* almacenamiento bloqueado: se trata como primera visita */ }

  const minTime = reduceMotion ? 0 : (seen ? MIN_REPEAT_VISIT : MIN_FIRST_VISIT);
  const t0 = performance.now();
  const timers = [];

  document.documentElement.classList.add('zt-loading');

  // ---------- Paleta (la del sitio) ----------
  const C = {
    plumaje: '#0f2619',
    plumajeLejano: '#081710',
    pecho: '#ffc93c',
    lima: '#8fd14f',
    naranja: '#f26b1d',
    magenta: '#d6336c',
    turquesa: '#0a86b8',
    punta: '#d6336c',
  };

  // ---------- Tucán pico iris (Ramphastos sulfuratus), mirando a la derecha ----------
  const BODY = {
    shapes: [
      { d: 'M48 70 L14 60 Q9 68 15 74 Q7 80 12 87 L48 82 Z', fill: C.plumaje, hatch: true },
      { d: 'M44 74 C52 56 92 50 114 58 C126 63 128 80 116 88 C98 98 62 96 44 82 C40 79 40 77 44 74 Z', fill: C.plumaje, hatch: true },
      { d: 'M108 62 C108 50 118 46 128 48 C138 50 140 62 136 72 C132 80 118 82 112 76 C108 72 108 66 108 62 Z', fill: C.plumaje, hatch: true },
      { d: 'M106 68 C110 84 126 90 136 74 C137 68 134 64 131 64 C124 70 114 72 106 68 Z', fill: C.pecho },
      { d: 'M44 80 C50 87 58 89 66 86 C58 82 52 80 44 80 Z', fill: C.magenta },
      // Pico: base lima, franja naranja, mandíbula con azul y punta magenta
      { d: 'M134 54 C150 46 172 50 190 64 C172 64 152 64 136 66 Z', fill: C.lima },
      { d: 'M152 49 C157 48.6 162 49.4 166 51 C166 55 166 60 166 64 C161 64 156 64 152 64.4 C152 59 152 54 152 49 Z', fill: C.naranja },
      { d: 'M136 66 C152 64 172 64 190 64 C178 74 154 78 136 74 Z', fill: C.lima },
      { d: 'M136 66 C142 65.6 148 65.2 154 65 C152 70 148 73.5 140 75 C138 72 137 69 136 66 Z', fill: C.turquesa },
      { d: 'M180 57 C185 59 188 62 190 64 C186 68 182 70 177 71 C181 67 182 62 180 57 Z', fill: C.punta },
      { d: 'M122 57 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0', fill: C.lima },
    ],
    details: [
      'M138 59 C153 54 170 55 185 61',
      { d: 'M108 73 C113 84 125 89 134 78', color: C.magenta, width: 2.4 },
      'M70 66 q6 -3 12 0',
      'M58 75 q6 -3 12 0',
      'M84 78 q6 -3 12 0',
      'M18 66 L44 72',
      'M16 80 L44 78',
      'M94 90 l5 7 M98 90 l2 8',
    ],
    dots: [{ cx: 127, cy: 57, r: 1.8 }, { cx: 128, cy: 56, r: 0.6, fill: '#0f2619' }],
  };

  const EYELID = {
    shapes: [{ d: 'M121.4 57 a5.6 5.6 0 1 0 11.2 0 a5.6 5.6 0 1 0 -11.2 0', fill: C.plumaje }],
    details: ['M121.8 57.5 q5.2 2.6 10.4 0'],
  };

  // Poses del aleteo: arriba → medio-alto → medio → medio-bajo → abajo
  const WINGS = [
    { d: 'M78 64 C72 44 80 22 100 6 C104 14 106 30 104 44 C103 52 101 58 100 64 Z',
      details: ['M85 57 C85 42 90 28 98 16', 'M93 60 C95 46 98 32 101 22'], dy: 3, rot: 2 },
    { d: 'M78 64 C66 46 56 30 42 18 C56 19 74 27 86 40 C94 48 98 56 100 63 Z',
      details: ['M54 24 C66 32 78 44 89 56', 'M64 24 C76 32 87 44 95 56'], dy: 2, rot: 1 },
    { d: 'M78 64 C66 54 52 46 32 44 C40 39 54 37 66 40 C82 44 94 52 100 62 Z',
      details: ['M46 43 C60 45 74 51 86 59', 'M58 41 C70 44 82 50 92 57'], dy: 0, rot: 0 },
    { d: 'M78 65 C66 72 54 82 38 92 C54 93 72 87 86 79 C94 75 98 70 100 65 Z',
      details: ['M50 88 C62 84 76 78 88 71', 'M62 86 C74 82 85 76 94 69'], dy: -2, rot: -1 },
    { d: 'M78 66 C78 84 86 102 96 120 C102 112 104 96 104 84 C104 76 102 70 100 66 Z',
      details: ['M86 76 C88 90 92 104 96 114', 'M94 72 C96 86 98 98 100 108'], dy: -3, rot: -2 },
  ];
  const SEQUENCE = [0, 1, 2, 3, 4, 3, 2, 1];

  let strokeIndex = 0;

  function el(tag, attrs = {}, parent) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (parent) parent.appendChild(node);
    return node;
  }

  function line(detail, parent, thin = false) {
    const { d, color, width } = typeof detail === 'string' ? { d: detail } : detail;
    const p = el('path', { d, class: thin ? 'zt-ln zt-ln--thin' : 'zt-ln', pathLength: 1 }, parent);
    p.style.setProperty('--i', strokeIndex++);
    if (color) { p.style.stroke = color; p.style.opacity = 1; }
    if (width) p.style.strokeWidth = width;
    return p;
  }

  // Pieza = relleno descolocado + tramado + línea + línea fantasma
  function drawPart(parent, shapes, details = [], dots = []) {
    const fills = el('g', { class: 'zt-fills', transform: 'translate(2.5 2)' }, parent);
    const hatch = el('g', { class: 'zt-hatch' }, parent);
    const lines = el('g', { class: 'zt-lines' }, parent);

    shapes.forEach((s) => {
      el('path', { d: s.d, fill: s.fill, class: 'zt-fl' }, fills);
      if (s.hatch) el('path', { d: s.d, fill: 'url(#zt-hatch-pat)' }, hatch);
      line(s.d, lines);
    });
    details.forEach((d) => line(d, lines, true));
    dots.forEach(({ fill, ...c }) => {
      const dot = el('circle', { ...c, class: 'zt-dot' }, lines);
      if (fill) dot.style.fill = fill;
    });

    const ghost = lines.cloneNode(true);
    ghost.setAttribute('class', 'zt-ghost');
    ghost.setAttribute('transform', 'translate(-1.2 0.8)');
    parent.appendChild(ghost);
  }

  const toucanWrap = $('.zt-toucan-wrap');
  const toucanSvg = $('.zt-toucan');
  const body = $('.zt-toucan__body');

  const farFrames = WINGS.map((w) => {
    const g = el('g', { class: 'zt-frame zt-far', transform: 'translate(16 1) scale(.88)' }, body);
    drawPart(g, [{ d: w.d, fill: C.plumajeLejano }], w.details.slice(0, 1));
    return g;
  });

  drawPart(body, BODY.shapes, BODY.details, BODY.dots);

  const eyelid = el('g', { class: 'zt-eyelid' }, body);
  drawPart(eyelid, EYELID.shapes, EYELID.details);

  const nearFrames = WINGS.map((w) => {
    const g = el('g', { class: 'zt-frame' }, body);
    drawPart(g, [{ d: w.d, fill: C.plumaje, hatch: true }], w.details);
    return g;
  });

  // ---------- Aleteo a 12 fps (20 fps al salir volando) + parpadeo ----------
  let frameStep = 0;
  let leaving = false;
  let nextBlink = 18;
  let blinkTicks = 0;
  let running = true;

  function showFrame() {
    const idx = SEQUENCE[frameStep % SEQUENCE.length];
    nearFrames.forEach((f, i) => f.classList.toggle('is-on', i === idx));
    farFrames.forEach((f, i) => f.classList.toggle('is-on', i === idx));
    const { dy, rot } = WINGS[idx];
    body.setAttribute('transform', `translate(0 ${dy}) rotate(${rot} 90 72)`);

    if (blinkTicks > 0) blinkTicks--;
    else if (--nextBlink <= 0) { blinkTicks = 2; nextBlink = Math.round(rand(24, 50)); }
    eyelid.classList.toggle('is-on', blinkTicks > 0);

    frameStep++;
  }

  function flap() {
    if (!running) return;
    showFrame();
    setTimeout(flap, leaving ? 1000 / 20 : 1000 / 12);
  }

  showFrame();
  if (!reduceMotion) setTimeout(flap, 1000 / 12);

  // ---------- "Line boil" ----------
  const turbA = document.querySelector('#zt-sketch feTurbulence');
  const turbB = document.querySelector('#zt-sketch-ghost feTurbulence');
  let seed = 0;
  if (!reduceMotion) {
    timers.push(setInterval(() => {
      seed = (seed + 1) % 3;
      turbA.setAttribute('seed', 1 + seed);
      turbB.setAttribute('seed', 11 + seed);
    }, 125));
  }

  // ---------- Montañas, pinos y hierba ----------
  const wobble = (v, a = 2) => (v + rand(-a, a)).toFixed(1);

  function hills() {
    const W = 420, H = 80, edge = 48;
    const pts = [[0, edge]];
    let x = 0;
    while (x < W - 60) {
      x += rand(35, 70);
      pts.push([x, rand(8, 50)]);
    }
    pts.push([W, edge]); // mismo alto en ambos extremos → bucle sin cortes
    const ridge = pts.map(([px, py]) => `${px.toFixed(1)} ${py.toFixed(1)}`).join(' L');
    // Unos trazos de sombreado en las laderas
    const shading = pts.slice(1, -1).map(([px, py]) =>
      `M${(px - 6).toFixed(1)} ${(py + 10).toFixed(1)} l-8 14 M${(px + 2).toFixed(1)} ${(py + 14).toFixed(1)} l-7 12`).join(' ');
    return `
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 ${H} L${ridge} L${W} ${H} Z" fill="currentColor" stroke="#f4ecd2" stroke-opacity=".2" stroke-width="1.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        <path d="${shading}" stroke="#f4ecd2" stroke-opacity=".12" stroke-width="1" fill="none" vector-effect="non-scaling-stroke"/>
      </svg>`;
  }

  function pine(h) {
    const w = h * 0.6;
    const tiers = [
      [30, 0, 50, 38, 10, 38],
      [30, 18, 56, 62, 4, 62],
      [30, 40, 60, 86, 0, 86],
    ].map((t) => t.map((v) => wobble(v)).join(' '));
    return `
      <svg width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="0 0 60 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M${wobble(28, 1)} 84 L${wobble(28, 1)} 100 M${wobble(32, 1)} 84 L${wobble(32, 1)} 100" stroke="#f4ecd2" stroke-opacity=".3" stroke-width="1.5"/>
        ${tiers.map((p) => `<polygon points="${p}" fill="currentColor" stroke="#f4ecd2" stroke-opacity=".22" stroke-width="1.2" stroke-linejoin="round"/>`).join('')}
      </svg>`;
  }

  function grass() {
    const h = rand(6, 12);
    return `
      <svg width="14" height="${h.toFixed(1)}" viewBox="0 0 14 12" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 12 Q${wobble(3)} 6 ${wobble(1)} 0 M7 12 Q${wobble(7)} 5 ${wobble(8)} 0 M12 12 Q${wobble(11)} 6 ${wobble(13)} 1"
              fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
      </svg>`;
  }

  const sceneWidth = $('.zt-scene').clientWidth || 420;
  root.querySelectorAll('.zt-layer').forEach((layer) => {
    const kind = layer.dataset.kind;
    const count = Number(layer.dataset.count) || 8;
    const min = Number(layer.dataset.min) || 50;
    const max = Number(layer.dataset.max) || 90;
    const speed = Number(layer.dataset.speed) || 10;
    const scale = sceneWidth / 420;

    let items = '';
    if (kind === 'hills') items = hills();
    else for (let i = 0; i < count; i++) items += kind === 'grass' ? grass() : pine(rand(min, max) * scale);

    layer.innerHTML = `<div class="zt-strip">${items}</div><div class="zt-strip">${items}</div>`;
    layer.style.setProperty('--speed', `${speed}s`);
    layer.style.setProperty('--steps', `steps(${Math.round(speed * 12)})`);
  });

  // ---------- Luciérnagas ----------
  const fireflies = $('.zt-fireflies');
  for (let i = 0; i < 12; i++) {
    const f = document.createElement('span');
    f.style.left = `${rand(4, 96)}%`;
    f.style.top = `${rand(8, 72)}%`;
    f.style.setProperty('--d', `${rand(2.5, 5).toFixed(2)}s`);
    f.style.setProperty('--delay', `${rand(-5, 0).toFixed(2)}s`);
    f.style.setProperty('--dx', `${rand(-16, 16).toFixed(0)}px`);
    f.style.setProperty('--dy', `${rand(-18, 8).toFixed(0)}px`);
    fireflies.appendChild(f);
  }

  // ---------- Hojas ----------
  const LEAF_COLORS = [C.lima, C.pecho, C.naranja, '#5f8f4a'];
  const leaves = $('.zt-leaves');
  for (let i = 0; i < 6; i++) {
    const leaf = document.createElement('span');
    const dur = rand(6, 10);
    leaf.innerHTML = `
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M1 11 C1 5 5 1 11 1 C11 7 7 11 1 11 Z" fill="${LEAF_COLORS[i % LEAF_COLORS.length]}" stroke="#f4ecd2" stroke-opacity=".5" stroke-width=".8"/>
        <path d="M1 11 L8 4" stroke="#0f2619" stroke-opacity=".5" stroke-width=".7" fill="none"/>
      </svg>`;
    leaf.style.left = `${rand(20, 110)}%`;
    leaf.style.setProperty('--d', `${dur.toFixed(2)}s`);
    leaf.style.setProperty('--steps', `steps(${Math.round(dur * 10)})`);
    leaf.style.setProperty('--delay', `${rand(-10, 0).toFixed(2)}s`);
    leaf.style.setProperty('--sx', `${rand(-180, -90).toFixed(0)}px`);
    leaf.style.setProperty('--rot', `${rand(-540, 540).toFixed(0)}deg`);
    leaves.appendChild(leaf);
  }

  // Solo se dibuja trazo a trazo en la primera visita; luego aparece ya dibujado.
  if (!reduceMotion && !seen) toucanSvg.classList.add('is-drawing');

  // ---------- Progreso real ----------
  const fill = $('.zt-bar-fill');
  const pct = $('.zt-pct');
  const label = $('.zt-label-text');

  let assets = [];
  let fontsReady = !document.fonts;
  // "loaded" = HTML listo + imagen de portada lista. No se espera al evento
  // "load" completo para que el video u otros recursos pesados no retrasen la entrada.
  let domReady = document.readyState !== 'loading';
  let heroReady = false;
  let loaded = false;
  let progress = 0;
  let finished = false;

  const updateLoaded = () => { loaded = domReady && heroReady; };

  const heroImg = new Image();
  heroImg.onload = heroImg.onerror = () => { heroReady = true; updateLoaded(); };
  heroImg.src = 'assets/zephyr-hero-poster.webp';

  const collectAssets = () => {
    // Las imágenes "lazy" no se cargan hasta hacer scroll: no se esperan.
    assets = [...document.images].filter((img) => img.loading !== 'lazy' && !root.contains(img));
    domReady = true;
    updateLoaded();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', collectAssets);
  else collectAssets();

  document.fonts?.ready.then(() => { fontsReady = true; });

  function targetFor(elapsed) {
    const done = assets.length ? assets.filter((img) => img.complete).length / assets.length : 0;
    let t = done * 70 + (fontsReady ? 10 : 0) + (loaded ? 20 : 0);
    t = Math.max(t, Math.min(80, (elapsed / MAX_WAIT) * 80)); // que nunca parezca atascada
    t = Math.min(t, 92, (elapsed / Math.max(minTime, 1)) * 100);
    return t;
  }

  function render() {
    fill.style.width = `${progress}%`;
    pct.textContent = `${Math.round(progress)}%`;
  }

  function step() {
    if (finished) return;
    const elapsed = performance.now() - t0;
    const ready = (loaded && elapsed >= minTime) || elapsed >= MAX_WAIT;
    const target = ready ? 100 : targetFor(elapsed);

    if (target > progress) {
      progress = Math.min(target, progress + Math.max(0.6, (target - progress) * (ready ? 0.35 : 0.18)));
    }
    render();

    if (ready && progress >= 99.5) finish();
  }

  function finish() {
    finished = true;
    progress = 100;
    render();
    root.classList.add('is-done');
    label.textContent = '¡Bienvenido a Zephyr!';

    if (!reduceMotion) {
      leaving = true;
      toucanWrap.classList.add('is-leaving');
    }

    setTimeout(() => {
      root.classList.add('hidden');
      document.documentElement.classList.remove('zt-loading');
    }, reduceMotion ? 150 : 850);

    setTimeout(() => {
      running = false;
      timers.forEach(clearInterval);
      root.remove();
    }, reduceMotion ? 900 : 1700);
  }

  // 12 fps, como el resto de la animación
  timers.push(setInterval(step, 1000 / 12));
  step();
})();
