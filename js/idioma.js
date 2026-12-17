/* Idiomas: español e inglés.
   Cada renglón es [español, inglés]. Para cambiar un texto, edítalo aquí Y en index.html:
   la página reconoce cada texto porque uno de los dos idiomas es igual al del HTML.
   Orden para elegir: ?lang=en o ?lang=es en la dirección, la última elección, el idioma del navegador. */
(() => {
  const TEXTOS = [
    // El día, camas, galería y reserva fija
    ['El día', 'The day'],
    ['Camas', 'Beds'],
    ['Galería', 'Gallery'],
    ['Info', 'Info'],
    ['Luz de la página', 'Page light'],
    ['Atardecer', 'Sunset'],
    ['Volver a la hora real', 'Back to real time'],
    ['Reservá tu cama', 'Book your bed'],
    ['Café con vista', 'Coffee with a view'],
    ['Piscina y', 'Pool and'],
    ['swim-up bar', 'swim-up bar'],
    ['Viajeros con bebidas en el borde de la piscina', 'Travelers with drinks at the edge of the pool'],
    ['Elegí tu cama', 'Pick your bed'],
    ['Tipo', 'Type'],
    ['Vista', 'View'],
    ['Precio', 'Price'],
    ['Cama en dormitorio', 'Bed in a dorm'],
    ['Consultanos', 'Ask us'],
    ['Al bosque', 'Forest'],
    ['Montañas y río', 'Mountains and river'],
    ['Al verde', 'Greenery'],
    ['Según tus fechas', 'Depends on your dates'],
    ['Elegir este cuarto', 'Choose this room'],
    ['Mirá alrededor', 'Look around'],
    ['Fotos anteriores', 'Previous photos'],
    ['Fotos siguientes', 'Next photos'],
    ['Fotos del lodge', 'Photos of the lodge'],
    ['Terraza de madera con sillas y vista a las montañas', 'Wooden deck with chairs and a mountain view'],
    ['Sillas y sombrilla junto a la piscina al anochecer', 'Chairs and an umbrella by the pool at dusk'],
    ['La piscina de día, vista desde el jardín', 'The pool by day, seen from the garden'],
    ['La piscina y el pabellón de palma desde el aire', 'The pool and palm pavilion from above'],
    ['La piscina con el bar adentro, bajo el pabellón de palma, frente a las montañas', 'The pool with its bar inside, under the palm pavilion, facing the mountains'],
    ['El agua termina donde empiezan las montañas. El bar está adentro de la piscina.', 'The water ends where the mountains begin. The bar is inside the pool.'],
    ['Pedís algo sin salirte del agua. La piscina abre de 8:00 a 20:00.', 'Order without leaving the water. The pool is open from 8 am to 8 pm.'],
    ['Elegir fechas', 'Choose dates'],
    ['Fechas, personas y cuarto', 'Dates, guests and room'],
    ['Cuarto', 'Room'],
    ['Enviar por WhatsApp', 'Send on WhatsApp'],

    ['Saltar al contenido', 'Skip to content'],
    ['Zephyr River Lodge, inicio', 'Zephyr River Lodge, home'],
    ['Principal', 'Main'], ['Menú', 'Menu'], ['Inicio', 'Home'], ['Cerrar', 'Close'],
    ['La calma', 'The quiet'], ['Habitaciones', 'Rooms'], ['La noche', 'The night'], ['Reservar', 'Book'],

    // Portada
    ['Quedate un poco.', 'Stay a little.'], ['Sentí mucho.', 'Feel a lot.'],
    ['Lanquín, Alta Verapaz. Un día entero, con su calma y su noche.', 'Lanquín, Alta Verapaz. One whole day, with its quiet and its night.'],
    ['Baja despacio', 'Scroll slowly'],
    ['Neblina del amanecer sobre el valle, con la piscina y el pabellón de palma del lodge', 'Dawn mist over the valley, with the lodge pool and its palm-roofed pavilion'],

    // La calma
    ['La niebla se queda en el valle hasta que le da la gana. Vos también podés.', 'The mist stays in the valley for as long as it likes. So can you.'],
    ['Zephyr está en Barrio Esquipulas, a 400 metros del centro de Lanquín. Hay una terraza de madera, una hamaca y montañas al otro lado de la ventana.', 'Zephyr is in Barrio Esquipulas, 400 meters from the center of Lanquín. There is a wooden deck, a hammock and mountains on the other side of the window.'],
    ['La terraza', 'The deck'], ['El jardín', 'The garden'], ['La piscina, al final de la tarde', 'The pool, late in the afternoon'],
    ['Cuatro personas en la piscina mirando las montañas al atardecer', 'Four people in the pool looking at the mountains at sunset'],
    ['Ventana de marcos negros con vista a techos de palma y montañas', 'Black-framed window looking out on palm roofs and mountains'],
    ['Terraza de madera con hamaca entre los árboles', 'Wooden deck with a hammock among the trees'],

    // Habitaciones
    ['Cuatro maneras de', 'Four ways to'], ['despertar.', 'wake up.'],
    ['Un diario de viaje con los cuatro cuartos. Pasa la hoja.', 'A travel diary of our four kinds of rooms. Turn the page.'],
    ['Dormitorios compartidos', 'Shared dorms'], ['Dormitorio con vista', 'Dorm with a view'], ['Habitación privada', 'Private room'], ['Cabañas de madera', 'Wooden cabins'],
    ['la ventana da al bosque', 'the window faces the forest'], ['despertar mirando el valle', 'waking up to the valley'], ['descansar a tu ritmo', 'rest at your own pace'], ['entre la vegetación', 'tucked into the green'],
    ['Camas y literas', 'Beds and bunks'], ['Ventanas al bosque', 'Forest-facing windows'], ['Wifi gratis', 'Free wifi'], ['Casillero', 'Locker'],
    ['Ventanal de lado a lado', 'Wall-to-wall window'], ['Vista a las montañas y al río', 'Mountain and river views'],
    ['Dos camas', 'Two beds'], ['Plantas y ventanas al verde', 'Plants and windows onto the green'],
    ['Madera y techo de palma', 'Wood and a palm roof'], ['Terraza entre la vegetación', 'Deck among the greenery'],
    ['Capacidad por confirmar con el lodge', 'Capacity to be confirmed with the lodge'], ['Consultar por WhatsApp', 'Ask on WhatsApp'],
    ['Compartido', 'Shared'], ['Con vista', 'View'], ['Privada', 'Private'], ['Cabaña', 'Cabin'],
    ['Pasar a la siguiente habitación', 'Turn to the next room'], ['Elegir habitación', 'Choose a room'], ['Habitación anterior', 'Previous room'], ['Habitación siguiente', 'Next room'],
    ['Dormitorio con ventanal frente a las montañas', 'Dorm with a large window facing the mountains'],
    ['Dormitorio compartido con camas, litera y ventana hacia el bosque', 'Shared dorm with beds, a bunk and a window onto the forest'],
    ['Habitación privada con dos camas y plantas', 'Private room with two beds and plants'], ['Cabaña de madera con techo de palma', 'Wooden cabin with a palm roof'],

    // Alrededores
    ['Entre la', 'Somewhere between'], ['aventura', 'adventure'], ['y la', 'and'], ['calma.', 'stillness.'],
    ['Alrededores', 'Around the lodge'],
    ['Pozas turquesa sobre un puente natural de piedra caliza. Es el plan de un día completo.', 'Turquoise pools on top of a natural limestone bridge. Give it a full day.'],
    ['Grutas de Lanquín', 'Lanquín Caves'], ['Cuevas que se recorren por dentro. Al atardecer, los murciélagos salen a trabajar.', 'Caves you can walk through. At sunset, the bats head out to work.'],
    ['Tubing en el río', 'River tubing'], ['Una llanta, la corriente y la selva a los lados. Medio día, sin remar mucho.', 'A tube, the current and jungle on both sides. Half a day, very little paddling.'],
    ['Preguntar por los tours', 'Ask about the tours'],
    ['Pozas y cascadas de Semuc Champey entre la selva', 'Pools and waterfalls of Semuc Champey in the jungle'], ['Vista aérea del lodge entre montañas verdes', 'Aerial view of the lodge among green mountains'],

    // El cambio
    ['El cambio', 'The turning point'],
    ['Llevate la calma.', 'Take the quiet.'], ['Guardá la sensación.', 'Keep the feeling.'], ['Pero esta historia tiene otro lado...', "But there's another side to this story..."],
    ['No tanta', 'Not so'], ['calma.', 'quiet.'],
    ['El mismo pabellón de palma al atardecer', 'The same palm pavilion at sunset'], ['La piscina y el pabellón iluminados de noche', 'The pool and pavilion lit up at night'],

    // La noche
    ['Que', 'Let the'], ['entre', 'night'], ['la noche.', 'in.'],
    ['Bar junto a la piscina', 'Poolside bar'], ['Mesas largas', 'Long tables'], ['Solo mayores de 18', 'Adults 18+ only'], ['Viajeros de todos lados', 'Travelers from everywhere'],
    ['Aquí nadie cena solo, salvo que quiera.', 'Nobody eats alone here, unless they want to.'],
    ['El bar está junto a la piscina y las mesas son largas. Te sentás con desconocidos y te levantás con planes para mañana.', 'The bar is by the pool and the tables are long. You sit down with strangers and get up with plans for tomorrow.'],
    ['Juntá historias.', 'Make some stories.'], ['Mismo lugar, otra hora', 'Same place, another hour'], ['Día', 'Day'], ['Noche', 'Night'],
    ['Viajeros conversando en la barra del lodge', 'Travelers chatting at the lodge bar'], ['Área común con mesas largas de madera', 'Common area with long wooden tables'],
    ['La piscina iluminada de noche', 'The pool lit up at night'], ['La piscina y el pabellón de palma por la tarde, frente a las montañas', 'The pool and palm pavilion in the afternoon, facing the mountains'], ['La piscina de día, entre palmas y flores', 'The pool by day, among palms and flowers'], ['El bar de la piscina de noche, con hamacas arriba', 'The pool bar at night, with hammocks above'], ['Comparar el día y la noche', 'Compare day and night'],

    // Guatemala
    ['Con raíz en', 'Rooted in'],
    ['Antes del lodge estaban el río, la piedra y la gente que vive aquí.', 'Before the lodge came the river, the stone and the people who live here.'],
    ["Lanquín es territorio q'eqchi', en Alta Verapaz. Preguntá, escuchá y comprá directo a quien hace las cosas.", "Lanquín is Q'eqchi' territory, in Alta Verapaz. Ask, listen and buy directly from the people who make things."],
    ["El patrón de esta página es original: son sus líneas de viento vueltas escalón. No copia tejidos q'eqchi', porque esos diseños pertenecen a quienes los tejen.", "The pattern on this page is original: its wind lines, turned into steps. It does not copy Q'eqchi' textiles, because those designs belong to the people who weave them."],
    ['Palma', 'Palm'], ['Madera', 'Wood'], ['Agua', 'Water'], ['Piedra caliza', 'Limestone'],

    // Reseñas
    ['Calificación general en Hostelworld, con 921 reseñas.', 'Overall rating on Hostelworld, from 921 reviews.'], ['Leerlas todas', 'Read them all'], ['Ubicación', 'Location'], ['Atmósfera', 'Atmosphere'],
    ['Aquí va una reseña real', 'A real review goes here'], ['Espacio reservado. Falta el texto, el nombre, el país y el permiso.', 'Reserved space. Still needs the text, name, country and permission.'], ['Y aquí, otra', 'And another here'], ['Espacio reservado.', 'Reserved space.'],

    // Reserva y datos prácticos
    ['Nos vemos', 'See you'], ['en Zephyr.', 'at Zephyr.'], ['El lodge al amanecer', 'The lodge at dawn'], ['El lodge de noche', 'The lodge at night'],
    ['Contanos cuándo llegás. Te respondemos por WhatsApp con disponibilidad y precio.', "Tell us when you arrive. We'll reply on WhatsApp with availability and price."],
    ['Llegada', 'Arrival'], ['Salida', 'Departure'], ['Personas', 'Guests'],
    ['Habitación', 'Room'], ['Todavía no sé', 'Not sure yet'], ['Dormitorio compartido', 'Shared dorm'], ['Cabaña de madera', 'Wooden cabin'],
    ['9.1 en Hostelworld, con 921 reseñas', '9.1 on Hostelworld, from 921 reviews'], ['Pagás al llegar', 'Pay on arrival'], ['Cancelás hasta 3 días antes', 'Cancel up to 3 days before'],
    ['¿Desde dónde venís?', 'Where are you coming from?'], ['Elegí tu punto de partida y preguntanos cómo llegar a Lanquín.', 'Pick your starting point and ask us how to get to Lanquín.'],
    ['Ciudad de Guatemala', 'Guatemala City'], ['Flores o Tikal', 'Flores or Tikal'], ['Otro lugar', 'Somewhere else'],
    ['15:00 a 22:00', '3 pm to 10 pm'], ['Antes de las 11:00', 'Before 11 am'], ['Recepción', 'Front desk'], ['07:00 a 22:00', '7 am to 10 pm'], ['Piscina', 'Pool'], ['08:00 a 20:00', '8 am to 8 pm'], ['Edad', 'Age'],
    ['¿Incluye desayuno?', 'Is breakfast included?'], ['No está incluido, pero podés pedir comida y bebida en el lodge.', 'It is not included, but you can order food and drinks at the lodge.'],
    ['¿Cómo se paga?', 'How do I pay?'], ['Al llegar, en efectivo, con tarjeta de crédito o débito, o por transferencia.', 'On arrival, by cash, credit or debit card, or bank transfer.'],
    ['¿Puedo cancelar?', 'Can I cancel?'], ['Sí, hasta 3 días antes de tu llegada. Si cancelás después o no te presentás, se cobra la primera noche.', "Yes, up to 3 days before you arrive. If you cancel later or don't show up, the first night is charged."],
    ['¿Hay wifi y estacionamiento?', 'Is there wifi and parking?'], ['Sí, los dos son gratis. También hay casilleros y consigna de equipaje.', 'Yes, both are free. There are also lockers and luggage storage.'],
    ['¿Se aceptan mascotas?', 'Are pets allowed?'], ['No se aceptan mascotas.', 'Pets are not allowed.'],
    ['Abrir en Google Maps', 'Open in Google Maps'],

    // Mensajes de WhatsApp
    ['Hola, quiero consultar los dormitorios compartidos', "Hi, I'd like to ask about the shared dorms"], ['Hola, quiero consultar el dormitorio con vista', "Hi, I'd like to ask about the dorm with a view"],
    ['Hola, quiero consultar la habitación privada', "Hi, I'd like to ask about the private room"], ['Hola, quiero consultar las cabañas', "Hi, I'd like to ask about the cabins"],
    ['Hola, ¿cómo llego a Zephyr desde Antigua Guatemala?', 'Hi, how do I get to Zephyr from Antigua Guatemala?'], ['Hola, ¿cómo llego a Zephyr desde la Ciudad de Guatemala?', 'Hi, how do I get to Zephyr from Guatemala City?'],
    ['Hola, ¿cómo llego a Zephyr desde Flores?', 'Hi, how do I get to Zephyr from Flores?'], ['Hola, ¿cómo llego a Zephyr desde Río Dulce?', 'Hi, how do I get to Zephyr from Río Dulce?'], ['Hola, quiero saber cómo llegar a Zephyr', "Hi, I'd like to know how to get to Zephyr"],
    ['Hola, quiero información de los tours', "Hi, I'd like some information about the tours"]
  ];
  /* Titulares que se animan palabra por palabra: se reemplazan enteros */
  const TITULARES = {
    't-calma': ['Hay lugares que te piden <em>ir despacio.</em>', 'Some places ask you to <em>slow down.</em>'],
    't-vis': ['Lo dejaron <em>por escrito.</em>', 'They wrote <em>it down.</em>']
  };
  const PAGINA = [
    ['Zephyr River Lodge | Lanquín, Alta Verapaz', 'Zephyr River Lodge en Lanquín, Alta Verapaz. Un lado tranquilo entre los árboles y otro que despierta de noche. Habitaciones, cabañas, piscina y bar a 400 metros del centro.'],
    ['Zephyr River Lodge | Lanquín, Guatemala', 'Zephyr River Lodge in Lanquín, Alta Verapaz. A quiet side among the trees and another that wakes up at night. Rooms, cabins, pool and bar, 400 meters from the center.']
  ];

  const raiz = document.documentElement, $$ = s => [...document.querySelectorAll(s)];
  const par = new Map();
  TEXTOS.forEach(t => t.forEach(v => { if (!par.has(v)) par.set(v, t); }));

  /* Se recorre el documento una sola vez y se guarda cómo escribir cada texto */
  const cambios = [];
  const anotar = (valor, escribir) => {
    const t = par.get(valor.trim().replace(/\s+/g, ' '));
    if (t) cambios.push(i => escribir(valor.replace(valor.trim(), () => t[i])));
  };
  const paseo = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = paseo.nextNode());) {
    if (n.data.trim() && !n.parentElement.closest('script,.palabras,.idiomas,.ahora,.sol')) { const nodo = n; anotar(n.data, v => { nodo.data = v; }); }
  }
  ['alt', 'aria-label', 'data-col'].forEach(a => $$(`[${a}]`).forEach(el => {
    if (!el.closest('.idiomas')) anotar(el.getAttribute(a), v => el.setAttribute(a, v));
  }));
  $$('a[href*="wa.me/"]').forEach(el => {
    const u = new URL(el.href);
    anotar(u.searchParams.get('text') || '', v => { el.href = `${u.origin}${u.pathname}?text=${encodeURIComponent(v)}`; });
  });

  const botones = $$('.idiomas button');
  function poner(idioma) {
    const i = idioma === 'en' ? 1 : 0;
    raiz.lang = idioma;
    cambios.forEach(c => c(i));
    Object.entries(TITULARES).forEach(([id, t]) => { document.getElementById(id).innerHTML = t[i]; });
    $$('main [lang]').forEach(el => { el.lang = idioma; });
    document.title = PAGINA[i][0];
    document.querySelector('meta[name=description]').content = PAGINA[i][1];
    botones.forEach(b => b.setAttribute('aria-pressed', b.value === idioma));
    document.dispatchEvent(new Event('idioma'));
  }

  const valido = v => v === 'es' || v === 'en' ? v : null;
  const guardado = () => { try { return localStorage.getItem('zephyr-idioma'); } catch { return null; } };
  botones.forEach(b => b.addEventListener('click', () => {
    /* El texto cambia de largo: se conserva la sección que la persona estaba viendo */
    const medio = innerHeight / 2, zona = $$('main > section').find(s => s.getBoundingClientRect().bottom > medio);
    const r = zona?.getBoundingClientRect(), parte = r && (medio - r.top) / r.height;
    poner(b.value);
    if (zona && scrollY > 0) {
      const q = zona.getBoundingClientRect();
      scrollTo({ top: scrollY + q.top + parte * q.height - medio, behavior: 'instant' });
    }
    /* Un ?lang= en la dirección ya no debe ganarle a la elección */
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u); }
    try { localStorage.setItem('zephyr-idioma', b.value); } catch { /* sin almacenamiento, solo no se recuerda */ }
  }));
  poner(valido(new URLSearchParams(location.search).get('lang')) || valido(guardado()) || (/^es/i.test(navigator.language) ? 'es' : 'en'));
})();
