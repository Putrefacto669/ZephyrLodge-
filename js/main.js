const preloader = document.querySelector('.preloader');
const heroVideo = document.querySelector('.hero-video');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function syncHeroVideo() {
  if (!heroVideo) return;
  if (!reducedMotion.matches) {
    heroVideo.play().catch(() => {});
  } else {
    heroVideo.pause();
  }
}

syncHeroVideo();
reducedMotion.addEventListener('change', syncHeroVideo);

window.addEventListener('load', () => {
  window.setTimeout(() => preloader?.classList.add('hidden'), 350);
});

// Respaldo: si alguna imagen o fuente tarda, no bloquear la página más de 2.5 s
window.setTimeout(() => preloader?.classList.add('hidden'), 2500);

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
  '.intro-grid,.intro-photo,.signature-heading,.signature-grid article,.section-heading,.stay-card,.room-card,.rooms-info,.experience-content,.dining-copy,.dining-photos img,.location-image,.location-copy,.gallery-grid img,.reviews,.booking-inner'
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
