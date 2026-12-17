/* Menú y reserva */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const cajon = $('.cajon');
  $('.abrir').addEventListener('click', () => cajon.showModal());
  cajon.addEventListener('click', e => { if (e.target === cajon || e.target.closest('a,button')) cajon.close(); });

  /* Reserva: arma el mensaje y abre WhatsApp. No se guarda ningún dato. */
  const form = $('.reserva'), llegada = $('#llegada'), salida = $('#salida'), cuarto = $('#cuarto');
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
    const en = document.documentElement.lang === 'en', p = Number($('#personas').value);
    const n = Math.round((mediodia(salida.value) - mediodia(llegada.value)) / 864e5);
    const dia = v => mediodia(v).toLocaleDateString(en ? 'en-US' : 'es-GT', { day: 'numeric', month: 'long', year: 'numeric' });
    const tipo = cuarto.value ? cuarto.selectedOptions[0].text : '';
    const texto = en
      ? `Hi, I'd like to check availability. I arrive on ${dia(llegada.value)} and leave on ${dia(salida.value)} (${n} ${n === 1 ? 'night' : 'nights'}), ${p} ${p === 1 ? 'guest' : 'guests'}.${tipo && ` Room: ${tipo}.`}`
      : `Hola, quiero consultar disponibilidad. Llego el ${dia(llegada.value)} y salgo el ${dia(salida.value)} (${n} ${n === 1 ? 'noche' : 'noches'}), para ${p} ${p === 1 ? 'persona' : 'personas'}.${tipo && ` Habitación: ${tipo}.`}`;
    window.open(`${form.action}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
})();
