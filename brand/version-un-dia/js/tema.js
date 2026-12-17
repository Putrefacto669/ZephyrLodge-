/* Tema según la hora real de Guatemala: dia, atardecer o noche.
   Los botones de la cabecera lo cambian a mano hasta recargar la página.
   Para probar: ?hora=12, ?hora=17:30 o ?hora=21. Los colores están en css/styles.css.
   Va sin defer para que la página abra ya con su color. */
(() => {
  const raiz = document.documentElement;
  const DESDE = [['dia', 5.5], ['atardecer', 16.5], ['noche', 18.5]];
  const BARRA = { dia: '#e3e6e1', atardecer: '#ffc9ae', noche: '#060f2b' };
  const prueba = /^(\d{1,2})(?::(\d{2}))?$/.exec(new URLSearchParams(location.search).get('hora') || '');
  let manual = null;

  function ahora() {
    if (prueba) return [prueba[1] % 24, Number(prueba[2] || 0)];
    /* Guatemala está en UTC-6 todo el año, sin horario de verano */
    const g = new Date(Date.now() - 6 * 36e5);
    return [g.getUTCHours(), g.getUTCMinutes()];
  }
  function segunHora() {
    const [h, m] = ahora(), t = h + m / 60;
    return (DESDE.filter(x => t >= x[1]).pop() || DESDE[2])[0];
  }
  function pintar() {
    const tema = manual || segunHora();
    raiz.dataset.tema = tema;
    document.querySelector('meta[name=theme-color]').content = BARRA[tema];
    const hora = document.querySelector('.ahora-hora');
    if (!hora) return;
    const en = raiz.lang === 'en', [h, m] = ahora(), min = String(m).padStart(2, '0');
    hora.textContent = en ? `${h % 12 || 12}:${min} ${h < 12 ? 'am' : 'pm'} in Lanquín right now.` : `${h}:${min} en Lanquín ahora mismo.`;
    document.querySelectorAll('.temas button').forEach(b => b.setAttribute('aria-pressed', b.value === tema));
    document.querySelector('.ahora-volver').hidden = !manual || manual === segunHora();
  }
  pintar();
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.temas button').forEach(b => b.addEventListener('click', () => { manual = b.value; pintar(); }));
    document.querySelector('.ahora-volver').addEventListener('click', () => { manual = null; pintar(); });
    pintar();
  });
  document.addEventListener('idioma', pintar);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) pintar(); });
  setInterval(pintar, 15000);
})();
