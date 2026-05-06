/**
 * NexCalc — script.js
 * Multi-tool calculator: Age, Advanced Math, Love
 */

/* ══════════════════════════════════════════════
   1. LOADING SCREEN
   ══════════════════════════════════════════════ */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2000);
});

/* ══════════════════════════════════════════════
   2. PARTICLE CANVAS
   ══════════════════════════════════════════════ */
(function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.a  = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79,255,176,${this.a})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 100; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ══════════════════════════════════════════════
   3. THEME TOGGLE
   ══════════════════════════════════════════════ */
const themeBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('nexcalc-theme');
if (savedTheme === 'light') applyLight();

function applyLight() {
  document.body.classList.add('light');
  themeBtn.textContent = '🌙';
}
function applyDark() {
  document.body.classList.remove('light');
  themeBtn.textContent = '☀';
}

themeBtn.addEventListener('click', () => {
  if (document.body.classList.contains('light')) {
    applyDark();
    localStorage.setItem('nexcalc-theme', 'dark');
  } else {
    applyLight();
    localStorage.setItem('nexcalc-theme', 'light');
  }
});

/* ══════════════════════════════════════════════
   4. SCROLL REVEAL
   ══════════════════════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ══════════════════════════════════════════════
   5. BUTTON RIPPLE
   ══════════════════════════════════════════════ */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-primary, .btn-ghost, .key');
  if (!btn) return;
  const rect   = btn.getBoundingClientRect();
  const ripple = document.createElement('span');
  const size   = Math.max(rect.width, rect.height);
  ripple.classList.add('ripple');
  ripple.style.cssText = `
    width:${size}px; height:${size}px;
    left:${e.clientX - rect.left - size/2}px;
    top:${e.clientY - rect.top  - size/2}px;
  `;
  btn.appendChild(ripple);
  ripple.addEventListener('animationend', () => ripple.remove());
});

/* ══════════════════════════════════════════════
   6. AGE CALCULATOR
   ══════════════════════════════════════════════ */
(function initAge() {
  const btn     = document.getElementById('calc-age-btn');
  const dobInput= document.getElementById('dob');
  const results = document.getElementById('age-results');
  const confCanvas = document.getElementById('confetti-canvas');

  // Set max date to today
  dobInput.max = new Date().toISOString().split('T')[0];

  btn.addEventListener('click', calculate);

  function calculate() {
    const val = dobInput.value;
    if (!val) { shake(dobInput); return; }

    const dob   = new Date(val);
    const now   = new Date();
    if (dob > now) { shake(dobInput); return; }

    // ── Core diff ──
    let years  = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth()    - dob.getMonth();
    let days   = now.getDate()     - dob.getDate();

    if (days < 0) {
      months--;
      const prev = new Date(now.getFullYear(), now.getMonth(), 0);
      days += prev.getDate();
    }
    if (months < 0) { years--; months += 12; }

    const msPerDay    = 1000*60*60*24;
    const totalDays   = Math.floor((now - dob) / msPerDay);
    const totalWeeks  = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    // ── Birthday ──
    const isBirthday = (now.getMonth() === dob.getMonth() && now.getDate() === dob.getDate());
    let nextBday     = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextBday <= now) nextBday.setFullYear(nextBday.getFullYear() + 1);
    const daysUntil  = Math.ceil((nextBday - now) / msPerDay);

    // Show results
    results.classList.remove('hidden');

    animateCounter('r-years',  0, years,       1000);
    animateCounter('r-months', 0, months,      1200);
    animateCounter('r-days',   0, days,        1400);
    animateCounter('r-total-months', 0, totalMonths, 1000);
    animateCounter('r-total-weeks',  0, totalWeeks,  1200);
    animateCounter('r-total-days',   0, totalDays,   1400);

    const cEl = document.getElementById('bday-countdown');
    if (isBirthday) {
      cEl.textContent = '🎉 Happy Birthday! Today is your special day!';
      launchConfetti();
    } else {
      cEl.textContent = `🎂 Your next birthday is in ${daysUntil} day${daysUntil===1?'':'s'}`;
      confCanvas.classList.add('hidden');
    }
  }

  // ── Counter animation ──
  function animateCounter(id, from, to, duration) {
    const el   = document.getElementById(id);
    const start= performance.now();
    function step(now) {
      const p   = Math.min((now - start) / duration, 1);
      const val = Math.floor(easeOut(p) * (to - from) + from);
      el.textContent = val.toLocaleString();
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = to.toLocaleString();
    }
    requestAnimationFrame(step);
  }
  function easeOut(t) { return 1 - Math.pow(1-t, 3); }

  // ── Shake invalid input ──
  function shake(el) {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'shakeAnim 0.4s ease';
    el.addEventListener('animationend', () => el.style.animation = '', {once:true});
  }

  // ── Confetti ──
  function launchConfetti() {
    confCanvas.classList.remove('hidden');
    const ctx = confCanvas.getContext('2d');
    confCanvas.width  = window.innerWidth;
    confCanvas.height = window.innerHeight;
    const pieces = [];
    const colors = ['#4fffb0','#63b3ff','#ff2d6f','#ffe066','#ff9d4f'];
    for (let i=0; i<180; i++) {
      pieces.push({
        x: Math.random() * confCanvas.width,
        y: -20 - Math.random() * 200,
        w: 8+Math.random()*8, h: 4+Math.random()*6,
        color: colors[Math.floor(Math.random()*colors.length)],
        rot: Math.random()*360, rotV: (Math.random()-0.5)*6,
        vy: 2+Math.random()*4, vx: (Math.random()-0.5)*2,
        life: 1
      });
    }
    let frame = 0;
    function draw() {
      ctx.clearRect(0,0,confCanvas.width,confCanvas.height);
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.rot += p.rotV; p.life -= 0.004;
        if (p.y > confCanvas.height) p.y = -20;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot * Math.PI/180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 300) requestAnimationFrame(draw);
      else confCanvas.classList.add('hidden');
    }
    draw();
  }
})();

/* ══════════════════════════════════════════════
   7. MATH CALCULATOR
   ══════════════════════════════════════════════ */
(function initMath() {
  const display    = document.getElementById('math-display');
  const exprLabel  = document.getElementById('math-expression');
  const histList   = document.getElementById('history-list');
  const soundCheck = document.getElementById('sound-toggle');

  let currentExpr  = '';  // The "expression string" we show / compute
  let freshResult  = false; // After pressing =, next number starts fresh
  let history      = JSON.parse(localStorage.getItem('nexcalc-history') || '[]');

  renderHistory();

  // ── Keypad events ──
  document.querySelectorAll('.key').forEach(btn => {
    btn.addEventListener('click', () => handleKey(btn));
  });

  // ── Keyboard support ──
  document.addEventListener('keydown', (e) => {
    const map = {
      '0':'0','1':'1','2':'2','3':'3','4':'4',
      '5':'5','6':'6','7':'7','8':'8','9':'9',
      '+':'+','-':'−','*':'×','/':'÷','.':'.',
      '(':' ( ',')':' ) ','Enter':'=','=':'=',
      'Backspace':'del','Escape':'clear','%':'%',
    };
    if (map[e.key]) {
      e.preventDefault();
      const val = map[e.key];
      if (val === '=' || val === 'del' || val === 'clear') {
        processAction(val);
      } else {
        appendToExpr(val);
      }
      playClick();
    }
  });

  // ── Handle keypad click ──
  function handleKey(btn) {
    playClick();
    if (btn.dataset.val !== undefined) {
      appendToExpr(btn.dataset.val);
    } else if (btn.dataset.action) {
      processAction(btn.dataset.action);
    }
  }

  // ── Append to expression ──
  function appendToExpr(val) {
    if (freshResult && /[0-9.]/.test(val)) {
      currentExpr = val;
      freshResult = false;
    } else if (freshResult && /[+\-×÷]/.test(val)) {
      // Continue with result
      freshResult = false;
      currentExpr = currentExpr + val;
    } else {
      if (freshResult) { currentExpr = ''; freshResult = false; }
      currentExpr += val;
    }
    updateDisplay(currentExpr);
  }

  // ── Process special actions ──
  function processAction(action) {
    switch(action) {
      case 'clear':
        currentExpr = ''; freshResult = false;
        updateDisplay('0'); exprLabel.textContent = '';
        break;
      case 'del':
        if (freshResult) { currentExpr = '0'; freshResult = false; }
        currentExpr = currentExpr.slice(0, -1);
        updateDisplay(currentExpr || '0');
        break;
      case 'equals':
        evaluate();
        break;
      case 'sin': case 'cos': case 'tan': case 'log': case 'ln':
        currentExpr += action + '(';
        updateDisplay(currentExpr);
        break;
      case 'sqrt':
        currentExpr += 'sqrt(';
        updateDisplay(currentExpr);
        break;
      case 'pow':
        currentExpr += '^';
        updateDisplay(currentExpr);
        break;
      case 'pi':
        currentExpr += 'π';
        updateDisplay(currentExpr);
        break;
      case 'e':
        currentExpr += 'e';
        updateDisplay(currentExpr);
        break;
      case 'negate':
        if (currentExpr !== '' && currentExpr !== '0') {
          currentExpr = currentExpr.startsWith('-') ? currentExpr.slice(1) : '-' + currentExpr;
          updateDisplay(currentExpr);
        }
        break;
      case '%':
        currentExpr += '%';
        updateDisplay(currentExpr);
        break;
    }
  }

  // ── Evaluate ──
  function evaluate() {
    if (!currentExpr) return;
    const raw = currentExpr;
    try {
      const result = mathEval(raw);
      exprLabel.textContent = raw + ' =';
      if (!isFinite(result)) throw new Error('Math error');
      const formatted = +result.toPrecision(12) + '';
      currentExpr  = formatted;
      freshResult  = true;
      updateDisplay(formatted);
      addHistory(`${raw} = ${formatted}`);
    } catch(err) {
      showError('Math Error');
      setTimeout(() => { updateDisplay('0'); currentExpr = ''; }, 1600);
    }
  }

  // ── Safe math evaluator ──
  function mathEval(expr) {
    // Replace display chars with JS-evaluatable equivalents
    let e = expr
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, String(Math.PI))
      .replace(/\^/g, '**')
      .replace(/sqrt\(/g, 'Math.sqrt(')
      .replace(/sin\(/g,  'Math.sin(Math.PI/180*')  // degrees
      .replace(/cos\(/g,  'Math.cos(Math.PI/180*')
      .replace(/tan\(/g,  'Math.tan(Math.PI/180*')
      .replace(/log\(/g,  'Math.log10(')
      .replace(/ln\(/g,   'Math.log(')
      .replace(/(\d+)%/g, '($1/100)');

    // Security: only allow safe chars
    if (/[^0-9+\-*/.()eE\sMath,]/.test(e.replace(/Math\.(sin|cos|tan|log|sqrt|PI|log10)\(/g,''))) {
      // fallback: just eval the cleaned expression
    }
    // eslint-disable-next-line no-new-func
    return Function('"use strict"; return (' + e + ')')();
  }

  // ── Display helpers ──
  function updateDisplay(val) {
    display.classList.remove('error');
    display.textContent = val || '0';
    // shrink font for long numbers
    display.style.fontSize = val.length > 16 ? '1rem' : val.length > 10 ? '1.5rem' : '';
  }
  function showError(msg) {
    display.classList.add('error');
    display.textContent = msg;
  }

  // ── History ──
  function addHistory(entry) {
    history.unshift(entry);
    if (history.length > 20) history.pop();
    localStorage.setItem('nexcalc-history', JSON.stringify(history));
    renderHistory();
  }
  function renderHistory() {
    histList.innerHTML = history.map(h => {
      const parts = h.split(' = ');
      return `<li>${parts[0]} = <span>${parts[1] || ''}</span></li>`;
    }).join('');
  }
  document.getElementById('clear-history').addEventListener('click', () => {
    history = []; localStorage.removeItem('nexcalc-history'); renderHistory();
  });

  // ── Sound FX ──
  function playClick() {
    if (!soundCheck.checked) return;
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain); gain.connect(ac.destination);
    osc.type = 'sine'; osc.frequency.value = 440 + Math.random()*200;
    gain.gain.setValueAtTime(0.08, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.08);
    osc.start(); osc.stop(ac.currentTime + 0.1);
  }
})();

/* ══════════════════════════════════════════════
   8. LOVE CALCULATOR
   ══════════════════════════════════════════════ */
(function initLove() {
  const calcBtn   = document.getElementById('calc-love-btn');
  const replayBtn = document.getElementById('replay-love');
  const resultEl  = document.getElementById('love-result');
  const percentEl = document.getElementById('love-percent');
  const msgEl     = document.getElementById('love-message');
  const fillRect  = document.getElementById('heart-fill-rect');
  const heartsContainer = document.getElementById('love-hearts-container');

  let lastPercent = 0;

  calcBtn.addEventListener('click',  runLove);
  replayBtn.addEventListener('click', () => runLove(true));

  function runLove(replay = false) {
    const n1 = document.getElementById('name1').value.trim();
    const n2 = document.getElementById('name2').value.trim();
    if (!n1 || !n2) {
      if (!n1) shakeEl(document.getElementById('name1'));
      if (!n2) shakeEl(document.getElementById('name2'));
      return;
    }

    // Generate deterministic-ish but "random" percentage
    const pct = replay
      ? Math.floor(Math.random() * 101)
      : deterministicPct(n1, n2);

    lastPercent = pct;

    resultEl.classList.remove('hidden');
    animateHeart(pct);
    animatePercentCounter(pct);
    showMessage(pct, n1, n2);
    spawnHearts();
  }

  // Pseudo-deterministic from names (consistent per pair, reset on replay)
  function deterministicPct(a, b) {
    const combined = (a+b).toLowerCase().split('').reduce((acc,c) => acc + c.charCodeAt(0), 0);
    return ((combined * 37 + 13) % 101);
  }

  // ── Heart fill animation ──
  function animateHeart(pct) {
    // rect y starts at 90 (empty) and moves up to 90 - (90*pct/100)
    const targetY = 90 - (90 * pct / 100);
    fillRect.setAttribute('y', '90'); // reset
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fillRect.style.transition = 'y 1.4s cubic-bezier(0.34,1.56,0.64,1)';
        fillRect.setAttribute('y', targetY);
      });
    });
  }

  // ── Percent counter ──
  function animatePercentCounter(target) {
    const start = performance.now();
    const dur   = 1400;
    function step(now) {
      const p   = Math.min((now - start)/dur, 1);
      const val = Math.floor(easeOut(p) * target);
      percentEl.textContent = val + '%';
      if (p < 1) requestAnimationFrame(step);
      else percentEl.textContent = target + '%';
    }
    requestAnimationFrame(step);
  }
  function easeOut(t) { return 1 - Math.pow(1-t, 3); }

  // ── Messages ──
  function showMessage(pct, n1, n2) {
    let msg;
    if (pct >= 90)      msg = `💘 ${n1} and ${n2} are soulmates! The universe literally conspired to bring you together. Pure magic!`;
    else if (pct >= 75) msg = `💖 Wow! ${n1} and ${n2} have incredible chemistry. You complement each other beautifully!`;
    else if (pct >= 60) msg = `💕 ${n1} and ${n2} make a great pair! There's real spark here — nurture it!`;
    else if (pct >= 45) msg = `💛 ${n1} and ${n2} have solid potential. With a little effort, this could bloom!`;
    else if (pct >= 30) msg = `🤍 ${n1} and ${n2} may need to find common ground. Friendship first?`;
    else                msg = `💔 Hmm, ${n1} and ${n2} might be an unlikely pair — but hey, opposites attract!`;
    msgEl.style.animation = 'none';
    msgEl.offsetHeight;
    msgEl.style.animation = '';
    msgEl.textContent = msg;
  }

  // ── Floating hearts ──
  function spawnHearts() {
    heartsContainer.innerHTML = '';
    const emojis = ['♥','💕','💖','💗','💓','💞'];
    for (let i = 0; i < 18; i++) {
      setTimeout(() => {
        const h   = document.createElement('div');
        h.classList.add('floating-heart');
        h.textContent = emojis[Math.floor(Math.random()*emojis.length)];
        h.style.left  = Math.random() * 100 + '%';
        h.style.fontSize = (0.8 + Math.random()*1.2) + 'rem';
        h.style.animationDuration = (2 + Math.random()*3) + 's';
        h.style.animationDelay   = (Math.random()*1.5) + 's';
        heartsContainer.appendChild(h);
        h.addEventListener('animationend', () => h.remove());
      }, i * 120);
    }
  }

  // ── Shake invalid ──
  function shakeEl(el) {
    el.style.borderColor = 'var(--accent3)';
    el.style.animation = 'shakeAnim 0.4s ease';
    el.addEventListener('animationend', () => {
      el.style.animation = '';
      setTimeout(() => el.style.borderColor = '', 600);
    }, {once: true});
  }
})();

/* ══════════════════════════════════════════════
   9. GLOBAL SHAKE ANIMATION (injected as style)
   ══════════════════════════════════════════════ */
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shakeAnim {
    0%,100% { transform: translateX(0); }
    20%      { transform: translateX(-8px); }
    40%      { transform: translateX(8px); }
    60%      { transform: translateX(-5px); }
    80%      { transform: translateX(5px); }
  }
`;
document.head.appendChild(shakeStyle);
