# Zephyr River Lodge: landing page

Landing page de Zephyr River Lodge (Lanquín, Alta Verapaz, Guatemala). HTML, CSS y JavaScript sin frameworks ni compilación.

La página cuenta una historia en dos actos: **The Quiet** (serif, lino y verde) y **The Wild** (letra pesada, terracota y marigold). El cambio ocurre en la sección `#giro`.

## Estructura
- `index.html`: contenido y estructura.
- `css/styles.css`: colores, tipografía y composición. Los colores y el tamaño del logo (`--logo`) están al inicio.
- `css/animations.css`: todo el movimiento. Solo se aplica si la persona no pidió reducirlo.
- `css/responsive.css`: composiciones de tableta y móvil.
- `js/transitions.js`: escenas ligadas al scroll.
- `js/interactions.js`: diario de habitaciones y comparador de día y noche.
- `js/idioma.js`: todos los textos en español e inglés, y el selector ES / EN. `?lang=en` o `?lang=es` abre la página en ese idioma.
- `js/main.js`: menú y consulta por WhatsApp.
- `brand/`: propuestas de marca y versiones anteriores completas.

`css/scrapbook.css`, `css/preloader-tucan.css`, `js/scrapbook.js` y `js/preloader-tucan.js` son de una versión anterior y la página ya no los carga.

## Ejecutar
Sirve la carpeta con cualquier servidor estático, por ejemplo `python -m http.server 5517`. En GitHub Pages, despliega desde la raíz de la rama principal.

## Antes de publicar
- Confirmar la capacidad de cada habitación (el aviso está oculto en `index.html`, marcado con OCULTO).
- Agregar dos reseñas reales en las tarjetas marcadas con OCULTO, con nombre, país y permiso.
- Confirmar la hora de salida: el sitio dice 11:00 y Hostelworld 12:00.
- Pedir permiso a las personas reconocibles en la foto del bar.
- El patrón de `assets/texturas/` es original y no reproduce textiles q'eqchi'. Lo ideal es encargar uno a tejedoras de la zona y darles crédito.

## Contacto incluido
WhatsApp +502 4646 0909 · zephyrlodgelanquin@gmail.com
