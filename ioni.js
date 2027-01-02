// Игра „Фати ги јоните“
(function () {
  const root = document.getElementById("ioni-root");
  if (!root) return;
  // [формула, полнеж (апсолутен), име, сложен јон]
  const CAT = [["Na",1,"натриум"],["K",1,"калиум"],["Ag",1,"сребро"],["Ca",2,"калциум"],["Mg",2,"магнезиум"],["Cu",2,"бакар(II)"],["Al",3,"алуминиум"],["Fe",3,"железо(III)"],["NH₄",1,"амониум",1]];
  const AN = [["Cl",1,"хлорид"],["Br",1,"бромид"],["O",2,"оксид"],["S",2,"сулфид"],["OH",1,"хидроксид",1],["NO₃",1,"нитрат",1],["SO₄",2,"сулфат",1],["PO₄",3,"фосфат",1]];
  // парови што не даваат стабилно соединение
  const BAD = ["NH₄ O","NH₄ OH","Ag OH","Al S","Fe S"];
  const SUP = ["","","²","³"], SUB = ["","","₂","₃"];
  const label = (i, plus) => i[0] + SUP[i[1]] + (plus ? "⁺" : "⁻");
  const part = (i, n) => (n > 1 && i[3] ? `(${i[0]})` : i[0]) + SUB[n];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const pick = a => a[Math.floor(Math.random() * a.length)];

  root.innerHTML = `<div class="quiz-meta"><span id="io-score"></span><span id="io-lives"></span></div>
    <p id="io-msg" aria-live="polite" style="min-height:3.2em;margin:8px 0;text-align:center"></p>
    <canvas width="360" height="440" tabindex="0" aria-label="Поле за игра: движи ја чашата со стрелките или со прст" style="display:block;width:100%;max-width:420px;margin:0 auto;background:var(--accent);border-radius:var(--radius);touch-action:none"></canvas>
    <p style="text-align:center"><button type="button" class="btn" id="io-start">▶ Почни</button></p>`;
  const cv = root.querySelector("canvas"), g = cv.getContext("2d");
  const $ = id => root.querySelector("#io-" + id);
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  let x = 180, drops, score = 0, lives = 3, done, cat, an, nc, running = false, last = 0, wait = 0, keys = {};
  let best = 0;
  try { best = +localStorage.getItem("ioni-best") || 0; } catch (e) {}
  let na = 0;

  const need = a => { const l = cat[1] * a[1] / gcd(cat[1], a[1]); return [l / cat[1], l / a[1]]; };
  const fits = a => !BAD.includes(cat[0] + " " + a[0]);
  function newCation() { cat = pick(CAT); an = null; nc = 1; na = 0; drops = []; }
  function hud() {
    $("score").textContent = `Поени: ${score} · Рекорд: ${best} · Ниво ${1 + Math.floor(done / 3)}`;
    $("lives").textContent = "❤️".repeat(lives);
  }
  function cup() { return part(cat, nc) + (an ? part(an, na) : ""); }
  function say(t) { $("msg").innerHTML = t + `<br>Во чашата: <b>${cup()}</b> (${label(cat, true)}${an ? " и " + label(an) : ""})`; }
  function lose(why) {
    lives--; hud();
    if (lives > 0) return say("❌ " + why);
    running = false;
    $("msg").innerHTML = `Крај на играта. ${why}<br>Освои <b>${score}</b> поени.`;
    $("start").textContent = "🔄 Играј пак"; $("start").hidden = false;
  }
  function caught(d) {
    if (d.plus) {
      if (d.ion !== cat) return lose("Два различни катјона не одат во ова соединение.");
      if (nc >= (an ? need(an)[0] : 3)) return lose("Премногу позитивен полнеж.");
      nc++;
    } else {
      if (an && d.ion !== an) return lose("Веќе собираш друг анјон.");
      if (!fits(d.ion)) return lose("Овие јони не даваат стабилно соединение.");
      const [c, a] = need(d.ion);
      if (nc > c) { nc = 1; return lose(`За ${label(d.ion)} имаше премногу катјони.`); }
      if (na >= a) return lose("Премногу негативен полнеж.");
      an = d.ion; na++;
    }
    if (an && nc === need(an)[0] && na === need(an)[1]) {
      const msg = `✅ <b>${cup()}</b>, ${cat[2]} ${an[2]}!`;
      score += 10 * (nc + na); done++;
      if (score > best) { best = score; try { localStorage.setItem("ioni-best", best); } catch (e) {} }
      newCation(); hud(); say(msg);
    } else say("Продолжи, соединението уште не е неутрално.");
  }
  function spawn() {
    let plus = false, ion;
    const r = Math.random();
    if (an) {
      const [c, a] = need(an);
      if (r < .65) { plus = nc < c && (na >= a || Math.random() < .5); ion = plus ? cat : an; }
    } else if (r < .15) { plus = true; ion = cat; }
    else if (r < .65) ion = pick(AN.filter(fits));
    if (!ion) { plus = Math.random() < .3; ion = pick(plus ? CAT : AN); }
    drops.push({ x: 35 + Math.random() * 290, y: -24, ion, plus });
  }
  function draw() {
    g.clearRect(0, 0, 360, 440);
    g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold 17px system-ui";
    (drops || []).forEach(d => {
      g.fillStyle = d.plus ? css("--primary") : "#2d1b4e";
      g.beginPath(); g.arc(d.x, d.y, 26, 0, 7); g.fill();
      g.fillStyle = "#fff"; g.fillText(label(d.ion, d.plus), d.x, d.y);
    });
    g.strokeStyle = "#2d1b4e"; g.lineWidth = 4; g.fillStyle = "#fff";
    g.beginPath(); g.moveTo(x - 46, 378); g.lineTo(x - 40, 432); g.lineTo(x + 40, 432); g.lineTo(x + 46, 378);
    g.fill(); g.stroke();
    if (cat) { g.fillStyle = "#2d1b4e"; g.fillText(cup(), x, 408); }
  }
  function loop(t) {
    if (!running) return draw();
    const dt = Math.min((t - last) / 1000, .05); last = t;
    if (cv.offsetParent) {
      x = Math.max(46, Math.min(314, x + ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0)) * 300 * dt));
      const speed = 85 + 15 * Math.floor(done / 3);
      if ((wait -= dt) <= 0) { spawn(); wait = 95 / speed; }
      for (const d of [...drops]) {
        if (!running || !drops.includes(d)) continue;
        const before = d.y; d.y += speed * dt;
        const hit = before < 372 && d.y >= 372 && Math.abs(d.x - x) < 55;
        if (hit || d.y > 470) { drops.splice(drops.indexOf(d), 1); if (hit) caught(d); }
      }
    }
    draw(); requestAnimationFrame(loop);
  }
  $("start").addEventListener("click", () => {
    score = 0; lives = 3; done = 0; x = 180; wait = 0; newCation(); hud();
    say("Фаќај јони додека соединението не стане неутрално.");
    $("start").hidden = true; running = true; cv.focus({ preventScroll: true });
    last = performance.now(); requestAnimationFrame(loop);
  });
  const move = e => { const r = cv.getBoundingClientRect(); x = Math.max(46, Math.min(314, (e.clientX - r.left) * 360 / r.width)); };
  cv.addEventListener("pointermove", move); cv.addEventListener("pointerdown", move);
  cv.addEventListener("keydown", e => { if (e.key.startsWith("Arrow")) { keys[e.key] = true; e.preventDefault(); } });
  cv.addEventListener("keyup", e => keys[e.key] = false);
  cv.addEventListener("blur", () => keys = {});
  done = 0; hud(); $("msg").textContent = "Состави неутрално соединение од јоните што паѓаат. Имаш три животи."; draw();
})();
