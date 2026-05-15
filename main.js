/* ══ NEXLI — Shared JavaScript ══ */

// ── Navbar scroll ──
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => nav.classList.toggle('bg', scrollY > 50));

// ── Mobile menu ──
const ham = document.getElementById('ham');
const mob = document.getElementById('mob');
if (ham) ham.onclick = () => mob.classList.toggle('open');
document.querySelectorAll('.mob a').forEach(a => a.addEventListener('click', () => mob.classList.remove('open')));

// ── Scroll fade animations ──
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('v'); });
}, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
document.querySelectorAll('.fi,.fl,.fr').forEach(el => io.observe(el));

// ── Image fade-in ──
document.querySelectorAll('img.pi').forEach(img => {
  if (img.complete) img.classList.replace('lo','ld');
  else img.onload = () => img.classList.replace('lo','ld');
});

// ── Stats counters ──
let statsDone = false;
const statsSec = document.getElementById('stats');
if (statsSec) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !statsDone) { statsDone = true; runCounters(); }
  }, { threshold: 0.3 }).observe(statsSec);
}
function runCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec) || 0;
    const pre = el.dataset.pre || '';
    const suf = el.dataset.suf || '';
    let cur = 0; const step = target / 110;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = pre + cur.toFixed(dec) + suf;
      if (cur >= target) clearInterval(t);
    }, 16);
  });
}

// ── FAQ accordion ──
document.querySelectorAll('.fai').forEach(item => {
  item.querySelector('.faq')?.addEventListener('click', () => {
    const open = item.classList.contains('open');
    document.querySelectorAll('.fai').forEach(i => i.classList.remove('open'));
    if (!open) item.classList.add('open');
  });
});

// ── Modal ──
function openModal(title, sub, plan) {
  const ov = document.getElementById('ov');
  const mf = document.getElementById('mf');
  const ok = document.getElementById('md-ok');
  if (title) document.getElementById('md-title').textContent = title;
  if (sub) document.getElementById('md-sub').textContent = sub;
  const pw = document.getElementById('plan-wrap');
  const cw = document.getElementById('comp-wrap');
  if (plan) {
    if (pw) { pw.style.display = 'block'; document.getElementById('md-plan').value = plan; }
    if (cw) cw.style.display = 'none';
  } else {
    if (pw) pw.style.display = 'none';
    if (cw) cw.style.display = 'block';
    document.getElementById('md-title').textContent = 'Start Your Free Trial';
    document.getElementById('md-sub').textContent = 'Create your account and start making calls in under 5 minutes.';
  }
  if (mf) mf.style.display = 'block';
  if (ok) ok.classList.remove('on');
  ov.classList.add('on');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('md-name')?.focus(), 120);
}
function closeModal() {
  document.getElementById('ov')?.classList.remove('on');
  document.body.style.overflow = '';
}
function submitModal(e) {
  e.preventDefault();
  document.getElementById('mf').style.display = 'none';
  document.getElementById('md-ok').classList.add('on');
}
window.addEventListener('click', e => { if (e.target.id === 'ov') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Footer form ──
function submitFooter(e) {
  e.preventDefault();
  const suc = document.getElementById('f-suc');
  e.target.querySelectorAll('input,textarea').forEach(f => f.value = '');
  if (suc) { suc.style.display = 'block'; setTimeout(() => suc.style.display = 'none', 5000); }
}

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const h = a.getAttribute('href');
    if (h === '#') return;
    const t = document.querySelector(h);
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── Newsletter ──
document.querySelectorAll('.nl-f').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    f.innerHTML = '<p style="color:#fff;font-weight:600;padding:14px 0">✓ Thanks! You\'re subscribed.</p>';
  });
});
