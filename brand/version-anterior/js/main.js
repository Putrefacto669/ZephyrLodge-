const heroVideo = document.querySelector('.hero-video');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
// En pantallas pequeñas se queda la imagen fija: el video pesa varios MB.
const wideScreen = window.matchMedia('(min-width: 769px)');
const saveData = navigator.connection?.saveData === true;

function syncHeroVideo() {
  if (!heroVideo) return;
  if (!reducedMotion.matches && wideScreen.matches && !saveData) {
    heroVideo.play().catch(() => {});
  } else {
    heroVideo.pause();
  }
}

// Se espera a que la página termine de cargar para que el video
// no compita con las imágenes ni retrase el preloader.
if (document.readyState === 'complete') syncHeroVideo();
else window.addEventListener('load', syncHeroVideo, { once: true });
reducedMotion.addEventListener('change', syncHeroVideo);
wideScreen.addEventListener('change', syncHeroVideo);

// El preloader (tucán) lo maneja js/preloader-tucan.js

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

function closeMenu() {
  if (!toggle || !nav) return;

  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menú');
  document.body.classList.remove('menu-open');
}

toggle?.addEventListener('click', () => {
  if (!nav) return;

  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  document.body.classList.toggle('menu-open', open);
});

nav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) closeMenu();
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const revealTargets = document.querySelectorAll(
  '.reasons article,.section-head,.timeline li,.room-card,.rooms-info,.tour,.score,.score-bars,.mosaic img,.arrive-info,.faq,.final-cta > *'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
  });
} else {
  revealTargets.forEach(element => element.classList.add('visible'));
}

// Consulta rápida: arma el mensaje y abre WhatsApp (no se envía nada a otro servidor)
const quickBook = document.querySelector('#reservar-rapido');
if (quickBook) {
  const dateInput = quickBook.querySelector('input[name="llegada"]');
  const today = new Date();
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = iso(today);
  quickBook.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(quickBook);
    const [y, m, d] = String(data.get('llegada')).split('-');
    const noches = data.get('noches');
    const personas = data.get('personas');
    const text = `Hola, quiero consultar disponibilidad en Zephyr Lodge: llegada el ${d}/${m}/${y}, ${noches} noche(s), ${personas} persona(s).`;
    window.open(`https://wa.me/50246460909?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });
}

// Botones de la línea de tiempo "Un día en Zephyr"
const timeline = document.querySelector('.timeline');
document.querySelectorAll('.tl-btn').forEach(button => {
  button.addEventListener('click', () => {
    if (!timeline) return;
    const item = timeline.querySelector('li');
    const step = item ? item.getBoundingClientRect().width + 22 : 300;
    timeline.scrollBy({ left: step * Number(button.dataset.dir), behavior: 'smooth' });
  });
});
