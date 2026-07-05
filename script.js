// ============================================
// Tahun otomatis di footer
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// Efek "typing" pada peran di hero
// ============================================
const roles = [
  'Calon Intern IT',
  'Android Developer (Firebase)',
  'Data Analyst (Python)',
  'Peminat Jaringan & Keamanan Siber'
];

const typedEl = document.getElementById('typedRole');
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop(){
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, deleting ? 35 : 55);
}

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typedEl.textContent = roles[0];
} else {
  typeLoop();
}

// ============================================
// Scroll reveal sederhana
// ============================================
const revealTargets = document.querySelectorAll(
  '.section-title, .section-sub, .about-grid, .skills-grid, .projects-grid, .timeline, .contact-grid'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

// ============================================
// Toggle menu mobile
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// ============================================
// Signature visual: latar animasi "jaringan" (node + koneksi)
// Melambangkan sisi jaringan/keamanan dari profil.
// ============================================
const canvas = document.getElementById('netCanvas');
const ctx = canvas.getContext('2d');
let nodes = [];
let animationId;

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initNodes(){
  const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 28000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
  }));
}

function drawNet(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // update positions
  nodes.forEach(n => {
    n.x += n.vx;
    n.y += n.vy;
    if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
    if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
  });

  // draw connections between nearby nodes
  const maxDist = 140;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDist) {
        const opacity = (1 - dist / maxDist) * 0.16;
        ctx.strokeStyle = `rgba(232,163,61,${opacity})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }

  // draw nodes
  nodes.forEach(n => {
    ctx.fillStyle = 'rgba(232,163,61,0.45)';
    ctx.beginPath();
    ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  });

  animationId = requestAnimationFrame(drawNet);
}

function startNetwork(){
  resizeCanvas();
  initNodes();
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    drawNet();
  } else {
    // draw a single static frame for reduced-motion users
    drawNet();
    cancelAnimationFrame(animationId);
  }
}

window.addEventListener('resize', () => {
  cancelAnimationFrame(animationId);
  startNetwork();
});

startNetwork();
