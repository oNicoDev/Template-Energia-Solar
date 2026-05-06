// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => item.classList.toggle('open'));
});

// Calc tabs
document.querySelectorAll('.calc-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// Roof type select
document.querySelectorAll('.calc .field .svc-tag').forEach(t => {
  t.addEventListener('click', () => {
    document.querySelectorAll('.calc .field .svc-tag').forEach(o => {
      o.style.background = '';
      o.style.color = '';
      o.style.borderColor = '';
    });
    t.style.background = 'var(--sun)';
    t.style.color = '#1A1604';
    t.style.borderColor = 'var(--sun)';
  });
});

// Slider calculator
const bill = document.getElementById('bill');
const billVal = document.getElementById('bill-val');
const rMonth = document.getElementById('r-month');
const rBack = document.getElementById('r-back');
const rKwp = document.getElementById('r-kwp');
const rCo2 = document.getElementById('r-co2');
function updateCalc() {
  const v = +bill.value;
  billVal.textContent = v.toLocaleString('pt-BR');
  rMonth.textContent = Math.round(v * 0.9).toLocaleString('pt-BR');
  rKwp.textContent = (v / 125).toFixed(1);
  rBack.textContent = (3.2 + (5000 - v) / 5000 * 1.5).toFixed(1);
  rCo2.textContent = (v / 210).toFixed(1);
}
bill.addEventListener('input', updateCalc);
updateCalc();

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Metric & step in-view (shimmer + line)
const ioView = new IntersectionObserver((entries) => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add('in-view'));
}, { threshold: 0.4 });
document.querySelectorAll('.metric, .step, .footer-mega').forEach(el => ioView.observe(el));

// Count up metric numbers
function countUp(el, target, duration = 1600) {
  const isFloat = String(target).includes('.');
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const v = target * eased;
    el.textContent = isFloat ? v.toFixed(1) : Math.floor(v).toLocaleString('pt-BR');
    if (t < 1) requestAnimationFrame(step);
    else el.textContent = isFloat ? target.toFixed(1) : target.toLocaleString('pt-BR');
  }
  requestAnimationFrame(step);
}
const countIo = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.counted) {
      e.target.dataset.counted = '1';
      countUp(e.target, parseFloat(e.target.dataset.target), 1800);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(el => countIo.observe(el));

// Magnetic glow on service cards (cursor tracking)
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (ev) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((ev.clientX - r.left) / r.width * 100) + '%');
    card.style.setProperty('--my', ((ev.clientY - r.top) / r.height * 100) + '%');
  });
});

// Hero badge parallax
const badge = document.querySelector('.hero-badge');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (badge && y < 800) badge.style.transform = `translateY(${y * 0.18}px)`;
}, { passive: true });

// Nav background on scroll
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(14,15,12,0.92)'
    : 'rgba(14,15,12,0.65)';
}, { passive: true });
