// Крстозбор од цела хемија: мрежата се прави автоматски од зборовите во krstozbor-data.js
(function () {
  const root = document.getElementById("kr-root");
  if (!root || !window.KRST_WORDS) return;

  const ALPHA = "АБВГДЃЕЖЗЅИЈКЛЉМНЊОПРСТЌУФХЦЧЏШ";
  const LATIN = { a: "А", b: "Б", v: "В", g: "Г", d: "Д", e: "Е", z: "З", i: "И", j: "Ј", k: "К", l: "Л", m: "М", n: "Н", o: "О", p: "П", r: "Р", s: "С", t: "Т", u: "У", f: "Ф", h: "Х", c: "Ц" };
  const SIZES = [[10, "Мала (10)"], [15, "Средна (15)"], [20, "Голема (20)"]];
  const MAXDIM = 18;

  let size = 15;
  let puz = null;          // { cells, words, rows, cols }
  let cur = null;          // { r, c, dir } активна ќелија и насока
  let helps = 0, checks = 0, t0 = 0, timer = null, solved = false;

  /* ---------- Генератор ---------- */
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function tryBuild(pool, target) {
    const cells = new Map();         // "r,c" -> { ch, h, v }
    const placed = [];               // { word, clue, r, c, dir }
    const key = (r, c) => r + "," + c;
    const get = (r, c) => cells.get(key(r, c));

    function fits(word, r, c, dir) {
      const dr = dir === "v" ? 1 : 0, dc = dir === "h" ? 1 : 0;
      if (get(r - dr, c - dc) || get(r + dr * word.length, c + dc * word.length)) return -1;
      let cross = 0;
      for (let i = 0; i < word.length; i++) {
        const rr = r + dr * i, cc = c + dc * i;
        const cell = get(rr, cc);
        if (cell) {
          if (cell.ch !== word[i] || cell[dir]) return -1;
          cross++;
        } else {
          // странични соседи мора да се празни
          if (get(rr + dc, cc + dr) || get(rr - dc, cc - dr)) return -1;
        }
      }
      return cross;
    }

    function put(item, r, c, dir) {
      const dr = dir === "v" ? 1 : 0, dc = dir === "h" ? 1 : 0;
      for (let i = 0; i < item.word.length; i++) {
        const k = key(r + dr * i, c + dc * i);
        const cell = cells.get(k) || { ch: item.word[i], h: false, v: false };
        cell[dir] = true;
        cells.set(k, cell);
      }
      placed.push({ word: item.word, clue: item.clue, r, c, dir });
    }

    const first = pool[0];
    put(first, 0, 0, "h");
    const rest = pool.slice(1);
    for (const item of rest) {
      if (placed.length >= target) break;
      const w = item.word;
      let best = null, bestScore = -Infinity;
      for (const p of placed) {
        for (let i = 0; i < p.word.length; i++) {
          for (let j = 0; j < w.length; j++) {
            if (p.word[i] !== w[j]) continue;
            const dir = p.dir === "h" ? "v" : "h";
            const rr = p.dir === "h" ? p.r - j : p.r + i;
            const cc = p.dir === "h" ? p.c + i : p.c - j;
            const sc = fits(w, rr, cc, dir);
            if (sc < 1) continue;
            // не дозволувај големи димензии
            let r0 = Infinity, r1 = -Infinity, c0 = Infinity, c1 = -Infinity;
            cells.forEach((_, k) => {
              const [a, b] = k.split(",").map(Number);
              r0 = Math.min(r0, a); r1 = Math.max(r1, a); c0 = Math.min(c0, b); c1 = Math.max(c1, b);
            });
            const er = rr + (dir === "v" ? w.length - 1 : 0), ec = cc + (dir === "h" ? w.length - 1 : 0);
            r0 = Math.min(r0, rr); r1 = Math.max(r1, er); c0 = Math.min(c0, cc); c1 = Math.max(c1, ec);
            if (r1 - r0 + 1 > MAXDIM || c1 - c0 + 1 > MAXDIM) continue;
            const score = sc * 6 - 2 * Math.max(r1 - r0 + 1, c1 - c0 + 1) - ((r1 - r0 + 1) + (c1 - c0 + 1)) + Math.random();
            if (score > bestScore) { bestScore = score; best = [rr, cc, dir]; }
          }
        }
      }
      if (best) put(item, best[0], best[1], best[2]);
    }
    return { cells, placed };
  }

  function normalize(res) {
    let r0 = Infinity, c0 = Infinity, r1 = -Infinity, c1 = -Infinity;
    res.cells.forEach((_, k) => {
      const [a, b] = k.split(",").map(Number);
      r0 = Math.min(r0, a); r1 = Math.max(r1, a); c0 = Math.min(c0, b); c1 = Math.max(c1, b);
    });
    const rows = r1 - r0 + 1, cols = c1 - c0 + 1;
    const grid = Array.from({ length: rows }, () => Array(cols).fill(null));
    res.cells.forEach((cell, k) => {
      const [a, b] = k.split(",").map(Number);
      grid[a - r0][b - c0] = { ch: cell.ch, num: 0, val: "", state: "" };
    });
    const words = res.placed.map(p => ({ word: p.word, clue: p.clue, r: p.r - r0, c: p.c - c0, dir: p.dir, num: 0 }));
    // бројки по редослед на читање
    let n = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const starts = words.filter(w => w.r === r && w.c === c);
        if (starts.length) {
          n++;
          grid[r][c].num = n;
          starts.forEach(w => (w.num = n));
        }
      }
    }
    return { grid, words, rows, cols };
  }

  function generate() {
    const all = window.KRST_WORDS.map(([word, clue]) => ({ word, clue }));
    let best = null;
    for (let attempt = 0; attempt < 120; attempt++) {
      const picked = shuffle(all).slice(0, 60);
      // подолгите прво, за да има повеќе вкрстувања
      picked.sort((a, b) => b.word.length - a.word.length + (Math.random() - 0.5) * 6);
      // првиот збор да не е премногу долг (мрежата да биде поквадратна)
      const mid = picked.findIndex(x => x.word.length >= 7 && x.word.length <= 10);
      if (mid > 0) picked.unshift(picked.splice(mid, 1)[0]);
      const res = tryBuild(picked, size);
      const n = res.placed.length;
      if (!best || n > best.n || (n === best.n && area(res) < area(best.res))) best = { n, res };
      if (n >= size && attempt > 30) break;
    }
    return normalize(best.res);
  }
  function area(res) {
    let r0 = Infinity, c0 = Infinity, r1 = -Infinity, c1 = -Infinity;
    res.cells.forEach((_, k) => {
      const [a, b] = k.split(",").map(Number);
      r0 = Math.min(r0, a); r1 = Math.max(r1, a); c0 = Math.min(c0, b); c1 = Math.max(c1, b);
    });
    return (r1 - r0 + 1) * (c1 - c0 + 1);
  }

  /* ---------- Состојба ---------- */
  function wordAt(r, c, dir) {
    return puz.words.find(w => {
      if (w.dir !== dir) return false;
      return dir === "h" ? (w.r === r && c >= w.c && c < w.c + w.word.length)
                         : (w.c === c && r >= w.r && r < w.r + w.word.length);
    });
  }
  function activeWord() { return cur ? wordAt(cur.r, cur.c, cur.dir) : null; }
  function cellsOf(w) {
    return Array.from(w.word, (_, i) => [w.dir === "h" ? w.r : w.r + i, w.dir === "h" ? w.c + i : w.c]);
  }

  /* ---------- Приказ ---------- */
  let inputs = {};
  const gridEl = G.el("div", "kr-grid");
  const clueNow = G.el("div", "kr-now");
  const listAcross = G.el("ol", "kr-list");
  const listDown = G.el("ol", "kr-list");
  const status = G.el("div", "kr-status");
  const msg = G.el("div", "kr-msg");
  msg.setAttribute("aria-live", "polite");

  function build() {
    inputs = {};
    gridEl.innerHTML = "";
    gridEl.style.setProperty("--n", puz.cols);
    gridEl.style.gridTemplateColumns = `repeat(${puz.cols}, var(--cs))`;
    for (let r = 0; r < puz.rows; r++) {
      for (let c = 0; c < puz.cols; c++) {
        const cell = puz.grid[r][c];
        const d = G.el("div", "kr-cell" + (cell ? "" : " kr-block"));
        if (cell) {
          if (cell.num) d.appendChild(G.el("span", "kr-num", String(cell.num)));
          const inp = document.createElement("input");
          inp.type = "text";
          inp.maxLength = 2;
          inp.autocomplete = "off";
          inp.autocapitalize = "characters";
          inp.spellcheck = false;
          inp.setAttribute("aria-label", `Ред ${r + 1}, колона ${c + 1}`);
          inp.dataset.r = r; inp.dataset.c = c;
          inp.addEventListener("focus", () => select(r, c, false));
          inp.addEventListener("pointerdown", () => {
            if (cur && cur.r === r && cur.c === c) { cur.dir = cur.dir === "h" ? "v" : "h"; if (!activeWord()) cur.dir = cur.dir === "h" ? "v" : "h"; refresh(); }
          });
          inp.addEventListener("input", () => onInput(r, c, inp));
          inp.addEventListener("keydown", e => onKey(e, r, c));
          d.appendChild(inp);
          inputs[r + "," + c] = { el: d, inp };
        }
        gridEl.appendChild(d);
      }
    }
    // индиции
    listAcross.innerHTML = ""; listDown.innerHTML = "";
    puz.words.slice().sort((a, b) => a.num - b.num).forEach(w => {
      const li = G.el("li", "kr-clue");
      li.dataset.key = w.dir + w.num;
      li.innerHTML = `<b>${w.num}.</b> `;
      li.appendChild(document.createTextNode(`${w.clue} (${w.word.length})`));
      li.tabIndex = 0;
      const go = () => { cur = { r: w.r, c: w.c, dir: w.dir }; focusCell(w.r, w.c); refresh(); };
      li.addEventListener("click", go);
      li.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      (w.dir === "h" ? listAcross : listDown).appendChild(li);
    });
    const csMin = puz.cols > 14 ? 25 : 28;
    gridEl.style.setProperty("--cs", `max(${csMin}px, min(40px, calc((100vw - 56px) / ${puz.cols})))`);
  }

  function focusCell(r, c) {
    const o = inputs[r + "," + c];
    if (o) { o.inp.focus({ preventScroll: false }); o.inp.select(); }
  }

  function select(r, c, fromClick) {
    if (!cur || cur.r !== r || cur.c !== c) {
      const prev = cur ? cur.dir : "h";
      cur = { r, c, dir: prev };
      if (!wordAt(r, c, cur.dir)) cur.dir = cur.dir === "h" ? "v" : "h";
    }
    refresh();
    void fromClick;
  }

  function refresh() {
    const w = activeWord();
    const on = new Set(w ? cellsOf(w).map(([r, c]) => r + "," + c) : []);
    Object.entries(inputs).forEach(([k, o]) => {
      const [r, c] = k.split(",").map(Number);
      const cell = puz.grid[r][c];
      o.el.classList.toggle("kr-word", on.has(k));
      o.el.classList.toggle("kr-active", !!cur && cur.r === r && cur.c === c);
      o.el.classList.toggle("kr-ok", cell.state === "ok");
      o.el.classList.toggle("kr-bad", cell.state === "bad");
      o.el.classList.toggle("kr-rev", cell.state === "rev");
      if (o.inp.value !== cell.val) o.inp.value = cell.val;
    });
    document.querySelectorAll(".kr-clue").forEach(li => li.classList.toggle("on", !!w && li.dataset.key === w.dir + w.num));
    clueNow.textContent = w ? `${w.num} ${w.dir === "h" ? "→" : "↓"}  ${w.clue} (${w.word.length} букви)` : "Кликни на ќелија или на индиција.";
    const act = document.querySelector(".kr-clue.on");
    if (act && act.scrollIntoView && act.parentElement) {
      const p = act.parentElement.parentElement;
      if (p && p.scrollHeight > p.clientHeight) p.scrollTop = Math.max(0, act.offsetTop - p.offsetTop - 40);
    }
    updateStatus();
  }

  function normCh(s) {
    s = (s || "").slice(-1);
    if (!s) return "";
    const lo = s.toLowerCase();
    if (LATIN[lo]) return LATIN[lo];
    const up = s.toUpperCase();
    return ALPHA.includes(up) ? up : "";
  }

  function move(r, c, dr, dc) {
    let nr = r + dr, nc = c + dc;
    while (nr >= 0 && nc >= 0 && nr < puz.rows && nc < puz.cols) {
      if (puz.grid[nr][nc]) { cur = { r: nr, c: nc, dir: cur ? cur.dir : "h" }; if (!wordAt(nr, nc, cur.dir)) cur.dir = cur.dir === "h" ? "v" : "h"; focusCell(nr, nc); refresh(); return; }
      nr += dr; nc += dc;
    }
  }

  function step(forward) {
    const w = activeWord();
    if (!w) return;
    const list = cellsOf(w);
    const i = list.findIndex(([r, c]) => r === cur.r && c === cur.c);
    const j = i + (forward ? 1 : -1);
    if (j >= 0 && j < list.length) { cur = { r: list[j][0], c: list[j][1], dir: cur.dir }; focusCell(cur.r, cur.c); refresh(); }
  }

  function onInput(r, c, inp) {
    const ch = normCh(inp.value);
    const cell = puz.grid[r][c];
    cell.val = ch;
    if (cell.state === "bad" || cell.state === "ok") cell.state = "";
    inp.value = ch;
    refresh();
    if (ch) { step(true); checkSolved(); }
  }

  function onKey(e, r, c) {
    const k = e.key;
    if (k === "ArrowRight") { e.preventDefault(); cur.dir = "h"; move(r, c, 0, 1); }
    else if (k === "ArrowLeft") { e.preventDefault(); cur.dir = "h"; move(r, c, 0, -1); }
    else if (k === "ArrowDown") { e.preventDefault(); cur.dir = "v"; move(r, c, 1, 0); }
    else if (k === "ArrowUp") { e.preventDefault(); cur.dir = "v"; move(r, c, -1, 0); }
    else if (k === "Backspace") {
      e.preventDefault();
      const cell = puz.grid[r][c];
      if (cell.val) { cell.val = ""; cell.state = ""; refresh(); }
      else { step(false); const w = activeWord(); if (w) { const t = puz.grid[cur.r][cur.c]; t.val = ""; t.state = ""; refresh(); focusCell(cur.r, cur.c); } }
    }
    else if (k === "Tab") {
      e.preventDefault();
      const order = puz.words.slice().sort((a, b) => a.num - b.num || (a.dir === "h" ? -1 : 1));
      const w = activeWord();
      let i = w ? order.indexOf(w) : -1;
      i = (i + (e.shiftKey ? -1 : 1) + order.length) % order.length;
      cur = { r: order[i].r, c: order[i].c, dir: order[i].dir };
      focusCell(cur.r, cur.c); refresh();
    }
    else if (k === " ") { e.preventDefault(); cur.dir = cur.dir === "h" ? "v" : "h"; if (!activeWord()) cur.dir = cur.dir === "h" ? "v" : "h"; refresh(); }
  }

  /* ---------- Помош, проверка, крај ---------- */
  function allCells() {
    const out = [];
    for (let r = 0; r < puz.rows; r++) for (let c = 0; c < puz.cols; c++) if (puz.grid[r][c]) out.push([r, c, puz.grid[r][c]]);
    return out;
  }
  function filled() { return allCells().filter(([, , x]) => x.val).length; }

  function updateStatus() {
    const all = allCells().length;
    const t = Math.floor((Date.now() - t0) / 1000);
    const mm = String(Math.floor(t / 60)).padStart(2, "0"), ss = String(t % 60).padStart(2, "0");
    status.textContent = `Пополнето: ${filled()} од ${all} · Помош: ${helps} · Време: ${mm}:${ss}`;
  }

  function check() {
    checks++;
    let wrong = 0;
    allCells().forEach(([, , x]) => {
      if (!x.val) return;
      if (x.val === x.ch) { if (x.state !== "rev") x.state = "ok"; }
      else { x.state = "bad"; wrong++; }
    });
    msg.textContent = wrong ? `Има ${wrong} погрешни букви (црвено). Поправи ги.` : "Досега сè што е внесено е точно. Продолжи!";
    refresh();
    checkSolved();
  }

  function hintLetter() {
    const w = activeWord();
    if (!w || solved) return;
    const list = cellsOf(w);
    const target = list.find(([r, c]) => puz.grid[r][c].val !== puz.grid[r][c].ch) || null;
    if (!target) return;
    const x = puz.grid[target[0]][target[1]];
    x.val = x.ch; x.state = "rev"; helps++;
    refresh(); checkSolved();
  }

  function hintWord() {
    const w = activeWord();
    if (!w || solved) return;
    cellsOf(w).forEach(([r, c]) => { const x = puz.grid[r][c]; if (x.val !== x.ch) { x.val = x.ch; x.state = "rev"; helps++; } });
    refresh(); checkSolved();
  }

  function revealAll() {
    allCells().forEach(([, , x]) => { x.val = x.ch; x.state = "rev"; });
    msg.textContent = "Ова е решението. Пробај нова табла!";
    stop(); solved = true; refresh();
  }

  function checkSolved() {
    if (solved) return;
    if (allCells().every(([, , x]) => x.val === x.ch)) {
      solved = true; stop();
      const t = Math.floor((Date.now() - t0) / 1000);
      msg.textContent = `🏆 Решено! Време: ${Math.floor(t / 60)} мин ${t % 60} с, помош: ${helps}, проверки: ${checks}.`;
      allCells().forEach(([, , x]) => { if (x.state !== "rev") x.state = "ok"; });
      refresh();
    }
  }

  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  function newGame() {
    stop();
    solved = false; helps = 0; checks = 0; msg.textContent = "";
    puz = generate();
    cur = null;
    build();
    t0 = Date.now();
    timer = setInterval(() => { if (document.getElementById("panel-krstozbor").hidden === false) updateStatus(); }, 1000);
    const first = puz.words.slice().sort((a, b) => a.num - b.num)[0];
    cur = { r: first.r, c: first.c, dir: first.dir };
    refresh();
  }

  /* ---------- Составување на страната ---------- */
  const opts = G.chips("Големина:", SIZES, size, v => { size = v; newGame(); });
  const bar = G.el("div", "kr-bar");
  [["✔ Провери", check], ["💡 Откриј буква", hintLetter], ["🔤 Откриј збор", hintWord], ["👀 Решение", revealAll], ["🔄 Нова табла", newGame]].forEach(([t, f]) => {
    const b = G.el("button", "btn ghost", t);
    b.type = "button";
    b.addEventListener("click", f);
    bar.appendChild(b);
  });
  const wrap = G.el("div", "kr-gridwrap");
  wrap.appendChild(gridEl);
  const lists = G.el("div", "kr-lists");
  const colA = G.el("div", "kr-col"); colA.appendChild(G.el("h4", null, "Хоризонтално →")); colA.appendChild(listAcross);
  const colD = G.el("div", "kr-col"); colD.appendChild(G.el("h4", null, "Вертикално ↓")); colD.appendChild(listDown);
  lists.append(colA, colD);
  root.append(opts, clueNow, wrap, status, bar, msg, lists);

  // првата табла се прави кога ќе се отвори табот (за да се измери ширината)
  let started = false;
  function start() { if (!started) { started = true; newGame(); } }
  const tab = document.getElementById("tab-krstozbor");
  if (tab) tab.addEventListener("click", start);
  if (!document.getElementById("panel-krstozbor").hidden) start();
})();
