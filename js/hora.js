/* Los botones Día, Atardecer y Noche cambian la luz a mano, hasta volver a la hora real o recargar.
   La portada y los tonos siguen la hora de Guatemala, sin importar dónde esté quien visita.
   Para probar: ?hora=6, ?hora=12, ?hora=17 o ?hora=21 en la dirección.
   Los tonos de cada momento están en css/styles.css (html[data-hora=...]).
   Va sin defer para que la foto correcta sea la primera que se descarga. */
(() => {
  const raiz = document.documentElement;
  /* desde: hora en que empieza cada momento (18.5 = 18:30) */
  const MOMENTOS = [
    { id: 'amanecer', desde: 5, foto: 'lodge-amanecer', anchos: [1200, 1800, 2400], alt: ['Neblina del amanecer sobre el valle, con la piscina y el pabellón de palma del lodge', 'Dawn mist over the valley, with the lodge pool and its palm-roofed pavilion'] },
    { id: 'dia', desde: 8, foto: 'horizonte', anchos: [1400, 2400], movil: 'horizonte-movil', alt: ['Cuatro personas en el borde de la piscina infinita, frente a las montañas', 'Four people at the edge of the infinity pool, facing the mountains'] },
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
    if (manual) return MOMENTOS.find(x => x.id === manual);
    const [h, m] = ahora(), t = h + m / 60;
    return MOMENTOS.filter(x => t >= x.desde).pop() || MOMENTOS[MOMENTOS.length - 1];
  };
  const serie = x => x.anchos.map(w => `assets/${x.foto}${w === 1200 ? '' : '-' + w}.webp ${w}w`).join(', ');
  const angosto = matchMedia('(max-width: 820px)');
  let manual = null;

  let actual = momento();
  raiz.dataset.hora = actual.id;

  function foto() {
    const img = document.querySelector('.llegada-foto img');
    if (angosto.matches && actual.movil) { img.removeAttribute('srcset'); img.src = `assets/${actual.movil}.webp`; return; }
    img.sizes = TAMANOS;
    img.srcset = serie(actual);
    img.src = `assets/${actual.foto}${actual.anchos[0] === 1200 ? '' : '-' + actual.anchos[0]}.webp`;
  }
  function textos() {
    const en = raiz.lang === 'en', [h, m] = ahora(), min = String(m).padStart(2, '0');
    const reloj = `${h % 12 || 12}:${min} ${en ? (h < 12 ? 'am' : 'pm') : (h < 12 ? 'a. m.' : 'p. m.')}`;
    document.querySelector('.ahora').textContent = en ? `${reloj} in Lanquín` : `${reloj} en Lanquín`;
    document.querySelector('.llegada-foto img').alt = actual.alt[en ? 1 : 0];
    /* El amanecer cuenta como día en los tres botones */
    document.querySelectorAll('.temas button').forEach(b => b.setAttribute('aria-pressed', b.value === (actual.id === 'amanecer' ? 'dia' : actual.id)));
    document.querySelector('.volver').hidden = !manual;
  }
  function revisar() {
    const m = momento();
    if (m !== actual) { actual = m; raiz.dataset.hora = m.id; foto(); }
    textos();
  }
  window.zephyrFoto = foto;
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.temas button').forEach(b => b.addEventListener('click', () => { manual = b.value; revisar(); }));
    document.querySelector('.volver').addEventListener('click', () => { manual = null; revisar(); });
    textos();
  });
  angosto.addEventListener('change', foto);
  document.addEventListener('idioma', textos);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) revisar(); });
  setInterval(revisar, 15000);
})();
