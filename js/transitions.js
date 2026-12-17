/* Motor de transiciones. Un solo requestAnimationFrame lee el scroll y mueve las escenas visibles.
   No intercepta la rueda ni el tacto: el scroll siempre es el del navegador. */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const raiz = document.documentElement, barra = $('.barra'), mov = raiz.classList.contains('mov');
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const tramo = (p, a, b) => { const t = lim((p - a) / (b - a)); return t * t * (3 - 2 * t); };
  const mezcla = (a, b, t) => a + (b - a) * t;
  let vh = innerHeight, vw = innerWidth;

  /* ---------- Acto actual: cambia la barra y el tratamiento del logo ---------- */
  const actos = $$('main > [data-acto]'), enlaces = $$('.barra nav a');
  let zonas = [];
  function marcarActo(y) {
    const linea = y + 32, z = zonas.filter(q => q.top <= linea).pop() || zonas[0];
    let acto = z.el.dataset.acto;
    if (mov && z.el.id === 'giro' && (linea - z.top) / (z.h - vh) > .6) acto = 'noche';
    if (raiz.dataset.acto !== acto) raiz.dataset.acto = acto;
    barra.classList.toggle('arriba', y < vh * .8);
    /* Cada tramo pertenece al último enlace que quedó atrás; el pliegue ya es parte de las camas */
    const vigente = zonas.filter(q => q.top <= y + vh * .4).map(q => q.el.matches('.pliegue') ? '#habitaciones' : '#' + q.el.id)
      .map(d => enlaces.find(e => e.hash === d)).filter(Boolean).pop();
    enlaces.forEach(e => e === vigente ? e.setAttribute('aria-current', 'true') : e.removeAttribute('aria-current'));
  }

  /* El sol recorre la línea de la cabecera: [sección, avance dentro de ella, hora] */
  const sol = $('.sol'), reloj = $('b', sol), HORAS = [['calma', 0, 8], ['afuera', .7, 10], ['agua', 0, 15], ['giro', .36, 18], ['giro', .97, 21]];
  let puntos = [], finNoche = 0;
  function moverSol(y) {
    let h = puntos[0][1];
    puntos.forEach(([a, ha], i) => { const s = puntos[i + 1]; if (y >= a) h = s ? ha + (s[1] - ha) * lim((y - a) / (s[0] - a)) : ha; });
    sol.style.setProperty('--x', ((h - 8) / 13).toFixed(4));
    sol.classList.toggle('fuera', y < puntos[0][0] - vh * .3 || y > finNoche);
    const min = Math.round(h * 6) * 10;
    reloj.textContent = `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
  }

  /* escenas: progreso 0-1 dentro de una sección fija. capas: posición 1 (entra), 0 (centro), -1 (sale). */
  const escenas = [], capas = [];
  const escena = (sel, pintar) => escenas.push({ el: $(sel), pintar });
  const capa = (el, pintar) => capas.push({ el, pintar });

  if (mov) {
    /* Portada: los dos renglones se separan al irse */
    const l1 = $('.l1'), l2 = $('.l2'), fotoHero = $('.llegada-foto');
    escena('.llegada', (p, y) => {
      const t = lim(y / vh);
      l1.style.transform = `translateX(${-t * 16}%)`;
      l2.style.transform = `translateX(${t * 16}%)`;
      fotoHero.style.transform = `translateY(${t * 14}%)`;
    });

    /* Transición 1: papel doblado en tres que se abre y luego se acomoda como tríptico */
    const tiras = $$('.tiras i'), tHab = $('#t-hab');
    escena('.pliegue', p => {
      const abre = tramo(p, 0, .48), suelta = tramo(p, .5, .85), k = vw < 821 ? .55 : 1;
      tiras[0].style.transform = `translate(${-suelta * 9 * k}%,${-suelta * 7}%) rotateY(${(1 - abre) * 92}deg)`;
      tiras[1].style.transform = `translateY(${suelta * 7}%)`;
      tiras[2].style.transform = `translate(${suelta * 9 * k}%,${-suelta * 2}%) rotateY(${(abre - 1) * 92}deg)`;
      tHab.style.opacity = tramo(p, .3, .55);
      tHab.style.transform = `translateX(${(1 - tramo(p, .3, .7)) * 12}%)`;
    });

    /* Transición 2: un círculo se abre en el papel del diario y aparece el río */
    const rio = $('.afuera-foto'), rioImg = $('img', rio), tAf = $('#t-afuera'), diez = $('.afuera .marca');
    escena('.afuera', p => {
      rio.style.clipPath = `circle(${mezcla(9, 76, tramo(p, 0, .55))}% at 50% 50%)`;
      rioImg.style.transform = `scale(${mezcla(1.35, 1.02, p)})`;
      const t = tramo(p, .42, .72);
      tAf.style.opacity = diez.style.opacity = t;
      diez.style.transform = `translateX(${(1 - t) * 10}%)`;
      tAf.style.transform = `translateY(${(1 - t) * 60}px)`;
    });

    /* El cambio: el viento se vuelve escalón, engrosa y tapa la escena */
    const svg = $('.ondas'), N = 8, lineas = [];
    const colores = ['#ad5039', '#e3ad50', '#ad5039', '#397c78', '#ad5039', '#211e20', '#ad5039', '#e3ad50'];
    [1, 3, 5, 7, 0, 2, 4, 6].forEach(i => {
      lineas[i] = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      lineas[i].setAttribute('stroke', colores[i]);
      svg.append(lineas[i]);
    });
    const dia = $('.giro-dia'), diaImg = $('img', dia), ocaso = $('.giro-ocaso'), ocasoImg = $('img', ocaso), sombra = $('.giro-sombra');
    const [g1, g2, g3] = $$('.giro-t'), noche = $('.giro-noche'), nocheImg = $('img', noche), no = $('.giro-no'), [n1, n2] = $$('span', no), seis = $('.h18'), nueve = $('.h21');

    const frase = (el, p, a, b, c, d, dx = 0) => {
      const e = tramo(p, a, b), s = tramo(p, c, d);
      el.style.opacity = e * (1 - s);
      el.style.transform = `translate(${s * dx}%,${(1 - e) * 50 - s * 34}px)`;
    };
    /* Una línea de viento. fuerza 0 = curva suave, 1 = pico escalonado. */
    const onda = (i, fuerza, fase) => {
      const chico = vw < 821, largo = vw / (chico ? 2 : 4), paso = largo / 12, corre = (fase * largo) % paso, alto = vh * .07, base = (i + .5) * vh / N;
      let d = '';
      /* los vértices caen siempre en los picos y la línea empieza y termina fuera de la pantalla */
      for (let x = -largo - corre; x <= vw + largo; x += paso) {
        const u = x / largo + fase, f = u - Math.floor(u);
        const pico = 1 - 4 * Math.abs(f - .5);
        const y = base + alto * mezcla(Math.sin(u * 2 * Math.PI), pico, fuerza);
        d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
      }
      return d;
    };
    /* Abertura dentada que crece desde el centro */
    const dentada = ab => {
      const pts = [], z = (vw < 821 ? 2.2 : 5) * Math.min(1, ab / 8);
      for (let i = 0; i <= 16; i++) pts.push(`${i * 6.25}% ${50 - ab + (i % 2 ? z : -z)}%`);
      for (let i = 16; i >= 0; i--) pts.push(`${i * 6.25}% ${50 + ab + (i % 2 ? z : -z)}%`);
      return `polygon(${pts.join()})`;
    };

    escena('.giro', p => {
      const abre = tramo(p, .04, .26), m = 1 - abre;
      dia.style.clipPath = `inset(${m * 30}% ${m * 37}%)`;
      diaImg.style.transform = `scale(${mezcla(1.25, 1.02, abre)})`;
      frase(g1, p, .005, .05, .14, .2);
      frase(g2, p, .25, .31, .37, .42);

      const pone = tramo(p, .27, .34), quita = tramo(p, .39, .44);
      seis.style.opacity = pone * (1 - quita);
      seis.style.transform = `translateY(${(1 - pone) * 70}px)`;

      ocaso.style.opacity = tramo(p, .2, .29);
      ocasoImg.style.transform = `scale(${mezcla(1.16, 1, tramo(p, .2, .6))})`;
      sombra.style.opacity = tramo(p, .36, .56) * .72;
      frase(g3, p, .42, .48, .57, .63, -40);
      g3.style.fontWeight = Math.round(mezcla(300, 900, tramo(p, .45, .58)) / 25) * 25;

      const trazo = tramo(p, .42, .56), gordo = tramo(p, .54, .71), vive = p > .42 && p < .95;
      svg.style.visibility = vive ? 'visible' : 'hidden';
      if (vive) lineas.forEach((l, i) => {
        l.setAttribute('d', onda(i, tramo(p, .47, .62), p * 1.8));
        l.setAttribute('stroke-width', (trazo * 2.5 + gordo * gordo * vh / N * (i % 2 ? 1.5 : 3.6)).toFixed(1));
        l.style.opacity = trazo;
      });

      /* El titular cruza, se va por los lados y deja las 21:00 sobre la foto */
      const entra = tramo(p, .66, .75), sale = tramo(p, .88, .95);
      no.style.visibility = entra > 0 ? 'visible' : 'hidden';
      n1.style.transform = `translateX(${(entra - 1 - sale) * 110}%)`;
      n2.style.transform = `translateX(${(1 - entra + sale) * 110}%)`;

      const ab = tramo(p, .77, .9) * 64, t21 = tramo(p, .92, .98);
      nueve.style.opacity = t21;
      nueve.style.transform = `translateY(${(1 - t21) * 40}%)`;
      noche.style.visibility = ab > .2 ? 'visible' : 'hidden';
      noche.style.clipPath = dentada(ab);
      nocheImg.style.transform = `scale(${mezcla(1.3, 1, tramo(p, .79, 1))})`;
    });

    /* Titulares y fotos que cruzan a otra velocidad */
    $$('[data-cruza]').forEach(el => capa(el.closest('h2') || el.parentElement.lastElementChild, c => {
      el.style.transform = `translateX(${c * el.dataset.cruza * (vw < 821 ? .5 : 1)}vw)`;
    }));
    $$('[data-deriva]').forEach(el => capa(el.parentElement, c => {
      el.style.transform = `translateY(${c * el.dataset.deriva * (vw < 821 ? .35 : vw < 1025 ? .6 : 1)}px)`;
    }));
    /* El telar: cada banda llega por su lado y encaja */
    $$('.telar i').forEach((b, i) => capa(b.parentElement, c => {
      b.style.transform = `translateX(${c * (i % 2 ? 1 : -1) * (5 + i * 1.6)}%)`;
    }));
    /* Final: las dos mitades se encuentran. En móvil llegan de los lados; en escritorio, de arriba y abajo. */
    const dd = $('.d-dia'), dn = $('.d-noche');
    capa($('.diptico'), c => {
      const s = lim(c) * 60, eje = vw < 821 ? 'X' : 'Y';
      dd.style.transform = `translate${eje}(${-s}%)`;
      dn.style.transform = `translate${eje}(${s}%)`;
    });
  }

  /* ---------- Medidas y bucle ---------- */
  const caja = el => {
    let top = 0;
    for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
    return { top, h: el.offsetHeight };
  };
  let pedido = 0;
  const pedir = () => { pedido ||= requestAnimationFrame(cuadro); };
  function medir() {
    vh = innerHeight; vw = innerWidth;
    zonas = actos.map(el => ({ el, ...caja(el) }));
    escenas.forEach(s => Object.assign(s, caja(s.el), { ultimo: null }));
    capas.forEach(s => Object.assign(s, caja(s.el)));
    puntos = HORAS.map(([id, av, h]) => { const c = caja(document.getElementById(id)); return [c.top - 64 + Math.max(0, c.h - vh) * av, h]; });
    const n = caja($('#noche')); finNoche = n.top + n.h - vh * .5;
    $('.ondas').setAttribute('viewBox', `0 0 ${vw} ${vh}`);
    pedir();
  }
  function cuadro() {
    pedido = 0;
    const y = scrollY;
    marcarActo(y);
    moverSol(y);
    for (const s of escenas) {
      const p = s.el.id === 'inicio' ? lim(y / vh) : lim((y - s.top) / Math.max(1, s.h - vh));
      if (p !== s.ultimo) { s.pintar(p, y); s.ultimo = p; }
    }
    for (const c of capas) {
      const v = (c.top + c.h / 2 - y - vh / 2) / ((vh + c.h) / 2);
      if (v < 1.3 && v > -1.3) c.pintar(v);
    }
  }
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', medir);
  document.addEventListener('idioma', medir);
  new ResizeObserver(medir).observe(document.body);

  /* ---------- Apariciones ---------- */
  if (mov) {
    const partirTitulares = () => $$('.palabras').forEach(h => {
      let n = 0;
      const partir = nodo => [...nodo.childNodes].forEach(q => {
        if (q.nodeType === 1) return partir(q);
        const f = document.createDocumentFragment();
        q.textContent.split(/(\s+)/).forEach(w => {
          if (!w.trim()) { f.append(w); return; }
          const a = document.createElement('span'), b = document.createElement('span');
          a.className = 'pal'; a.style.setProperty('--n', n++); b.textContent = w; a.append(b); f.append(a);
        });
        q.replaceWith(f);
      });
      partir(h);
    });
    partirTitulares();
    document.addEventListener('idioma', partirTitulares);
    const ver = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visto'); ver.unobserve(e.target); }
    }), { threshold: .12 });
    $$('.palabras,.vela,.centro,.abre-h,.corte,.corte-lado,.calma .marca,.agua-foto,.tarjetas article,.materia li').forEach(x => ver.observe(x));
  }
  medir();
})();
