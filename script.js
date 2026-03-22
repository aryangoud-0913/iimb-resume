// Aryan Goud Kovelakonda — script.js

// ── Mobile menu ──
const burger  = document.getElementById('burger');
const mobMenu = document.getElementById('mobMenu');

burger.addEventListener('click', () => mobMenu.classList.toggle('open'));
document.querySelectorAll('.mob-link').forEach(l =>
  l.addEventListener('click', () => mobMenu.classList.remove('open'))
);

// ── Scroll reveal ──
const els = document.querySelectorAll(
  '.venture-item, .project-card, .early-item, .skill-col, ' +
  '.edu-item, .leadership-card, .contact-item, .stat'
);
els.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = [...entry.target.parentElement.children];
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${idx * 0.07}s`;
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

els.forEach(el => io.observe(el));

// ── Active nav highlight ──
const sections = document.querySelectorAll('section[id]');
const navAs    = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) cur = s.id;
  });
  navAs.forEach(a => {
    const active = a.getAttribute('href') === `#${cur}`;
    a.style.color = active ? 'var(--accent)' : '';
  });
}, { passive: true });
