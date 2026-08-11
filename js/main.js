// Mobile navigation toggle
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');

navToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
});

siteNav.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  })
);

// Events carousel — on narrow screens one card shows at a time;
// on desktop all three are visible and the arrows/dots still sync.
const cards = Array.from(document.querySelectorAll('.event-card'));
const dots = Array.from(document.querySelectorAll('#eventsDots .dot'));
let current = 0;

function showEvent(index) {
  current = (index + cards.length) % cards.length;
  cards.forEach((card, i) => card.classList.toggle('active', i === current));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === current));
}

document.getElementById('eventsPrev').addEventListener('click', () => showEvent(current - 1));
document.getElementById('eventsNext').addEventListener('click', () => showEvent(current + 1));

// Basic swipe support on the track for touch devices
const track = document.getElementById('eventsTrack');
let touchStartX = null;
track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', (e) => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 40) showEvent(dx < 0 ? current + 1 : current - 1);
  touchStartX = null;
}, { passive: true });

showEvent(0);
