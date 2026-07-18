// main.js — DFA Platform v4.0
// Theme, Language, Canvas

// ==================== THEME ====================
let currentTheme = localStorage.getItem('dfa_theme') || 'light';

function applyTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = currentTheme === 'light' ? '☀' : '☾';
}

function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  localStorage.setItem('dfa_theme', currentTheme);
  applyTheme();
  redrawCanvas();
}

applyTheme();

// ==================== LANGUAGE ====================
let currentLang = localStorage.getItem('dfa_lang') || 'ru';

function switchLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('dfa_lang', lang);
  document.documentElement.lang = lang;
}

// ==================== CANVAS ====================
let canvas, ctx, particles = [], animationId;

function initCanvas(canvasId) {
  canvas = document.getElementById(canvasId);
  if (!canvas) return;
  ctx = canvas.getContext('2d');
  resizeCanvas();
  createParticles();
  window.addEventListener('resize', () => { resizeCanvas(); createParticles(); });
  animate();
}

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}

function createParticles() {
  const count = Math.min(50, Math.floor(canvas.width * canvas.height / 15000));
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const dark = currentTheme === 'dark';
  const dotColor = dark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)';
  const lineColor = dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';

  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
  });

  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      if (Math.sqrt(dx*dx + dy*dy) < 100) {
        ctx.beginPath();
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }

  particles.forEach(p => {
    ctx.beginPath();
    ctx.fillStyle = dotColor;
    ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });

  animationId = requestAnimationFrame(animate);
}

function redrawCanvas() {
  if (animationId) cancelAnimationFrame(animationId);
  createParticles();
  animate();
}

// ==================== INIT ====================
initCanvas('heroCanvas');