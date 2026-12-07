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
