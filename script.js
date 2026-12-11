/* ── THEME (dark mode) ── */
const root = document.documentElement;
function applyTheme(t) {
  root.setAttribute('data-theme', t);
  document.querySelectorAll('.theme-toggle').forEach(b => {
    b.setAttribute('aria-pressed', String(t === 'dark'));
    b.setAttribute('aria-label', t === 'dark' ? 'switch to light mode' : 'switch to dark mode');
  });
}
applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
document.querySelectorAll('.theme-toggle').forEach(b => b.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
}));

/* ── CUSTOM CURSOR ── */
const dot  = document.getElementById('dot');
const ring = document.getElementById('ring');

if (dot && ring) {
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '50px';
      ring.style.height = '50px';
      ring.style.borderColor = 'rgba(201,115,106,0.7)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '32px';
      ring.style.height = '32px';
      ring.style.borderColor = 'rgba(201,115,106,0.45)';
    });
  });
}

/* ── SPARKLE TRAIL (mouse only, skipped for reduced motion) ── 
if (window.matchMedia('(hover: hover)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let lx = -100, ly = -100, live = 0;
  document.addEventListener('mousemove', e => {
    if (document.body.classList.contains('recruiter-mode') || live > 24 || Math.hypot(e.clientX - lx, e.clientY - ly) < 26) return;
    lx = e.clientX; ly = e.clientY; live++;
    const s = document.createElement('span');
    s.className = 'spark' + (Math.random() < 0.4 ? ' alt' : '');
    s.style.left = lx + 'px';
    s.style.top = ly + 'px';
    s.style.fontSize = (10 + Math.random() * 12) + 'px';
    s.style.setProperty('--dx', ((Math.random() - 0.5) * 30) + 'px');
    s.style.setProperty('--dy', (10 + Math.random() * 24) + 'px');
    s.style.setProperty('--rot', ((Math.random() - 0.5) * 120) + 'deg');
    document.body.appendChild(s);
    s.addEventListener('animationend', () => { s.remove(); live--; });
  });
}*/

/* ── SCROLL REVEAL ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── RECRUITER VIEW (home page only) ── */
const viewBtn = document.getElementById('view-toggle');
if (viewBtn) {
  function setView(mode, scroll) {
    const on = mode === 'recruiter';
    document.body.classList.toggle('recruiter-mode', on);
    viewBtn.setAttribute('aria-pressed', String(on));
    viewBtn.textContent = on ? 'back to casual' : 'recruiter view';
    if (scroll) window.scrollTo({ top: 0 });
  }
  viewBtn.addEventListener('click', () => setView(document.body.classList.contains('recruiter-mode') ? 'casual' : 'recruiter', true));
  if (new URLSearchParams(location.search).get('view') === 'recruiter') setView('recruiter', false);
}

/* ── FAIR CREDIT LENS DEMO ── */
const lens = document.getElementById('lens');
if (lens) {
  const modes = {
    traditional: {
      facts: [['credit history', '11 months'], ['past loans', 'none'], ['card limit', '$500']],
      verdict: 'thin file, looks risky',
      meter: 28, auc: 0.58, label: 'traditional credit features'
    },
    cashflow: {
      facts: [['bookings this month', '38'], ['repeat clients', '71%'], ['income swings', 'small']],
      verdict: 'busy and steady, looks creditworthy!',
      meter: 84, auc: 0.77, label: 'cash-flow features'
    }
  };
  const factsEl = document.getElementById('lens-facts');
  const verdictEl = document.getElementById('lens-verdict');
  const meterEl = document.getElementById('lens-meter-fill');
  const aucFill = document.getElementById('lens-auc-fill');
  const aucNum = document.getElementById('lens-auc-num');
  const aucLabel = document.getElementById('lens-auc-label');
  let shown = 0.58;

  function countTo(target) {
    const from = shown, start = performance.now();
    (function step(now) {
      const t = Math.min((now - start) / 900, 1);
      shown = from + (target - from) * (1 - Math.pow(1 - t, 3));
      aucNum.textContent = shown.toFixed(2);
      if (t < 1) requestAnimationFrame(step);
    })(start);
  }

  function setMode(mode) {
    const m = modes[mode];
    lens.dataset.mode = mode;
    lens.querySelectorAll('.lens-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    factsEl.innerHTML = m.facts.map(f => '<li><span>' + f[0] + '</span><span>' + f[1] + '</span></li>').join('');
    verdictEl.textContent = m.verdict;
    meterEl.style.width = m.meter + '%';
    aucFill.style.width = (m.auc * 100) + '%';
    aucLabel.textContent = 'model accuracy (AUC), ' + m.label;
    countTo(m.auc);
  }

  lens.querySelectorAll('.lens-btn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
}

/* ── SKINCARE LINEUP HOTSPOTS ── */
const lineupNote = document.getElementById('lineup-note');
if (lineupNote) {
  const card = document.getElementById('lineup');
  document.querySelectorAll('.hot').forEach(h => {
    const show = () => {
      document.querySelectorAll('.hot.active').forEach(x => x.classList.remove('active'));
      h.classList.add('active');
      lineupNote.textContent = h.dataset.note;
      card.classList.add('lineup-seen');
    };
    h.addEventListener('click', show);
    h.addEventListener('mouseenter', show);
    h.addEventListener('focus', show);
  });
}

/* ── CLICK THE BAKLAVA DEMO (play page) ── */
const phone = document.getElementById('phone');
if (phone) {
  const btn = document.getElementById('clicker-btn');
  const countEl = document.getElementById('clicker-count');
  const picks = document.querySelectorAll('.secret-pick button');
  const reset = document.getElementById('clicker-reset');
  let secret = 3, total = 0, burst = 0, timer = null;

  btn.addEventListener('click', () => {
    total++;
    countEl.textContent = total;
    burst++;
    clearTimeout(timer);
    timer = setTimeout(() => { burst = 0; }, 600);
    if (burst === secret && !phone.classList.contains('alerted')) {
      phone.classList.add('alerted');
      try { if (navigator.vibrate) navigator.vibrate(60); } catch (e) {}
    }
  });
  picks.forEach(p => p.addEventListener('click', () => {
    secret = Number(p.dataset.taps);
    picks.forEach(x => x.setAttribute('aria-pressed', String(x === p)));
    burst = 0;
  }));
  reset.addEventListener('click', () => {
    phone.classList.remove('alerted');
    total = 0; burst = 0;
    countEl.textContent = '0';
  });
}

/* ── GUESS THE BREED GAME (play page) ── */
const quizEl = document.getElementById('quiz');
if (quizEl && Array.isArray(window.BREED_QUIZ)) {
  const data = window.BREED_QUIZ;
  const roundEl = document.getElementById('quiz-round');
  const scoreEl = document.getElementById('quiz-score');
  const frame = document.getElementById('quiz-frame');
  const photo = document.getElementById('quiz-photo');
  const qEl = document.getElementById('quiz-q');
  const optsEl = document.getElementById('quiz-opts');
  const fbEl = document.getElementById('quiz-feedback');
  const nextBtn = document.getElementById('quiz-next');
  const resultEl = document.getElementById('quiz-result');
  const playEl = document.getElementById('quiz-play');
  let i = 0, score = 0;

  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

  photo.addEventListener('error', () => { photo.style.display = 'none'; });
  photo.addEventListener('load', () => { photo.style.display = 'block'; });

  function render() {
    const q = data[i];
    roundEl.textContent = 'round ' + (i + 1) + ' of ' + data.length;
    scoreEl.textContent = 'score ' + score;
    frame.setAttribute('data-ph', 'add a photo: ' + q.image);
    photo.style.display = 'block';
    photo.src = q.image;
    photo.alt = 'a pet to identify';
    fbEl.textContent = '';
    nextBtn.hidden = true;
    optsEl.innerHTML = '';
    shuffle(q.options).forEach(o => {
      const b = document.createElement('button');
      b.className = 'quiz-opt';
      b.textContent = o;
      b.addEventListener('click', () => answer(b, o, q));
      optsEl.appendChild(b);
    });
  }

  function answer(btn, choice, q) {
    const right = choice === q.answer;
    if (right) score++;
    optsEl.querySelectorAll('button').forEach(b => {
      b.disabled = true;
      if (b.textContent === q.answer) b.classList.add('right');
      else if (b === btn) b.classList.add('wrong');
    });
    scoreEl.textContent = 'score ' + score;
    fbEl.textContent = (right ? 'yes! ' : 'it was the ' + q.answer + '. ') + q.fact;
    nextBtn.textContent = i === data.length - 1 ? 'see my score' : 'next';
    nextBtn.hidden = false;
  }
  
  nextBtn.addEventListener('click', () => {
    if (i < data.length - 1) { i++; render(); return; }
    playEl.hidden = true;
    resultEl.hidden = false;
    document.getElementById('quiz-final').textContent = score + ' / ' + data.length;

    const finalMsg = document.getElementById('quiz-final-msg');

    if (score <= 3) {
      finalMsg.textContent = "Looks like you could use a little help! Maybe you should try my Breed Identifier (just saying).";
    } else {
      finalMsg.textContent = "I'll admit, you're pretty good! But my Breed Identifier could also give you some health info... wink wink";
    }
  });

  document.getElementById('quiz-again').addEventListener('click', () => {
    i = 0; score = 0;
    resultEl.hidden = true;
    playEl.hidden = false;
    render();
  });
  render();
}
