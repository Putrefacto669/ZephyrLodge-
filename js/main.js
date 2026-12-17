/* Menú y reserva */
(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const cajon = $('.cajon');
  $('.abrir').addEventListener('click', () => cajon.showModal());
  cajon.addEventListener('click', e => { if (e.target === cajon || e.target.closest('a,button')) cajon.close(); });

  /* Reserva: arma el mensaje y abre WhatsApp. No se guarda ningún dato. */
  const form = $('.reserva'), fecha = $('#llegada'), hoy = new Date();
  fecha.min = [hoy.getFullYear(), String(hoy.getMonth() + 1).padStart(2, '0'), String(hoy.getDate()).padStart(2, '0')].join('-');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = Number($('#noches').value), p = Number($('#personas').value);
    const en = document.documentElement.lang === 'en';
    const dia = new Date(fecha.value + 'T12:00').toLocaleDateString(en ? 'en-US' : 'es-GT', { day: 'numeric', month: 'long', year: 'numeric' });
    const texto = en
      ? `Hi, I'd like to check availability. I arrive on ${dia}, for ${n} ${n === 1 ? 'night' : 'nights'}, ${p} ${p === 1 ? 'guest' : 'guests'}.`
      : `Hola, quiero consultar disponibilidad. Llego el ${dia}, por ${n} ${n === 1 ? 'noche' : 'noches'}, para ${p} ${p === 1 ? 'persona' : 'personas'}.`;
    window.open(`${form.action}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
})();
