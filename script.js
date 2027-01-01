// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = 'Menu';
}));

// Border under the nav once the page scrolls
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Subtle reveal on scroll
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.05 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Highlight the nav link of the section in view
const links = [...navLinks.querySelectorAll('a[href^="#"]')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
links.forEach(a => {
  const section = document.querySelector(a.getAttribute('href'));
  if (section) sectionObserver.observe(section);
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Emulator / simulation comparison
const compare = document.getElementById('compare');
const slider = document.getElementById('slider');
const setPos = () => compare.style.setProperty('--pos', slider.value + '%');
slider.addEventListener('input', setPos);
setPos();

const stageButtons = document.querySelectorAll('[data-stage]');
stageButtons.forEach(btn => btn.addEventListener('click', () => {
  document.getElementById('imgSim').src = `assets/simulation-${btn.dataset.stage}.webp`;
  document.getElementById('imgEmu').src = `assets/emulator-${btn.dataset.stage}.webp`;
  stageButtons.forEach(b => b.setAttribute('aria-pressed', b === btn));
}));
