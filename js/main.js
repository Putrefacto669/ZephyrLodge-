/* Menú, video, galería y reserva fija */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const raiz = document.documentElement, quieto = !raiz.classList.contains('mov');

  const cajon = $('.cajon');
  $('.abrir').addEventListener('click', () => cajon.showModal());
  cajon.addEventListener('click', e => { if (e.target === cajon || e.target.closest('a,.cerrar')) cajon.close(); });

  /* Video de drone: solo si hay archivo, y nunca con ahorro de datos o movimiento reducido */
  const video = $('.llegada-video');
  if (video.dataset.src && !quieto && !navigator.connection?.saveData) {
    video.src = video.dataset.src;
    video.addEventListener('playing', () => { video.hidden = false; }, { once: true });
    video.play().catch(() => {});
  }

  /* Galería */
  const tira = $('.tira');
  $$('.flechas button').forEach(b => b.addEventListener('click', () => tira.scrollBy({ left: b.dataset.paso * tira.clientWidth * .7, behavior: quieto ? 'auto' : 'smooth' })));

  /* Reserva: arma el mensaje y abre WhatsApp. No se guarda ningún dato. */
  const form = $('.reserva'), abrir = $('.reserva-abrir'), llegada = $('#llegada'), salida = $('#salida'), cuarto = $('#cuarto');
  const ver = si => { form.classList.toggle('abierta', si); abrir.setAttribute('aria-expanded', si); };
  abrir.addEventListener('click', () => ver(!form.classList.contains('abierta')));
  addEventListener('keydown', e => { if (e.key === 'Escape' && form.classList.contains('abierta')) { ver(false); abrir.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.reserva,[data-reservar],[data-cuarto]')) ver(false); });
  const irAReserva = () => { ver(true); form.classList.remove('aviso'); void form.offsetWidth; form.classList.add('aviso'); (llegada.value ? salida.value ? cuarto : salida : llegada).focus({ preventScroll: true }); };
  $$('[data-reservar]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); irAReserva(); }));
  $$('[data-cuarto]').forEach(b => b.addEventListener('click', () => { cuarto.value = b.dataset.cuarto; irAReserva(); }));

  const iso = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  const mediodia = v => new Date(v + 'T12:00');
  const masUno = d => { const s = new Date(d); s.setDate(s.getDate() + 1); return iso(s); };
  llegada.min = iso(new Date());
  salida.min = masUno(new Date());
  /* La salida siempre queda, como mínimo, un día después de la llegada */
  llegada.addEventListener('change', () => {
    if (!llegada.value) return;
    salida.min = masUno(mediodia(llegada.value));
    if (salida.value && salida.value < salida.min) salida.value = salida.min;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const en = raiz.lang === 'en', p = Number($('#personas').value);
    const n = Math.round((mediodia(salida.value) - mediodia(llegada.value)) / 864e5);
    const dia = v => mediodia(v).toLocaleDateString(en ? 'en-US' : 'es-GT', { day: 'numeric', month: 'long', year: 'numeric' });
    const tipo = cuarto.value ? cuarto.selectedOptions[0].text : '';
    const texto = en
      ? `Hi, I'd like to check availability. I arrive on ${dia(llegada.value)} and leave on ${dia(salida.value)} (${n} ${n === 1 ? 'night' : 'nights'}), ${p} ${p === 1 ? 'guest' : 'guests'}.${tipo && ` Room: ${tipo}.`}`
      : `Hola, quiero consultar disponibilidad. Llego el ${dia(llegada.value)} y salgo el ${dia(salida.value)} (${n} ${n === 1 ? 'noche' : 'noches'}), para ${p} ${p === 1 ? 'persona' : 'personas'}.${tipo && ` Cuarto: ${tipo}.`}`;
    window.open(`${form.action}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
})();
