// Mobile nav
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
function setNav(open) {
  siteNav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
navToggle.addEventListener('click', () => setNav(!siteNav.classList.contains('open')));
siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setNav(false); });

// Header shadow on scroll
const header = document.getElementById('siteHeader');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Carousel
(function () {
  const track = document.getElementById('carouselTrack');
  if (!track) return;
  const slides = Array.from(track.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('carouselDots');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0, timer = null;

  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Go to photo ' + (i + 1));
    b.addEventListener('click', () => { goTo(i); restart(); });
    dotsWrap.appendChild(b);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(i) {
    slides[index].classList.remove('is-active');
    dots[index].classList.remove('is-active');
    index = (i + slides.length) % slides.length;
    slides[index].classList.add('is-active');
    dots[index].classList.add('is-active');
  }
  function start() { if (!reduce) timer = setInterval(() => goTo(index + 1), 5000); }
  function stop() { clearInterval(timer); }
  function restart() { stop(); start(); }

  document.getElementById('carouselNext').addEventListener('click', () => { goTo(index + 1); restart(); });
  document.getElementById('carouselPrev').addEventListener('click', () => { goTo(index - 1); restart(); });
  const box = document.getElementById('carousel');
  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  box.addEventListener('focusin', stop);
  box.addEventListener('focusout', start);

  // Swipe
  let x0 = null;
  box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) { goTo(index + (dx < 0 ? 1 : -1)); restart(); }
    x0 = null;
  });

  dots[0].classList.add('is-active');
  start();
})();

// Lightbox
(function () {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  document.querySelectorAll('.mosaic .m, .bento .m').forEach(btn => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.full;
      img.alt = btn.dataset.alt || '';
      lb.showModal();
    });
  });
  document.getElementById('lbClose').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
})();

// Enquiry form → WhatsApp
document.getElementById('enquiryForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [
    'Hello, I would like to enquire about admission at Cambridge English School.',
    'Parent: ' + f.get('parent'),
    'Phone: ' + f.get('phone'),
    'Child: ' + f.get('child'),
    'Class: ' + f.get('class')
  ];
  if ((f.get('msg') || '').trim()) lines.push('Message: ' + f.get('msg').trim());
  window.open('https://wa.me/919719119474?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
});
