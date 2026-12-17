/* Idiomas: español e inglés.
   Cada renglón es [español, inglés]. Para cambiar un texto, edítalo aquí Y en index.html:
   la página reconoce cada texto porque uno de los dos idiomas es igual al del HTML.
   Orden para elegir: ?lang=en o ?lang=es en la dirección, la última elección, el idioma del navegador. */
(() => {
  const TEXTOS = [
    ["Saltar al contenido", "Skip to content"],
    ["Zephyr River Lodge, inicio", "Zephyr River Lodge, home"],
    ["Principal", "Main"],
    ["Un día", "One day"],
    ["Camas", "Beds"],
    ["Galería", "Gallery"],
    ["Info", "Info"],
    ["Luz de la página", "Page light"],
    ["Día", "Day"],
    ["Atardecer", "Sunset"],
    ["Noche", "Night"],
    ["Volver a la hora real", "Back to real time"],
    ["Quedate un poco.", "Stay a little."],
    ["Sentí mucho.", "Feel a lot."],
    ["Reservá tu cama", "Book your bed"],
    ["Lanquín, Alta Verapaz. A 400 metros del centro, con una piscina infinita frente a las montañas.", "Lanquín, Alta Verapaz. 400 meters from the center, with an infinity pool facing the mountains."],
    ["Cuatro personas en el borde de la piscina infinita, frente a las montañas", "Four people at the edge of the infinity pool, facing the mountains"],
    ["Un día en Zephyr", "One day at Zephyr"],
    ["Café con vista", "Coffee with a view"],
    ["La niebla se queda en el valle hasta que le da la gana. Vos también podés.", "The mist stays in the valley for as long as it likes. So can you."],
    ["Hay una terraza de madera, una hamaca y montañas al otro lado de la ventana. El desayuno no está incluido, pero podés pedir comida y bebida en el lodge.", "There is a wooden deck, a hammock and mountains on the other side of the window. Breakfast is not included, but you can order food and drinks at the lodge."],
    ["Ventana de marcos negros con vista a techos de palma y montañas", "Black-framed window looking out on palm roofs and mountains"],
    ["Tour a Semuc", "Semuc tour"],
    ["Pozas turquesa sobre un puente natural de piedra caliza. Si podés, dale el día completo.", "Turquoise pools on top of a natural limestone bridge. Give it the full day if you can."],
    ["Pozas y cascadas de Semuc Champey entre la selva", "Pools and waterfalls of Semuc Champey in the jungle"],
    ["Grutas de Lanquín", "Lanquín Caves"],
    ["Cuevas que se recorren por dentro. Al atardecer, los murciélagos salen a trabajar.", "Caves you can walk through. At sunset, the bats head out to work."],
    ["Tubing en el río", "River tubing"],
    ["Una llanta, la corriente y la selva a los lados. Medio día, sin remar mucho.", "A tube, the current and jungle on both sides. Half a day, very little paddling."],
    ["Piscina y swim-up bar", "Pool and swim-up bar"],
    ["El agua termina donde empiezan las montañas. El bar está adentro de la piscina.", "The water ends where the mountains begin. The bar is inside the pool."],
    ["Pedís algo sin salirte del agua. La piscina abre de 8:00 a 20:00.", "Order without leaving the water. The pool is open from 8 am to 8 pm."],
    ["La piscina con el bar adentro, bajo el pabellón de palma, frente a las montañas", "The pool with its bar inside, under the palm pavilion, facing the mountains"],
    ["El mismo pabellón, otra luz. Dura poco.", "Same pavilion, different light. It goes fast."],
    ["Dejá el teléfono un rato. La montaña se ve mejor sin él.", "Put the phone down for a while. The mountain looks better without it."],
    ["El pabellón de palma junto a la piscina al atardecer", "The palm pavilion by the pool at sunset"],
    ["Bar y noche", "Bar and night"],
    ["Aquí nadie cena solo, salvo que quiera.", "Nobody eats alone here, unless they want to."],
    ["Las mesas son largas. Te sentás con desconocidos y te levantás con planes para mañana. Solo mayores de 18.", "The tables are long. You sit down with strangers and get up with plans for tomorrow. Adults 18+ only."],
    ["La piscina y el pabellón iluminados de noche", "The pool and pavilion lit up at night"],
    ["Elegí tu cama", "Pick your bed"],
    ["Tipo", "Type"],
    ["Vista", "View"],
    ["Precio", "Price"],
    ["Dormitorio compartido", "Shared dorm"],
    ["Dormitorio con vista", "Dorm with a view"],
    ["Habitación privada", "Private room"],
    ["Cabaña de madera", "Wooden cabin"],
    ["Camas y literas", "Beds and bunks"],
    ["Cama en dormitorio", "Bed in a dorm"],
    ["Dos camas", "Two beds"],
    ["Consultanos", "Ask us"],
    ["Al bosque", "Forest"],
    ["Montañas y río", "Mountains and river"],
    ["Al verde", "Greenery"],
    ["Según tus fechas", "Depends on your dates"],
    ["Ventanas al bosque", "Forest-facing windows"],
    ["Wifi gratis", "Free wifi"],
    ["Casillero", "Locker"],
    ["Ventanal de lado a lado", "Wall-to-wall window"],
    ["Cuarto solo para ustedes", "A room to yourselves"],
    ["Madera y techo de palma", "Wood and a palm roof"],
    ["Terraza entre la vegetación", "Deck among the greenery"],
    ["Elegir este cuarto", "Choose this room"],
    ["Dormitorio compartido con camas, litera y ventana hacia el bosque", "Shared dorm with beds, a bunk and a window onto the forest"],
    ["Dormitorio con ventanal frente a las montañas", "Dorm with a large window facing the mountains"],
    ["Habitación privada con dos camas y plantas", "Private room with two beds and plants"],
    ["Cabaña de madera con techo de palma", "Wooden cabin with a palm roof"],
    ["Mirá alrededor", "Look around"],
    ["Fotos anteriores", "Previous photos"],
    ["Fotos siguientes", "Next photos"],
    ["Fotos del lodge", "Photos of the lodge"],
    ["Viajeros conversando en la barra del lodge", "Travelers chatting at the lodge bar"],
    ["Terraza de madera con hamaca entre los árboles", "Wooden deck with a hammock among the trees"],
    ["Vista aérea del lodge entre montañas verdes", "Aerial view of the lodge among green mountains"],
    ["El bar de la piscina de noche, con hamacas arriba", "The pool bar at night, with hammocks above"],
    ["Área común con mesas largas de madera", "Common area with long wooden tables"],
    ["La piscina de día, vista desde el jardín", "The pool by day, seen from the garden"],
    ["Neblina del amanecer sobre el valle, con la piscina y el pabellón de palma del lodge", "Dawn mist over the valley, with the lodge pool and its palm-roofed pavilion"],
    ["Antes del lodge estaban el río, la piedra y la gente que vive aquí.", "Before the lodge came the river, the stone and the people who live here."],
    ["Lanquín es territorio q'eqchi', en Alta Verapaz. Preguntá, escuchá y comprá directo a quien hace las cosas.", "Lanquín is Q'eqchi' territory, in Alta Verapaz. Ask, listen and buy directly from the people who make things."],
    ["Antes de venir", "Before you come"],
    ["15:00 a 22:00", "3 pm to 10 pm"],
    ["Antes de las 11:00", "Before 11 am"],
    ["Recepción", "Front desk"],
    ["07:00 a 22:00", "7 am to 10 pm"],
    ["Piscina", "Pool"],
    ["08:00 a 20:00", "8 am to 8 pm"],
    ["Edad", "Age"],
    ["Solo mayores de 18", "Adults 18+ only"],
    ["9.1, con 921 reseñas", "9.1, from 921 reviews"],
    ["¿Cómo llego?", "How do I get there?"],
    ["Estamos en Barrio Esquipulas, a 400 metros del centro de Lanquín. Contanos desde dónde venís cuando nos escribás y te orientamos.", "We are in Barrio Esquipulas, 400 meters from the center of Lanquín. Tell us where you're coming from when you write and we'll point you the right way."],
    ["¿Cómo se paga?", "How do I pay?"],
    ["Al llegar, en efectivo, con tarjeta de crédito o débito, o por transferencia.", "On arrival, by cash, credit or debit card, or bank transfer."],
    ["¿Puedo cancelar?", "Can I cancel?"],
    ["Sí, hasta 3 días antes de tu llegada. Si cancelás después o no te presentás, se cobra la primera noche.", "Yes, up to 3 days before you arrive. If you cancel later or don't show up, the first night is charged."],
    ["¿Hay wifi y estacionamiento?", "Is there wifi and parking?"],
    ["Sí, los dos son gratis. También hay casilleros y consigna de equipaje.", "Yes, both are free. There are also lockers and luggage storage."],
    ["¿Se aceptan mascotas?", "Are pets allowed?"],
    ["No se aceptan mascotas.", "Pets are not allowed."],
    ["Abrir en Google Maps", "Open in Google Maps"],
    ["Reservar", "Book"],
    ["Fechas, personas y cuarto", "Dates, guests and room"],
    ["Llegada", "Arrival"],
    ["Salida", "Departure"],
    ["Personas", "Guests"],
    ["Cuarto", "Room"],
    ["Todavía no sé", "Not sure yet"],
    ["Enviar por WhatsApp", "Send on WhatsApp"]
  ];
  const PAGINA = [
    ["Zephyr River Lodge | Lanquín, Alta Verapaz", "Un día en Zephyr River Lodge, Lanquín: café con vista, Semuc Champey, piscina infinita, atardecer y bar. Dormitorios, habitaciones y cabañas a 400 metros del centro."],
    ["Zephyr River Lodge | Lanquín, Guatemala", "One day at Zephyr River Lodge, Lanquín: coffee with a view, Semuc Champey, infinity pool, sunset and bar. Dorms, rooms and cabins 400 meters from the center."]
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
    if (n.data.trim() && !n.parentElement.closest('script,.idiomas,.ahora-hora')) { const nodo = n; anotar(n.data, v => { nodo.data = v; }); }
  }
  ['alt', 'aria-label'].forEach(a => $$(`[${a}]`).forEach(el => {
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
