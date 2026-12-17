/* =========================================================
   Libreta de habitaciones: flipbook 3D tipo scrapbook.
   Lee las tarjetas .room-card (que quedan como respaldo sin JS)
   y arma una libreta que se hojea con clic, teclado o gestos.
   - Escritorio: doble página (pliego), hojas de dos caras.
   - Móvil: una página a la vez, mismo concepto de hoja que gira.
   El precio sale de data-precio en cada .room-card (vacío = "pregúntanos").
   ========================================================= */
(() => {
  const section = document.querySelector('#rooms');
  const host = section?.querySelector('[data-scrapbook]');
  const cards = section ? [...section.querySelectorAll('.room-card')] : [];
  if (!host || !cards.length) return;

  const WHATSAPP = 'https://wa.me/50246460909';
  const COLORS = ['var(--blue)', 'var(--sky-deep)', 'var(--green-deep)', 'var(--ink)'];
  const ROTATIONS = [-3, 2.5, -2, 3];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 860px)');

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Datos (desde el HTML existente) ----------
  const rooms = cards.map((card, i) => {
    const img = card.querySelector('img');
    return {
      n: String(i + 1).padStart(2, '0'),
      src: img?.getAttribute('src') || '',
      alt: img?.getAttribute('alt') || '',
      tag: card.querySelector('.room-tag')?.textContent.trim() || '',
      title: card.querySelector('h3')?.textContent.trim() || '',
      text: card.querySelector('.room-body p')?.textContent.trim() || '',
      href: card.querySelector('.room-body a')?.getAttribute('href') || WHATSAPP,
      price: (card.dataset.precio || '').trim(),
      color: COLORS[i % COLORS.length],
      rot: ROTATIONS[i % ROTATIONS.length],
    };
  });

  const policies = [...section.querySelectorAll('.rooms-policies div')].map((row) => ({
    dt: row.querySelector('dt')?.textContent.trim() || '',
    dd: row.querySelector('dd')?.textContent.trim() || '',
  }));

  // ---------- Páginas ----------
  const tape = (color, cls = '') => `<span class="sb-tape ${cls}" style="--tape:${color}" aria-hidden="true"></span>`;
  const pnum = (n) => `<span class="sb-pnum" aria-hidden="true">${n}</span>`;

  const pages = [];
  const add = (label, html, kind = 'paper') => pages.push({ label, html, kind });

  add('Portada', `
    <div class="sb-cover">
      <span class="sb-strap" aria-hidden="true"></span>
      <div class="sb-label">
        ${tape('var(--lime)', 'sb-tape--tl')}
        <span class="sb-label__eyebrow">Cuaderno de</span>
        <h3 class="sb-label__title">Habitaciones</h3>
        <span class="sb-label__sub">Zephyr River Lodge · Lanquín</span>
      </div>
      <span class="sb-hint sb-hand" aria-hidden="true">ábreme ↷</span>
    </div>`, 'cover');

  add('Bienvenida', `
    <div class="sb-endpaper">
      <div class="sb-note" style="--rot:-3deg">
        ${tape('var(--sun)', 'sb-tape--top')}
        <p class="sb-hand sb-note__big">¡Hola, viajero!</p>
        <p>Este cuaderno guarda los rincones donde puedes despertar en Zephyr. Hojéalo con calma.</p>
        <p class="sb-hand sb-note__sign">— Equipo Zephyr</p>
      </div>
    </div>`, 'endpaper');

  add('Índice', `
    <div class="sb-sheet sb-ruled">
      <span class="sb-eyebrow">Índice</span>
      <h3 class="sb-title">Elige tu<br><em>rincón.</em></h3>
      <ol class="sb-index">
        ${rooms.map((r, i) => `
          <li><button type="button" data-goto-room="${i}">
            <span class="sb-index__n" style="color:${r.color}">${r.n}</span>
            <span class="sb-index__t">${esc(r.title)}</span>
            <span class="sb-index__dots" aria-hidden="true"></span>
            <span class="sb-index__p">p. ${3 + i * 2}</span>
          </button></li>`).join('')}
      </ol>
      <p class="sb-hand sb-index__foot">toca la esquina o desliza para pasar página</p>
      ${pnum(2)}
    </div>`);

  rooms.forEach((r, i) => {
    const photoPage = 3 + i * 2;
    add(`Foto de ${r.title}`, `
      <div class="sb-sheet sb-dots">
        <figure class="sb-polaroid" style="--rot:${r.rot}deg">
          ${tape(r.color, 'sb-tape--tl')}
          ${tape('var(--sun)', 'sb-tape--br')}
          <img src="${esc(r.src)}" alt="${esc(r.alt)}" loading="lazy" decoding="async">
          <figcaption class="sb-hand">${esc(r.tag)} ✿</figcaption>
        </figure>
        <span class="sb-stamp" style="--c:${r.color}" aria-hidden="true"><span>Zephyr<b>${r.n}</b>Lanquín</span></span>
        <span class="sb-sprig" aria-hidden="true"></span>
        ${pnum(photoPage)}
      </div>`);

    const price = r.price
      ? `<span class="sb-price__k">Desde</span><b>Q${esc(r.price)}</b><span class="sb-price__k">por noche</span>`
      : `<span class="sb-price__k">Tarifa</span><b>según fecha</b><span class="sb-price__k">pregúntanos</span>`;

    add(r.title, `
      <div class="sb-sheet sb-ruled">
        <span class="sb-num" style="--c:${r.color}" aria-hidden="true">${r.n}</span>
        <span class="sb-chip" style="--c:${r.color}">${esc(r.tag)}</span>
        <h3 class="sb-title">${esc(r.title)}</h3>
        <p class="sb-text">${esc(r.text)}</p>
        <p class="sb-hand sb-margin">+ piscina, jacuzzi y wifi en áreas comunes</p>
        <div class="sb-buy">
          <div class="sb-price" style="--c:${r.color}">${price}</div>
          <a class="sb-cta" href="${esc(r.href)}" target="_blank" rel="noopener">Consultar <span aria-hidden="true">↗</span></a>
        </div>
        ${pnum(photoPage + 1)}
      </div>`);
  });

  add('Notas de viaje', `
    <div class="sb-sheet sb-ruled">
      <span class="sb-eyebrow">Notas de viaje</span>
      <h3 class="sb-title">Para tu<br><em>llegada.</em></h3>
      <dl class="sb-notes">
        ${policies.map((p) => `<div><dt>${esc(p.dt)}</dt><dd class="sb-hand">${esc(p.dd)}</dd></div>`).join('')}
      </dl>
      <span class="sb-sprig sb-sprig--right" aria-hidden="true"></span>
      ${pnum(3 + rooms.length * 2)}
    </div>`);

  add('Contacto', `
    <div class="sb-endpaper">
      <div class="sb-note" style="--rot:2deg">
        ${tape('var(--magenta)', 'sb-tape--top')}
        <p class="sb-hand sb-note__big">¿Ya elegiste?</p>
        <p>Escríbenos y te ayudamos a apartar tu fecha.</p>
        <a class="sb-cta" href="${WHATSAPP}" target="_blank" rel="noopener">Escribir por WhatsApp <span aria-hidden="true">↗</span></a>
      </div>
    </div>`, 'endpaper');

  add('Contraportada', `
    <div class="sb-cover sb-cover--back">
      <span class="sb-strap" aria-hidden="true"></span>
      <span class="sb-backmark">Hecho en Lanquín</span>
    </div>`, 'cover');

  if (pages.length % 2) pages.splice(pages.length - 1, 0, { label: 'Notas', html: '<div class="sb-sheet sb-dots"></div>', kind: 'paper' });

  const ROOM_SPREAD = (i) => 2 + i;  // pliego donde está la habitación i
  const ROOM_PAGE = (i) => 3 + i * 2; // página (foto) de la habitación i
  const chips = [
    { label: 'Portada', spread: 0, page: 0 },
    { label: 'Índice', spread: 1, page: 2 },
    ...rooms.map((r, i) => ({ label: r.tag || r.title, spread: ROOM_SPREAD(i), page: ROOM_PAGE(i), color: r.color })),
    { label: 'Notas', spread: Math.ceil((pages.length - 3) / 2), page: pages.length - 3 },
  ];

  // ---------- Estructura ----------
  host.innerHTML = `
    <div class="sb-stage">
      <div class="sb-book" tabindex="0" role="group" aria-roledescription="libreta" aria-label="Libreta de habitaciones. Usa las flechas para pasar página.">
        <span class="sb-edges sb-edges--l" aria-hidden="true"></span>
        <span class="sb-edges sb-edges--r" aria-hidden="true"></span>
        <span class="sb-floor" aria-hidden="true"></span>
      </div>
    </div>
    <div class="sb-controls">
      <button class="sb-arrow" type="button" data-dir="-1" aria-label="Página anterior">←</button>
      <div class="sb-chips" role="tablist" aria-label="Secciones de la libreta">
        ${chips.map((c, i) => `<button type="button" role="tab" class="sb-chipbtn" data-chip="${i}" style="${c.color ? `--c:${c.color}` : ''}">${esc(c.label)}</button>`).join('')}
      </div>
      <button class="sb-arrow" type="button" data-dir="1" aria-label="Página siguiente">→</button>
    </div>
    <p class="sb-status" aria-live="polite"></p>`;

  const book = host.querySelector('.sb-book');
  const status = host.querySelector('.sb-status');
  const chipBtns = [...host.querySelectorAll('.sb-chipbtn')];
  const [prevBtn, nextBtn] = host.querySelectorAll('.sb-arrow');

  let mode = '';
  let leaves = [];
  let current = 0; // hojas giradas
  let busy = false;
  let queued = null;

  const pageEl = (i, side) => {
    const p = pages[i];
    const corner = side === 'right' && i < pages.length - 1 ? '<span class="sb-corner" aria-hidden="true"></span>' : '';
    return `<div class="sb-face-inner sb-kind-${p.kind}" data-page="${i}">${p.html}${corner}</div>`;
  };

  function build(newMode, pageToShow) {
    mode = newMode;
    host.classList.toggle('sb--spread', mode === 'spread');
    host.classList.toggle('sb--single', mode === 'single');
    book.querySelectorAll('.sb-leaf').forEach((l) => l.remove());

    const defs = [];
    if (mode === 'spread') {
      for (let i = 0; i < pages.length; i += 2) defs.push([i, i + 1]);
    } else {
      pages.forEach((_, i) => defs.push([i, null]));
    }

    leaves = defs.map(([front, back], idx) => {
      const leaf = document.createElement('div');
      leaf.className = 'sb-leaf';
      if (idx === 0) leaf.classList.add('is-first');
      if (idx === defs.length - 1) leaf.classList.add('is-last');
      leaf.innerHTML = `
        <div class="sb-face sb-face--front is-right">${pageEl(front, 'right')}<span class="sb-shade" aria-hidden="true"></span></div>
        <div class="sb-face sb-face--back is-left">${back !== null ? pageEl(back, 'left') : '<div class="sb-face-inner sb-kind-paper"><div class="sb-sheet sb-blank"></div></div>'}<span class="sb-shade" aria-hidden="true"></span></div>`;
      book.appendChild(leaf);
      return leaf;
    });

    current = mode === 'spread' ? Math.ceil(pageToShow / 2) : Math.min(pageToShow, leaves.length - 1);
    leaves.forEach((leaf, i) => {
      const flipped = i < current;
      leaf.classList.toggle('is-flipped', flipped);
      leaf.classList.toggle('is-gone', flipped && mode === 'single');
    });
    settle();
  }

  const maxIndex = () => (mode === 'spread' ? leaves.length : leaves.length - 1);

  // Página visible "principal" (para cambiar de modo sin perder el lugar)
  const visiblePage = () => {
    if (mode === 'single') return current;
    if (current === 0) return 0;
    if (current >= leaves.length) return pages.length - 1;
    return current * 2 - 1;
  };

  function settle() {
    const n = leaves.length;
    leaves.forEach((leaf, i) => {
      leaf.style.zIndex = i < current ? i + 1 : n - i + n;
    });

    // Caras visibles: el resto queda inerte (no se puede tabular a enlaces ocultos)
    const visible = new Set();
    if (mode === 'spread') {
      if (current > 0) visible.add(leaves[current - 1].querySelector('.sb-face--back'));
      if (current < n) visible.add(leaves[current].querySelector('.sb-face--front'));
    } else {
      visible.add(leaves[current].querySelector('.sb-face--front'));
    }
    book.querySelectorAll('.sb-face').forEach((face) => {
      const on = visible.has(face);
      face.inert = !on;
      face.setAttribute('aria-hidden', String(!on));
    });

    const closedFront = mode === 'spread' && current === 0;
    const closedBack = mode === 'spread' && current === n;
    book.classList.toggle('is-closed-front', closedFront);
    book.classList.toggle('is-closed-back', closedBack);

    // Grosor de páginas a cada lado
    const left = mode === 'spread' ? current : 0;
    const right = n - current - (mode === 'single' ? 1 : 0);
    book.style.setProperty('--lt', `${Math.min(10, left * 1.4)}px`);
    book.style.setProperty('--rt', `${Math.min(10, Math.max(0, right) * 1.4)}px`);

    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= maxIndex();

    // Chip activo y texto para lectores de pantalla
    const key = mode === 'spread' ? 'spread' : 'page';
    let active = 0;
    chips.forEach((c, i) => { if (c[key] <= current) active = i; });
    chipBtns.forEach((b, i) => {
      b.classList.toggle('is-active', i === active);
      b.setAttribute('aria-selected', String(i === active));
    });
    // Mantener visible el chip activo (sin mover la página en vertical)
    const bar = chipBtns[active].parentElement;
    const chip = chipBtns[active];
    if (bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.offsetWidth / 2, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }

    const shown = [...visible].map((f) => pages[Number(f.querySelector('[data-page]')?.dataset.page)]?.label).filter(Boolean);
    status.textContent = shown.length ? `Página: ${shown.join(' y ')}` : '';
  }

  function goTo(target) {
    target = Math.max(0, Math.min(maxIndex(), target));
    if (target === current) return;
    if (busy) { queued = target; return; }
    busy = true;

    const forward = target > current;
    const order = [];
    if (forward) for (let i = current; i < target; i++) order.push(i);
    else for (let i = current - 1; i >= target; i--) order.push(i);

    const dur = reduceMotion.matches ? 10 : (mode === 'spread' ? 900 : 750);
    const stagger = reduceMotion.matches ? 0 : Math.min(140, 600 / order.length);
    book.style.setProperty('--dur', `${dur}ms`);

    // Cerrar/abrir mueve el libro para centrarlo
    current = target;
    const n = leaves.length;
    book.classList.toggle('is-closed-front', mode === 'spread' && current === 0);
    book.classList.toggle('is-closed-back', mode === 'spread' && current === n);

    order.forEach((idx, k) => {
      const leaf = leaves[idx];
      const start = k * stagger;
      setTimeout(() => {
        leaf.classList.remove('is-gone');
        leaf.style.zIndex = 1000 - k;            // primera mitad: sobre su pila de origen
        leaf.classList.add('is-turning');
        void leaf.offsetWidth;                    // asegura que is-gone se retire antes de girar
        leaf.classList.toggle('is-flipped', forward);
      }, start);
      setTimeout(() => { leaf.style.zIndex = 2000 + k; }, start + dur / 2); // segunda mitad: sobre la pila de destino
      setTimeout(() => {
        leaf.classList.remove('is-turning');
        if (mode === 'single' && forward) leaf.classList.add('is-gone');
      }, start + dur);
    });

    setTimeout(() => {
      busy = false;
      settle();
      if (queued !== null) { const q = queued; queued = null; goTo(q); }
    }, (order.length - 1) * stagger + dur + 20);
  }

  const step = (dir) => goTo((busy && queued !== null ? queued : current) + dir);

  // ---------- Controles ----------
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  chipBtns.forEach((b, i) => b.addEventListener('click', () => goTo(mode === 'spread' ? chips[i].spread : chips[i].page)));

  host.addEventListener('click', (e) => {
    const room = e.target.closest('[data-goto-room]');
    if (!room) return;
    const i = Number(room.dataset.gotoRoom);
    goTo(mode === 'spread' ? ROOM_SPREAD(i) : ROOM_PAGE(i));
  });

  book.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); goTo(maxIndex()); }
  });

  // Gestos: deslizar o tocar un lado de la libreta
  let down = null;
  let swallowClick = false;
  book.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    down = { x: e.clientX, y: e.clientY, interactive: !!e.target.closest('a, button') };
  });
  book.addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;
    const wasInteractive = down.interactive;
    down = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      swallowClick = true;
      step(dx < 0 ? 1 : -1);
      return;
    }
    if (wasInteractive || Math.abs(dx) > 8 || Math.abs(dy) > 8) return;
    const rect = book.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    if (mode === 'spread') {
      if (current === 0) step(1);
      else if (current === leaves.length) step(-1);
      else step(x >= 0.5 ? 1 : -1);
    } else {
      step(x >= 0.35 ? 1 : -1);
    }
  });
  book.addEventListener('pointercancel', () => { down = null; });
  book.addEventListener('click', (e) => {
    if (swallowClick) { e.preventDefault(); e.stopPropagation(); swallowClick = false; }
  }, true);

  // ---------- Arranque ----------
  section.classList.add('has-scrapbook');
  build(wide.matches ? 'spread' : 'single', 0);
  wide.addEventListener('change', () => {
    const page = visiblePage();
    busy = false; queued = null;
    build(wide.matches ? 'spread' : 'single', page);
  });
})();
