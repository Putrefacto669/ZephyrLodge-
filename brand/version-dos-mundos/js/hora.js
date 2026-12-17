/* La portada y los tonos siguen la hora de Guatemala, sin importar dónde esté quien visita.
   Para probar: ?hora=6, ?hora=12, ?hora=17 o ?hora=21 en la dirección.
   Los tonos de cada momento están en css/styles.css (html[data-hora=...]).
   Va sin defer para que la foto correcta sea la primera que se descarga. */
(() => {
  const raiz = document.documentElement;
  /* desde: hora en que empieza cada momento (18.5 = 18:30) */
  const MOMENTOS = [
    { id: 'amanecer', desde: 5, foto: 'lodge-amanecer', anchos: [1200, 1800, 2400], alt: ['Neblina del amanecer sobre el valle, con la piscina y el pabellón de palma del lodge', 'Dawn mist over the valley, with the lodge pool and its palm-roofed pavilion'] },
    { id: 'dia', desde: 8, foto: 'xdtsbdbx4fbxedbaryje', anchos: [1200, 2400], alt: ['Vista aérea del lodge entre montañas verdes', 'Aerial view of the lodge among green mountains'] },
    { id: 'tarde', desde: 16, foto: 'um6pmxz8u4aq2rnv4s3e', anchos: [1200, 2400], alt: ['El pabellón de palma junto a la piscina al atardecer', 'The palm pavilion by the pool at sunset'] },
    { id: 'noche', desde: 18.5, foto: '9b00ddf0', anchos: [1200, 2400], alt: ['La piscina y el pabellón iluminados de noche', 'The pool and pavilion lit up at night'] }
  ];
  const TAMANOS = '(max-width:820px) 160vw, 100vw';
  const prueba = /^(\d{1,2})(?::(\d{2}))?$/.exec(new URLSearchParams(location.search).get('hora') || '');

  function ahora() {
    if (prueba) return [prueba[1] % 24, Number(prueba[2] || 0)];
    /* Guatemala está en UTC-6 todo el año, sin horario de verano */
    const g = new Date(Date.now() - 6 * 36e5);
    return [g.getUTCHours(), g.getUTCMinutes()];
  }
  const momento = () => {
    const [h, m] = ahora(), t = h + m / 60;
    return MOMENTOS.filter(x => t >= x.desde).pop() || MOMENTOS[MOMENTOS.length - 1];
  };
  const serie = x => x.anchos.map(w => `../../assets/${x.foto}${w === 1200 ? '' : '-' + w}.webp ${w}w`).join(', ');

  let actual = momento();
  raiz.dataset.hora = actual.id;

  function foto() {
    const img = document.querySelector('.llegada-foto img');
    img.sizes = TAMANOS;
    img.srcset = serie(actual);
    img.src = `../../assets/${actual.foto}.webp`;
  }
  function textos() {
    const en = raiz.lang === 'en', [h, m] = ahora(), min = String(m).padStart(2, '0');
    const reloj = `${h % 12 || 12}:${min} ${en ? (h < 12 ? 'am' : 'pm') : (h < 12 ? 'a. m.' : 'p. m.')}`;
    document.querySelector('.llegada-hora').textContent = en ? `${reloj} in Lanquín` : `${reloj} en Lanquín`;
    document.querySelector('.llegada-foto img').alt = actual.alt[en ? 1 : 0];
  }
  function revisar() {
    const m = momento();
    if (m !== actual) { actual = m; raiz.dataset.hora = m.id; foto(); }
    textos();
  }
  window.zephyrFoto = foto;
  document.addEventListener('idioma', textos);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) revisar(); });
  setInterval(revisar, 15000);
})();
