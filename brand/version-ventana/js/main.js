(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), angosto = matchMedia('(max-width: 820px)');

  /* Libreta: en escritorio giran la ficha que sale y la foto que entra, unidas por el lomo.
     En móvil gira la página completa. */
  const seccion = $('.habitaciones'), libro = $('.libro'), cuartos = $$('.cuarto', libro);
  const pestanas = $$('.pestanas button'), esquina = $('.esquina'), pasos = $$('.pasar button');
  let actual = 0, giro = null;

  function indicar(n) {
    pestanas.forEach((p, i) => i === n ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current'));
    $('.cuenta').textContent = `${n + 1} de ${cuartos.length}`;
    pasos[0].setAttribute('aria-disabled', n === 0);
    pasos[1].setAttribute('aria-disabled', n === cuartos.length - 1);
  }

  function pintar() {
    const foco = document.activeElement, ultimo = actual === cuartos.length - 1;
    cuartos.forEach((c, i) => c.classList.toggle('on', i === actual));
    /* Quien navega con teclado conserva el foco en la hoja nueva. */
    if (foco.closest('.cuarto:not(.on)')) $('.btn', cuartos[actual]).focus({ preventScroll: true });
    if (foco === esquina && ultimo) pasos[0].focus({ preventScroll: true });
    esquina.disabled = ultimo;
    indicar(actual);
  }

  function mover(el, de, a, origen, extra = [{}, {}]) {
    const t = g => `perspective(2200px) rotateY(${g}deg)`;
    el.style.zIndex = 3; el.style.transformOrigin = origen;
    return el.animate([{ transform: t(de), ...extra[0] }, { transform: t(a), ...extra[1] }],
      { duration: angosto.matches ? 650 : 950, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'both' });
  }

  function girar(a, conDedo = false) {
    if (a === actual || !cuartos[a]) return null;
    giro?.cerrar(true);
    if (quieto.matches) { actual = a; pintar(); return null; }
    const sale = cuartos[actual], entra = cuartos[a], sigue = a > actual;
    entra.classList.add('on'); libro.classList.add('gira');
    const oscuro = { filter: 'brightness(.72)' }, claro = { filter: 'brightness(1)' };
    let piezas, anims;
    if (angosto.matches) {
      piezas = [sigue ? sale : entra];
      anims = [sigue ? mover(sale, 0, -105, '0 50%', [claro, oscuro]) : mover(entra, -105, 0, '0 50%', [oscuro, claro])];
    } else {
      const f = sigue ? [$('.ficha', sale), $('.foto', entra)] : [$('.foto', sale), $('.ficha', entra)];
      const s = sigue ? -180 : 180, o = sigue ? ['0 50%', '100% 50%'] : ['100% 50%', '0 50%'];
      piezas = f;
      anims = [mover(f[0], 0, s, o[0], [claro, oscuro]), mover(f[1], -s, 0, o[1], [oscuro, claro])];
    }
    const este = giro = {
      anims,
      cerrar(llego) {
        if (giro !== este) return;
        giro = null;
        anims.forEach(x => x.cancel());
        piezas.forEach(p => { p.style.zIndex = p.style.transformOrigin = ''; });
        libro.classList.remove('gira');
        if (llego) actual = a;
        pintar();
      },
      soltar(llego) {
        if (llego) indicar(a);
        anims.forEach(x => { x.playbackRate = llego ? 1 : -1; x.play(); });
        anims[0].onfinish = () => este.cerrar(llego);
      }
    };
    if (conDedo) anims.forEach(x => x.pause()); else este.soltar(true);
    return este;
  }

  pestanas.forEach((p, i) => p.addEventListener('click', () => girar(i)));
  pasos.forEach(p => p.addEventListener('click', () => girar(actual + Number(p.dataset.paso))));
  esquina.addEventListener('click', () => girar(actual + 1));
  seccion.addEventListener('keydown', e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) { e.preventDefault(); girar(actual + d); }
  });

  /* La hoja sigue al dedo y se completa o regresa al soltarla. */
  let toque = null, arrastro = false;
  libro.addEventListener('pointerdown', e => {
    arrastro = false;
    if (e.pointerType !== 'mouse' && e.isPrimary && angosto.matches && !giro) toque = { x: e.clientX, g: null };
  });
  libro.addEventListener('pointermove', e => {
    if (!toque || !e.isPrimary) return;
    const dx = e.clientX - toque.x;
    if (!toque.g) {
      if (Math.abs(dx) < 10) return;
      toque.signo = Math.sign(dx);
      toque.g = girar(actual - toque.signo, true);
      if (!toque.g) { toque = null; return; }
      arrastro = true; libro.setPointerCapture(e.pointerId);
    }
    toque.p = Math.max(0, Math.min(.98, dx * toque.signo / (libro.offsetWidth * .85)));
    toque.g.anims.forEach(x => { x.currentTime = toque.p * 650; });
  });
  const soltar = e => {
    if (toque?.g) toque.g.soltar(e.type === 'pointerup' && toque.p > .22);
    toque = null;
  };
  libro.addEventListener('pointerup', soltar);
  libro.addEventListener('pointercancel', soltar);
  libro.addEventListener('click', e => { if (arrastro) { e.preventDefault(); e.stopPropagation(); arrastro = false; } }, true);
  angosto.addEventListener('change', () => giro?.cerrar(true));
  pintar();

  /* Ventana */
  const panos = $$('.pano');
  const abrir = cual => {
    panos.forEach(p => p.setAttribute('aria-expanded', String(p === cual)));
    $$('.col').forEach(c => c.classList.toggle('abierta', !!cual && c.contains(cual)));
  };
  panos.forEach(p => p.addEventListener('click', () => abrir(p.getAttribute('aria-expanded') === 'true' ? null : p)));
  $('.ventana').addEventListener('keydown', e => { if (e.key === 'Escape') abrir(null); });
  document.addEventListener('click', e => { if (!e.target.closest('.ventana')) abrir(null); });

  /* Menú móvil */
  const cajon = $('.cajon');
  $('.abrir').addEventListener('click', () => cajon.showModal());
  cajon.addEventListener('click', e => { if (e.target === cajon || e.target.closest('a,button')) cajon.close(); });

  /* Mapa: un lugar abierto a la vez */
  const mapa = $('.mapa'), lugares = $$('.lugar');
  const elegir = cual => lugares.forEach(l => {
    $('button', l).setAttribute('aria-expanded', String(l === cual));
    if (l === cual) mapa.dataset.activo = l.dataset.lugar;
  });
  lugares.forEach(l => $('button', l).addEventListener('click', () => elegir(l)));
  elegir(lugares[0]);

  /* Reserva: arma el mensaje y abre WhatsApp. No se guarda ningún dato. */
  const form = $('.reserva'), fecha = $('#llegada'), hoy = new Date();
  fecha.min = [hoy.getFullYear(), String(hoy.getMonth() + 1).padStart(2, '0'), String(hoy.getDate()).padStart(2, '0')].join('-');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = Number($('#noches').value), p = Number($('#personas').value);
    const dia = new Date(fecha.value + 'T12:00').toLocaleDateString('es-GT', { day: 'numeric', month: 'long', year: 'numeric' });
    const texto = `Hola, quiero consultar disponibilidad. Llego el ${dia}, por ${n} ${n === 1 ? 'noche' : 'noches'}, para ${p} ${p === 1 ? 'persona' : 'personas'}.`;
    window.open(`${form.action}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });

  /* Apariciones al bajar */
  const mirar = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visto'); mirar.unobserve(e.target); }
  }), { threshold: .2 });
  $$('.casa-ventana, .mapa').forEach(x => mirar.observe(x));
  new IntersectionObserver(([e]) => $('.guia').classList.toggle('ver', !e.isIntersecting)).observe($('.llegada'));
})();
