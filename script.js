/* ================= SNOW ================= */
(function () {
  const c = document.getElementById('snow'), x = c.getContext('2d');
  let flakes = [];
  function resize() { c.width = innerWidth; c.height = innerHeight; }
  addEventListener('resize', resize); resize();
  const N = Math.min(140, Math.floor(innerWidth / 9));
  for (let i = 0; i < N; i++) flakes.push({
    x: Math.random() * c.width, y: Math.random() * c.height,
    r: Math.random() * 2.6 + 1, s: Math.random() * 1 + 0.4, drift: Math.random() * 1.4 - 0.7, o: Math.random() * .6 + .3
  });
  function loop() {
    x.clearRect(0, 0, c.width, c.height);
    x.fillStyle = '#fff';
    for (const f of flakes) {
      f.y += f.s; f.x += f.drift + Math.sin(f.y * 0.01) * 0.3;
      if (f.y > c.height + 5) { f.y = -5; f.x = Math.random() * c.width; }
      if (f.x > c.width + 5) f.x = -5; if (f.x < -5) f.x = c.width + 5;
      x.globalAlpha = f.o;
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
    }
    x.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ================= FIREWORKS on click ================= */
(function () {
  const c = document.getElementById('fx'), x = c.getContext('2d');
  let parts = [];
  function resize() { c.width = innerWidth; c.height = innerHeight; }
  addEventListener('resize', resize); resize();
  const colors = ['#ffd86b', '#ff9d47', '#6db3f2', '#ff6b8a', '#9dff6b', '#c98bff'];
  addEventListener('click', e => {
    if (e.target.closest('button,a,.ornament,.crystal,.envelope')) return;
    const cx = e.clientX, cy = e.clientY;
    const col = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * Math.PI * 2, sp = Math.random() * 4.5 + 1.5;
      parts.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, col, r: Math.random() * 2.2 + 1 });
    }
  });
  function loop() {
    x.clearRect(0, 0, c.width, c.height);
    parts = parts.filter(p => p.life > 0);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.vx *= 0.985; p.vy *= 0.985; p.life -= 0.016;
      x.globalAlpha = Math.max(p.life, 0);
      x.fillStyle = p.col;
      x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill();
    }
    x.globalAlpha = 1;
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ================= TIMER ================= */
(function () {
  function tick() {
    const now = new Date();
    let target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    // если сейчас уже после Нового года этого года и до следующего далеко — считаем до ближайшего НГ
    if (now.getMonth() === 0 && now.getDate() === 1) target = new Date(now.getFullYear(), 0, 2);
    const diff = target - now;
    if (diff <= 0) {
      document.getElementById('afterNY').style.display = 'block';
      document.querySelector('.digits').style.display = 'none';
      return;
    }
    const d = Math.floor(diff / 86400000),
      h = Math.floor(diff / 3600000) % 24,
      m = Math.floor(diff / 60000) % 60,
      s = Math.floor(diff / 1000) % 60;
    document.getElementById('d').textContent = d;
    document.getElementById('h').textContent = String(h).padStart(2, '0');
    document.getElementById('m').textContent = String(m).padStart(2, '0');
    document.getElementById('s').textContent = String(s).padStart(2, '0');
  }
  tick(); setInterval(tick, 1000);
})();

/* ================= TOAST ================= */
const toast = document.createElement('div');
toast.className = 'toast';
document.body.appendChild(toast);
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3800);
}

/* ================= TREE ORNAMENTS ================= */
(function () {
  const tree = document.querySelector('.tree');
  const wishes = [
    'Пусть этот год будет добрым к тебе 💛',
    'Здоровья тебе и всем, кого любишь!',
    'Пусть сбывается то, о чём мечтаешь 🌟',
    'Больше поводов улыбаться без причины!',
    'Пусть рядом всегда будут тёплые люди ☕',
    'Удачи во всех начинаниях — ты справишься!',
    'Пусть этот год принесёт путешествия и открытия ✈️',
    'Много смеха, много музыки, много любви 🎶',
    'Пусть удача ходит за тобой по пятам 🍀',
    'Спокойствия, сил и вдохновения!',
    'Пусть каждый день радует чем-то маленьким и хорошим',
    'Ты замечательный — не забывай об этом!'
  ];
  // позиции шариков внутри ёлки (проценты от области дерева)
  const spots = [
    [46, 28], [58, 36], [38, 38], [30, 52], [52, 50], [68, 52], [24, 68], [42, 66], [62, 68], [78, 68], [34, 82], [58, 84]
  ];
  const colors = ['#e74c3c', '#f1c40f', '#3498db', '#9b59b6', '#e67e22', '#1abc9c', '#ff6b8a'];
  wishes.forEach((w, i) => {
    const [xp, yp] = spots[i];
    const o = document.createElement('div');
    o.className = 'ornament';
    o.style.left = 'calc(' + xp + '% - 17px)';
    o.style.top = 'calc(' + yp + '% - 17px)';
    o.style.background = 'radial-gradient(circle at 35% 30%, #fff3, transparent 60%), ' + colors[i % colors.length];
    o.textContent = ['🎁', '❄️', '⭐', '🔔', '🎀', '✨', '🎊', '🕯️', '🧸', '🍭', '❤️', '🌟'][i];
    o.addEventListener('click', e => {
      e.stopPropagation();
      showToast(wishes[i]);
      launchBurst(o);
    });
    tree.appendChild(o);
  });
  const star = document.getElementById('starTop');
  star.addEventListener('click', e => {
    e.stopPropagation();
    showToast('⭐ Ты — звезда этого года. Пусть он светит тебе в ответ!');
    // большой фейерверк
    const r = star.getBoundingClientRect();
    bigBurst(r.left + r.width / 2, r.top + 20);
    setTimeout(() => bigBurst(innerWidth / 2, innerHeight / 3), 300);
    setTimeout(() => bigBurst(innerWidth * 0.3, innerHeight / 2.5), 600);
    setTimeout(() => bigBurst(innerWidth * 0.7, innerHeight / 2.5), 900);
  });

  function launchBurst(el) {
    const r = el.getBoundingClientRect();
    const fx = document.getElementById('fx'), x = fx.getContext('2d');
    const col = ['#ffd86b', '#ff9d47', '#6db3f2', '#ff6b8a', '#9dff6b'][Math.floor(Math.random() * 5)];
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2, sp = Math.random() * 3 + 1;
      window.__fxParts = window.__fxParts || [];
    }
    // триггерим через глобальные fireworks — проще всего dispatchEvent
  }
  function bigBurst(cx, cy) {
    const ev = new MouseEvent('click', { clientX: cx, clientY: cy, bubbles: true });
    document.body.dispatchEvent(ev);
  }
  // хак: фейерверк слушает клики на window — dispatch подходит
})();

/* глобальный доступ к частям фейерверка для burst из игры */
window.__burstAt = function (cx, cy) {
  const ev = new MouseEvent('click', { clientX: cx, clientY: cy, bubbles: true });
  document.body.dispatchEvent(ev);
};

/* ================= GAME ================= */
(function () {
  const cv = document.getElementById('gameCanvas'), g = cv.getContext('2d');
  const hud = document.getElementById('score');
  const startMsg = document.getElementById('gameStart');
  let running = false, score = 0, gifts = [], basketX = 0.5, particles = [];
  const W = () => cv.clientWidth, H = () => cv.clientHeight;
  function sizeCanvas() { cv.width = cv.clientWidth * devicePixelRatio; cv.height = cv.clientHeight * devicePixelRatio; g.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
  sizeCanvas(); addEventListener('resize', sizeCanvas);

  const giftColors = ['#e74c3c', '#f1c40f', '#3498db', '#9b59b6', '#1abc9c', '#e67e22'];
  const caught = [];

  function spawn() {
    gifts.push({
      x: Math.random() * (W() - 40) + 20, y: -30,
      vy: 1.4 + Math.random() * 1.4 + Math.min(score * 0.05, 2),
      c: giftColors[Math.floor(Math.random() * giftColors.length)],
      s: 16 + Math.random() * 6, spin: Math.random() * 0.1 - 0.05, rot: 0
    });
  }

  function drawGift(x, y, s, rot, c) {
    g.save(); g.translate(x, y); g.rotate(rot);
    g.fillStyle = c; g.fillRect(-s / 2, -s / 2, s, s);
    g.fillStyle = '#ffd86b'; g.fillRect(-s * 0.12, -s / 2, s * 0.24, s);
    g.fillRect(-s / 2, -s * 0.12, s, s * 0.24);
    g.restore();
  }

  function drawBasket(cx) {
    const bw = 90, bh = 44, by = H() - 56;
    g.fillStyle = '#8e5a2b';
    g.beginPath();
    g.moveTo(cx - bw / 2, by); g.lineTo(cx + bw / 2, by);
    g.lineTo(cx + bw / 2 - 12, by + bh); g.lineTo(cx - bw / 2 + 12, by + bh);
    g.closePath(); g.fill();
    g.fillStyle = '#a9713a'; g.fillRect(cx - bw / 2, by, bw, 8);
  }

  function loop() {
    if (!running) { requestAnimationFrame(loop); return; }
    g.clearRect(0, 0, W(), H());
    // фон
    const grad = g.createLinearGradient(0, 0, 0, H());
    grad.addColorStop(0, '#16233d'); grad.addColorStop(1, '#0c1120');
    g.fillStyle = grad; g.fillRect(0, 0, W(), H());

    if (Math.random() < 0.022 + Math.min(score * 0.0012, 0.02)) spawn();

    const bx = basketX * W(), by = H() - 56, bw = 90;
    for (let i = gifts.length - 1; i >= 0; i--) {
      const f = gifts[i];
      f.y += f.vy; f.rot += f.spin;
      drawGift(f.x, f.y, f.s, f.rot, f.c);
      if (f.y > by - 14 && f.y < by + 26 && Math.abs(f.x - bx) < bw / 2) {
        gifts.splice(i, 1);
        score++; hud.textContent = score;
        caught.push(Math.floor(Math.random() * 1000));
        for (let k = 0; k < 10; k++) particles.push({ x: f.x, y: f.y, vx: Math.random() * 3 - 1.5, vy: Math.random() * -3, life: 1, c: f.c });
        if (score % 5 === 0) {
          const w = document.querySelectorAll('main')[0];
          showToast(WISHES_GAME[Math.floor(Math.random() * WISHES_GAME.length)]);
          window.__burstAt(Math.random() * W(), H() * 0.4);
        }
      } else if (f.y > H() + 40) {
        gifts.splice(i, 1);
      }
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.life -= 0.03;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      g.globalAlpha = p.life; g.fillStyle = p.c;
      g.fillRect(p.x, p.y, 4, 4); g.globalAlpha = 1;
    }
    drawBasket(bx);
    requestAnimationFrame(loop);
  }
  loop();

  function move(clientX) {
    const r = cv.getBoundingClientRect();
    basketX = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  }
  cv.addEventListener('mousemove', e => move(e.clientX));
  cv.addEventListener('touchmove', e => { move(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
  cv.addEventListener('touchstart', e => move(e.touches[0].clientX));

  const stopBtn = document.getElementById('stopBtn');
  document.getElementById('startBtn').addEventListener('click', () => {
    startMsg.style.display = 'none';
    running = true; score = 0; hud.textContent = 0;
    gifts = [];
    stopBtn.style.display = 'inline-block';
  });
  stopBtn.addEventListener('click', () => {
    running = false;
    stopBtn.style.display = 'none';
    startMsg.style.display = 'flex';
  });

  const WISHES_GAME = [
    'Поймал! Значит, год будет щедрым 🎁',
    'Отличный рефлекс — и отличное настроение тебе в новый год!',
    'Ещё одно пожелание: пусть всё получится!',
    'Ты просто молодец. Запомни это в трудные дни 💛',
    'Удача уже идёт к тебе — встречай!',
    'Пусть в новом году у тебя будет время на то, что любишь!',
    'Маленькая победа сегодня — большие победы в новом году!',
    'С Новым годом! Пусть он будет твоим 🎄'
  ];
})();

/* ================= LETTER ================= */
document.getElementById('envelope').addEventListener('click', function () {
  this.classList.toggle('open');
});

/* ================= ORACLE ================= */
(function () {
  const crystal = document.getElementById('crystal');
  const answer = document.getElementById('oracleAnswer');
  const preds = [
    'Этот год готовит тебе приятный сюрприз — просто не пропусти его.',
    'Смело начинай то, что давно откладывал(а). Звёзды на твоей стороне.',
    'Впереди год новых знакомств и очень тёплых встреч.',
    'Твоё упорство наконец-то заметят. И вознаградят.',
    'Жди перемен — но таких, о которых ты сам(а) мечтал(а).',
    'В этом году тебе повезёт с маленькими радостями. Их будет очень много.',
    'Одно из твоих желаний исполнится раньше, чем ты ожидаешь.',
    'Год будет богат на поводы для гордости — твои собственные.',
    'Путешествие, о котором ты думал(а), обязательно состоится.',
    'Всё, что кажется сложным сейчас, к концу года станет твоей силой.'
  ];
  let last = -1;
  crystal.addEventListener('click', () => {
    crystal.classList.remove('shake');
    void crystal.offsetWidth;
    crystal.classList.add('shake');
    answer.classList.remove('show');
    let i; do { i = Math.floor(Math.random() * preds.length); } while (i === last && preds.length > 1);
    last = i;
    setTimeout(() => { answer.textContent = preds[i]; answer.classList.add('show'); }, 550);
    window.__burstAt(
      crystal.getBoundingClientRect().left + 85,
      crystal.getBoundingClientRect().top + 40
    );
  });
})();

/* ===== Personal word, secret finale and cursor sparkles ===== */
(function () {
  const messages = {
    'Надежда': 'Даже если сейчас не всё ясно, впереди есть место для хороших перемен. Не переставай верить в себя — твоя история ещё удивит тебя.',
    'Любовь': 'Пусть в твоей жизни будет любовь, рядом с которой спокойно, тепло и можно быть настоящим(ей). И не забывай дарить такую любовь себе.',
    'Счастье': 'Желаю тебе счастья не только в больших событиях, но и в простых мгновениях: любимой музыке, уютном вечере, искреннем смехе и тихом чувстве «мне хорошо».'
  };
  document.querySelectorAll('.magic-word').forEach(btn => btn.addEventListener('click', () => {
    const out = document.getElementById('wordAnswer'); out.textContent = messages[btn.dataset.word]; out.classList.add('show');
    window.__burstAt(innerWidth / 2, innerHeight / 2);
  }));
  const finalBtn = document.getElementById('finaleBtn'), final = document.getElementById('finalAnswer');
  finalBtn.addEventListener('click', () => {
    final.innerHTML = 'Если ты дошёл(дошла) до этого момента, значит, подарил(а) этому маленькому уголку немного своего времени. Пусть в новом году у тебя будет человек, которому можно написать в любое время суток; место, куда хочется возвращаться; моменты, которые хочется запомнить; и счастье, которое не нужно никому объяснять.<br><br>А если вдруг ты забудешь, насколько прекрасна жизнь, пусть она сама напомнит тебе об этом.<br><br><strong>С Новым годом! ❤️</strong><br>Это поздравление создано с теплом. И если ты его читаешь, значит, частичка этого тепла уже у тебя.';
    final.classList.add('show'); finalBtn.textContent = '✨ Последнее чудо открыто'; finalBtn.disabled = true;
    for (let i = 0; i < 5; i++) setTimeout(() => window.__burstAt(Math.random() * innerWidth, Math.random() * innerHeight * .6), i * 220);
  });
  let last = 0;
  addEventListener('mousemove', e => {
    const now = Date.now(); if (now - last < 90) return; last = now;
    const spark = document.createElement('span'); spark.textContent = Math.random() > .5 ? '✦' : '·';
    spark.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;pointer-events:none;z-index:60;color:${['#ffd86b', '#c98bff', '#cfe8ff'][Math.floor(Math.random() * 3)]};font-size:${10 + Math.random() * 12}px;opacity:.85;transition:all .7s ease;`;
    document.body.appendChild(spark); requestAnimationFrame(() => { spark.style.transform = 'translateY(-18px) scale(.3)'; spark.style.opacity = '0'; }); setTimeout(() => spark.remove(), 750);
  });
})();
