// Игра „Фати ги јоните“
(function () {
  const root = document.getElementById("ioni-root");
  if (!root) return;
  // [формула, полнеж (апсолутен), име, сложен јон]
  const CAT = [["Li",1,"литиум"],["Na",1,"натриум"],["K",1,"калиум"],["Ag",1,"сребро"],["NH₄",1,"амониум",1],["Cu",1,"бакар(I)"],
    ["Mg",2,"магнезиум"],["Ca",2,"калциум"],["Sr",2,"стронциум"],["Ba",2,"бариум"],["Zn",2,"цинк"],["Mn",2,"манган(II)"],["Fe",2,"железо(II)"],["Cu",2,"бакар(II)"],["Pb",2,"олово(II)"],
    ["Al",3,"алуминиум"],["Cr",3,"хром(III)"],["Fe",3,"железо(III)"]];
  const AN = [["F",1,"флуорид"],["Cl",1,"хлорид"],["Br",1,"бромид"],["I",1,"јодид"],["OH",1,"хидроксид",1],["NO₃",1,"нитрат",1],["NO₂",1,"нитрит",1],["HCO₃",1,"хидрогенкарбонат",1],["CH₃COO",1,"ацетат",1],
    ["O",2,"оксид"],["S",2,"сулфид"],["SO₄",2,"сулфат",1],["SO₃",2,"сулфит",1],["CO₃",2,"карбонат",1],["CrO₄",2,"хромат",1],
    ["N",3,"нитрид"],["PO₄",3,"фосфат",1]];
  // катјони (симбол + полнеж) со кои анјонот не дава стабилно соединение
  const tri = "Al3 Cr3 Fe3";
  const NOT = {
    I: "Cu2 Fe3", OH: "NH₄1 Ag1 Cu1", O: "NH₄1", S: "Fe3", F: "Cu1", NO3: "Cu1",
    "NO₃": "Cu1", "SO₄": "Cu1", "PO₄": "Cu1", "CH₃COO": "Cu1",
    "NO₂": "Cu1 Cu2 NH₄1 Mn2 Fe2 Zn2 Pb2 " + tri, "CO₃": "Cu1 " + tri, "SO₃": "Cu1 " + tri, "CrO₄": "Cu1 Fe2 " + tri
  };
  // овие анјони одат само со наведените катјони
  const ONLY = { "HCO₃": "Na1 K1 NH₄1 Mg2 Ca2", N: "Li1 Mg2 Ca2 Sr2 Ba2 Zn2 Al3 Cr3" };
  const SUP = ["","","²","³"], SUB = ["","","₂","₃"];
  const label = (i, plus) => i[0] + SUP[i[1]] + (plus ? "⁺" : "⁻");
  const part = (i, n) => (n > 1 && i[3] ? `(${i[0]})` : i[0]) + SUB[n];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const pick = a => a[Math.floor(Math.random() * a.length)];

  root.innerHTML = `<div class="io-box"><button type="button" class="io-x" aria-label="Затвори" hidden>✕</button><div class="quiz-meta"><span id="io-score"></span><span id="io-lives"></span></div>
    <p id="io-msg" aria-live="polite" style="min-height:3.2em;margin:8px 0;text-align:center"></p>
    <canvas width="360" height="440" tabindex="0" aria-label="Поле за игра: движи ја чашата со стрелките или со прст" style="display:block;width:min(100%,560px,calc((100vh - 130px) * 0.818));aspect-ratio:360/440;margin:0 auto;border-radius:18px;box-shadow:0 12px 32px rgba(45,27,78,.28);touch-action:none"></canvas>
    <p style="text-align:center"><button type="button" class="btn" id="io-start">▶ Почни</button></p><div id="io-end" hidden></div></div><style>#ioni-root.io-full{position:fixed;inset:0;z-index:1000;overflow:auto;background:var(--bg);padding:8px;margin:0;width:100%;max-width:none;border:0;border-radius:0;box-shadow:none}.io-full .io-box{max-width:560px;margin:0 auto;text-align:center}.io-full .quiz-meta{padding-right:44px;font-size:1.05rem}.io-x{position:fixed;top:6px;right:8px;z-index:1;border:0;background:none;color:inherit;font-size:1.5rem;cursor:pointer}#io-end{padding:32px 20px;border-radius:18px;background:linear-gradient(#1c1033,#3b2463);color:#fff;text-align:center}#io-end strong{display:block;font-size:4rem;line-height:1.2;color:#fdba74}</style>`;
  const box = root.querySelector(".io-box"), close = root.querySelector(".io-x");
  let made = [];
  function screen(play) { cv.hidden = !play; $("msg").hidden = !play; $("end").hidden = play; }
  function quit() { running = false; keys = {}; root.classList.remove("io-full"); close.hidden = true; document.body.style.overflow = ""; screen(true); $("start").hidden = false; draw(); }
  close.addEventListener("click", quit);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && root.classList.contains("io-full")) quit(); });
  const cv = root.querySelector("canvas"), g = cv.getContext("2d");
  const $ = id => root.querySelector("#io-" + id);
  let x = 180, drops, score = 0, lives = 3, done, cat, an, nc, running = false, last = 0, wait = 0, keys = {};
  let best = 0, frame = 0;
  try { best = +localStorage.getItem("ioni-best") || 0; } catch (e) {}
  let na = 0;

  const need = a => { const l = cat[1] * a[1] / gcd(cat[1], a[1]); return [l / cat[1], l / a[1]]; };
  const fits = a => {
    const k = cat[0] + cat[1];
    return ONLY[a[0]] ? ONLY[a[0]].split(" ").includes(k) : !(NOT[a[0]] || "").split(" ").includes(k);
  };
  function newCation() { cat = pick(CAT); an = null; nc = 1; na = 0; drops = []; }
  function hud() {
    $("score").textContent = `Поени: ${score} · Рекорд: ${best} · Ниво ${1 + Math.floor(done / 3)}`;
    $("lives").textContent = "❤️".repeat(lives);
  }
  function cup() { return part(cat, nc) + (an ? part(an, na) : ""); }
  function say(t) { $("msg").innerHTML = t ; }
  function lose(why) {
    lives--; hud();
    if (lives > 0) return say("❌ " + why);
    running = false; screen(false);
    $("end").innerHTML = `<h3>Крај на играта</h3><strong>${score}</strong><p>поени (рекорд: ${best})</p><p>${why}</p><p>${made.length ? "Составени соединенија: <b>" + made.join(", ") + "</b>" : "Овој пат немаше составено соединение."}</p><button type="button" class="btn">🔄 Играј пак</button>`;
    $("end").querySelector("button").addEventListener("click", start);
  }
  function caught(d) {
    let extra = "";
    if (d.plus) {
      if (d.ion !== cat) return lose("Два различни катјона не одат во ова соединение.");
      if (nc >= (an ? need(an)[0] : 3)) return lose(`Не ти треба уште еден ${label(cat, true)}.`);
      nc++;
    } else {
      if (an && d.ion !== an) return lose("Веќе собираш друг анјон.");
      if (!fits(d.ion)) return lose("Овие јони не даваат стабилно соединение.");
      const [c, a] = need(d.ion);
      if (na >= a) return lose(`Не ти треба уште еден ${label(d.ion)}.`);
      // вишокот катјони се отстранува без казна: на пр. за AlBr₃ е доволен еден Al³⁺
      if (nc > c) { extra = `Во ${part(cat, c)}${part(d.ion, a)} има само ${c} ${label(cat, true)}, па вишокот е отстранет. `; nc = c; }
      an = d.ion; na++;
    }
    if (an && nc === need(an)[0] && na === need(an)[1]) {
      const msg = `${extra}✅ <b>${cup()}</b>, ${cat[2]} ${an[2]}!`;
      score += 10 * (nc + na); done++; made.push(cup());
      if (score > best) { best = score; try { localStorage.setItem("ioni-best", best); } catch (e) {} }
      newCation(); hud(); say(msg);
    } else say(extra + "Продолжи, соединението уште не е неутрално.");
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
  function ball(d) {
    const c = d.plus ? ["#ffd0a8", "#ea580c", "#9a3412"] : ["#b5f3ea", "#0d9488", "#115e59"];
    const f = g.createRadialGradient(d.x - 9, d.y - 10, 2, d.x, d.y, 27);
    c.forEach((col, i) => f.addColorStop(i / 2, col));
    g.fillStyle = f; g.beginPath(); g.arc(d.x, d.y, 30, 0, 7); g.fill();
    g.fillStyle = "#fff"; g.font = "600 19px system-ui"; g.fillText(label(d.ion, d.plus), d.x, d.y + 1, 54);
  }
  function draw() {
    const w = cv.clientWidth, k = w * (window.devicePixelRatio || 1) / 360;
    if (w && cv.width !== Math.round(360 * k)) { cv.width = Math.round(360 * k); cv.height = Math.round(440 * k); }
    g.setTransform(cv.width / 360, 0, 0, cv.height / 440, 0, 0);
    const bg = g.createLinearGradient(0, 0, 0, 440);
    bg.addColorStop(0, "#1c1033"); bg.addColorStop(1, "#3b2463");
    g.fillStyle = bg; g.fillRect(0, 0, 360, 440);
    g.strokeStyle = "rgba(255,255,255,.05)"; g.lineWidth = 1;
    for (let i = 30; i < 440; i += 30) { g.beginPath(); g.moveTo(0, i); g.lineTo(360, i); g.moveTo(i, 0); g.lineTo(i, 440); g.stroke(); }
    g.textAlign = "center"; g.textBaseline = "middle";
    (drops || []).forEach(ball);
    // стаклена чаша
    const fill = cat ? Math.min(46, 12 + 6 * (nc + na)) : 12;
    g.fillStyle = "rgba(167,139,250,.35)"; g.fillRect(x - 28, 431 - fill, 56, fill);
    g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 2.5; g.lineJoin = "round";
    g.beginPath(); g.moveTo(x - 36, 376); g.lineTo(x - 30, 382); g.lineTo(x - 30, 427);
    g.quadraticCurveTo(x - 30, 433, x - 24, 433); g.lineTo(x + 24, 433);
    g.quadraticCurveTo(x + 30, 433, x + 30, 427); g.lineTo(x + 30, 382); g.lineTo(x + 36, 376); g.stroke();
    if (!cat) return;
    g.fillStyle = "#fff"; g.font = "700 17px system-ui";
    const lines = [(nc > 1 ? nc + " " : "") + label(cat, true)];
    if (an) lines.push((na > 1 ? na + " " : "") + label(an));
    lines.forEach((l, i) => g.fillText(l, x, (an ? 396 : 408) + i * 23, 56));
  }
  function loop(t) {
    if (!running) return draw();
    const dt = Math.min((t - last) / 1000, .05); last = t;
    if (cv.offsetParent) {
      x = Math.max(38, Math.min(322, x + ((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0)) * 300 * dt));
      const speed = 85 + 15 * Math.floor(done / 3);
      if ((wait -= dt) <= 0) { spawn(); wait = 100 / speed; }
      for (const d of [...drops]) {
        if (!running || !drops.includes(d)) continue;
        const before = d.y; d.y += speed * dt;
        const hit = before < 372 && d.y >= 372 && Math.abs(d.x - x) < 40;
        if (hit || d.y > 470) { drops.splice(drops.indexOf(d), 1); if (hit) caught(d); }
      }
    }
    draw(); frame = requestAnimationFrame(loop);
  }
  $("start").addEventListener("click", start);
  function start() {
    made = []; root.classList.add("io-full"); close.hidden = false; document.body.style.overflow = "hidden"; screen(true);
    score = 0; lives = 3; done = 0; x = 180; wait = 0; newCation(); hud();
    say("Фаќај јони додека соединението не стане неутрално.");
    $("start").hidden = true; running = true; cv.focus({ preventScroll: true }); root.scrollTop = 0;
    last = performance.now(); cancelAnimationFrame(frame); frame = requestAnimationFrame(loop);
  }
  const move = e => { const r = cv.getBoundingClientRect(); x = Math.max(38, Math.min(322, (e.clientX - r.left) * 360 / r.width)); };
  cv.addEventListener("pointermove", move); cv.addEventListener("pointerdown", move);
  cv.addEventListener("keydown", e => { if (e.key.startsWith("Arrow")) { keys[e.key] = true; e.preventDefault(); } });
  cv.addEventListener("keyup", e => keys[e.key] = false);
  cv.addEventListener("blur", () => keys = {});
  new ResizeObserver(() => { if (!running) draw(); }).observe(cv);
  done = 0; hud(); $("msg").textContent = "Состави неутрално соединение од јоните што паѓаат. Имаш три животи."; draw();
})();
