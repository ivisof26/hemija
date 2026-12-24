// Страница „Теми“: табови, анимации и мини квизови
(function () {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  const $ = (id) => document.getElementById(id);
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function s(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function h(tag, props, kids) {
    const e = document.createElement(tag);
    for (const k in props || {}) {
      if (k === "text") e.textContent = props[k];
      else if (k === "html") e.innerHTML = props[k];
      else e.setAttribute(k, props[k]);
    }
    (kids || []).forEach((c) => e.appendChild(c));
    return e;
  }

  /* ---------- Табови ---------- */
  const tabs = Array.from(document.querySelectorAll("#tabs .tab"));
  function showTab(id, push) {
    if (!document.getElementById(id) || !tabs.some((t) => t.dataset.tab === id)) id = "atom";
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === id));
    document.querySelectorAll(".tab-panel").forEach((p) => { p.hidden = p.id !== id; });
    if (push) { try { history.replaceState(null, "", "#" + id); } catch (e) {} }
  }
  tabs.forEach((t) => t.addEventListener("click", () => showTab(t.dataset.tab, true)));
  window.addEventListener("hashchange", () => showTab(location.hash.slice(1), false));

  /* ---------- АТОМ ---------- */
  const NAMES = ["", "Hydrogen", "Helium", "Lithium", "Beryllium", "Boron", "Carbon", "Nitrogen", "Oxygen", "Fluorine", "Neon",
    "Sodium", "Magnesium", "Aluminium", "Silicon", "Phosphorus", "Sulfur", "Chlorine", "Argon", "Potassium", "Calcium"];
  const SYM = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca"];
  const MASS = [0, 1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40, 39, 40];
  const SUPD = { 0: "⁰", 1: "¹", 2: "²", 3: "³" };
  const atom = { p: 6, n: 6, e: 6 };

  function shellsOf(e) {
    const out = [0, 0, 0, 0];
    let r = e;
    out[0] = Math.min(2, r); r -= out[0];
    out[1] = Math.min(8, r); r -= out[1];
    out[2] = Math.min(8, r); r -= out[2];
    out[3] = r;
    return out;
  }
  function chargeStr(c) {
    if (c === 0) return "";
    const a = Math.abs(c);
    return (a === 1 ? "" : SUPD[a]) + (c > 0 ? "⁺" : "⁻");
  }
  function drawAtom() {
    const svg = $("atom-svg");
    svg.innerHTML = "";
    const cx = 170, cy = 170, R = [62, 98, 132, 160];
    const sh = shellsOf(atom.e);
    let last = 0; sh.forEach((c, k) => { if (c) last = k; });
    const half = Math.max(R[last], 62) + 16;
    svg.setAttribute("viewBox", (cx - half) + " " + (cy - half) + " " + (2 * half) + " " + (2 * half));
    R.forEach((r, k) => { if (k === 0 || sh[k] > 0) s("circle", { cx, cy, r, fill: "none", stroke: "#e2d8cf", "stroke-width": 1.5 }, svg); });
    const N = atom.p + atom.n;
    const nuc = s("g", {}, svg);
    for (let i = 0; i < N; i++) {
      const isP = Math.floor((i + 1) * atom.p / N) - Math.floor(i * atom.p / N) === 1;
      const rr = 5.4 * Math.sqrt(i + 0.5), th = i * 2.39996;
      s("circle", { cx: cx + rr * Math.cos(th), cy: cy + rr * Math.sin(th), r: 5, class: isP ? "dot-p" : "dot-n", stroke: "#fff", "stroke-width": .8 }, nuc);
    }
    sh.forEach((c, k) => {
      if (!c) return;
      const g = s("g", { class: "shell", style: "transform-origin:" + cx + "px " + cy + "px;animation-duration:" + [7, 12, 18, 25][k] + "s;" + (k % 2 ? "animation-direction:reverse" : "") }, svg);
      for (let i = 0; i < c; i++) {
        const a = (2 * Math.PI * i) / c + k;
        s("circle", { cx: cx + R[k] * Math.cos(a), cy: cy + R[k] * Math.sin(a), r: 6.5, class: "dot-e", stroke: "#fff", "stroke-width": 1 }, g);
      }
    });
    // текст
    const c = atom.p - atom.e, nm = NAMES[atom.p], A = atom.p + atom.n;
    let state = c === 0 ? "neutral atom" : c > 0 ? "positive ion (cation): has lost " + c + " electron(s)" + (c > 1 ? "and" : "") : "negative ion (anion): has gained " + (-c) + " electron(s)" + (c < -1 ? "and" : "");
    const iso = atom.n === MASS[atom.p] - atom.p ? "most common isotope" : "isotope with a different number of neutrons";
    $("atom-read").innerHTML = "<b>" + nm + "-" + A + "</b> (" + SYM[atom.p] + chargeStr(c) + ") · " + state +
      "<br>Z = " + atom.p + " · A = " + A + " · " + iso +
      "<br>Electron configuration by shells: " + (sh.filter((x) => x > 0).join(", ") || "no electrons");
    updCtl();
  }
  const ctlOut = {};
  function buildAtomCtl() {
    const box = $("atom-ctl");
    [["p", "Protons", 1, 20], ["n", "Neutrons", 0, 30], ["e", "Electrons", 0, 20]].forEach((d) => {
      const key = d[0];
      const out = h("output", { text: "0" }); ctlOut[key] = out;
      const minus = h("button", { class: "t-btn round", "aria-label": d[1] + " −", text: "−" });
      const plus = h("button", { class: "t-btn round", "aria-label": d[1] + " +", text: "+" });
      minus.addEventListener("click", () => change(key, -1));
      plus.addEventListener("click", () => change(key, 1));
      box.appendChild(h("div", { class: "ctl" }, [h("span", { text: d[1] }), h("div", { class: "t-row" }, [minus, out, plus])]));
    });
  }
  function updCtl() { ["p", "n", "e"].forEach((k) => { ctlOut[k].textContent = atom[k]; }); }
  function change(k, d) {
    const wasNeutral = atom.e === atom.p;
    atom[k] = Math.max(k === "p" ? 1 : 0, atom[k] + d);
    if (k === "p") { atom.p = Math.min(20, atom.p); if (wasNeutral) atom.e = atom.p; }
    if (k === "n") atom.n = Math.min(30, atom.n);
    atom.e = Math.min(atom.e, Math.min(atom.p + 3, 20));
    drawAtom();
  }
  function buildPresets() {
    const box = $("atom-presets");
    [["H", 1, 0, 1], ["C", 6, 6, 6], ["O", 8, 8, 8], ["Na", 11, 12, 11], ["Na⁺", 11, 12, 10], ["Cl⁻", 17, 18, 18], ["Ca", 20, 20, 20]].forEach((d) => {
      const b = h("button", { class: "t-btn", text: d[0] });
      b.addEventListener("click", () => { atom.p = d[1]; atom.n = d[2]; atom.e = d[3]; drawAtom(); });
      box.appendChild(b);
    });
  }

  /* ---------- pH ---------- */
  const STOPS = [[0, "#d7191c"], [2, "#ef4a2b"], [3, "#f46d43"], [4, "#fb9a29"], [5, "#fdd835"], [6, "#cddc39"], [7, "#43a047"], [8, "#26a69a"], [9, "#1e88e5"], [11, "#3f51b5"], [13, "#7b1fa2"], [14, "#6a1b9a"]];
  function hex2rgb(x) { return [1, 3, 5].map((i) => parseInt(x.substr(i, 2), 16)); }
  function phColor(p) {
    for (let i = 1; i < STOPS.length; i++) {
      if (p <= STOPS[i][0]) {
        const a = STOPS[i - 1], b = STOPS[i], t = (p - a[0]) / (b[0] - a[0]);
        const ca = hex2rgb(a[1]), cb = hex2rgb(b[1]);
        return "rgb(" + ca.map((v, j) => Math.round(v + (cb[j] - v) * t)).join(",") + ")";
      }
    }
    return STOPS[STOPS.length - 1][1];
  }
  const parts = [];
  let phSvg, liquid, phVal = 7, neuTimer = null;
  function buildPh() {
    phSvg = $("ph-svg");
    const defs = s("defs", {}, phSvg);
    const cp = s("clipPath", { id: "ph-clip" }, defs);
    s("rect", { x: 62, y: 80, width: 176, height: 163, rx: 12 }, cp);
    liquid = s("rect", { x: 62, y: 80, width: 176, height: 163, "clip-path": "url(#ph-clip)" }, phSvg);
    s("path", { d: "M60 28 L60 230 Q60 245 75 245 L225 245 Q240 245 240 230 L240 28", fill: "none", stroke: "#64748b", "stroke-width": 4, "stroke-linecap": "round" }, phSvg);
    for (let y = 100; y < 230; y += 40) s("line", { x1: 60, x2: 74, y1: y, y2: y, stroke: "#64748b", "stroke-width": 2 }, phSvg);
    const layer = s("g", { "clip-path": "url(#ph-clip)" }, phSvg);
    for (let i = 0; i < 40; i++) {
      const isH = i < 20;
      const g = s("g", {}, layer);
      s("circle", { r: 8, fill: isH ? "#e11d48" : "#2563eb", stroke: "#fff", "stroke-width": 1.2 }, g);
      const t = s("text", { "text-anchor": "middle", y: 3.5, fill: "#fff", "font-size": 10, "font-weight": 700 }, g);
      t.textContent = isH ? "+" : "−";
      parts.push({ g, isH, x: 80 + Math.random() * 140, y: 100 + Math.random() * 130, vx: (Math.random() - .5) * 1.4, vy: (Math.random() - .5) * 1.4, i: i % 20 });
    }
    const drop = s("circle", { id: "ph-drop", cx: 150, cy: 4, r: 6, fill: "#94a3b8", opacity: 0 }, phSvg);
    $("ph-range").addEventListener("input", (e) => { stopNeu(); setPh(parseFloat(e.target.value)); });
    const box = $("ph-chips");
    [["Gastric acid", 1.5], ["Lemon", 2], ["Vinegar", 2.9], ["Rain", 5.6], ["Water", 7], ["Blood", 7.4], ["Baking soda", 8.3], ["Soap", 10], ["Ammonia", 11.5], ["Bleach", 12.5]].forEach((d) => {
      const b = h("button", { class: "t-btn", text: d[0] });
      b.addEventListener("click", () => { stopNeu(); setPh(d[1]); });
      box.appendChild(b);
    });
    $("neu-btn").addEventListener("click", neutralize);
    setPh(7);
    if (!reduce) requestAnimationFrame(tickPh);
    else parts.forEach(place);
  }
  function place(p) { p.g.setAttribute("transform", "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")"); }
  function tickPh() {
    parts.forEach((p) => {
      if (p.g.style.display === "none") return;
      p.x += p.vx; p.y += p.vy;
      if (p.x < 72 || p.x > 228) p.vx *= -1;
      if (p.y < 98 || p.y > 232) p.vy *= -1;
      p.vx += (Math.random() - .5) * .12; p.vy += (Math.random() - .5) * .12;
      p.vx = Math.max(-1.2, Math.min(1.2, p.vx)); p.vy = Math.max(-1.2, Math.min(1.2, p.vy));
      place(p);
    });
    requestAnimationFrame(tickPh);
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function setPh(p) {
    phVal = Math.max(0, Math.min(14, p));
    $("ph-range").value = phVal;
    liquid.setAttribute("fill", phColor(phVal));
    $("ph-big").textContent = "pH " + phVal.toFixed(1);
    const d = 7 - phVal;
    const nH = Math.max(0, Math.round(d >= 0 ? 3 + d * 2.4 : 3 + d * 0.43));
    const nO = Math.max(0, Math.round(d <= 0 ? 3 - d * 2.4 : 3 - d * 0.43));
    parts.forEach((q) => { q.g.style.display = q.i < (q.isH ? nH : nO) ? "" : "none"; if (reduce) place(q); });
    const kind = phVal < 6.95 ? "acidic solution" : phVal > 7.05 ? "basic solution" : "neutral solution";
    let more = "H⁺ and OH⁻ ions are present in equal amounts.";
    const ratio = Math.round(Math.pow(10, Math.abs(d)));
    if (d > 0.05) more = "About " + fmt(ratio) + " times more H⁺ ions than in pure water.";
    else if (d < -0.05) more = "About " + fmt(ratio) + " times fewer H⁺ ions (and more OH⁻) than in pure water.";
    $("ph-read").innerHTML = "<b>" + kind + "</b><br>" + more;
  }
  function stopNeu() { if (neuTimer) { clearInterval(neuTimer); neuTimer = null; } $("ph-drop").setAttribute("opacity", 0); $("ph-drop").classList.remove("drip"); }
  function neutralize() {
    stopNeu();
    const out = $("neu-read");
    if (Math.abs(phVal - 7) < 0.15) { out.textContent = "The solution is already neutral. Move the slider to an acid or a base."; return; }
    const acid = phVal < 7;
    const drop = $("ph-drop");
    drop.setAttribute("fill", acid ? "#2563eb" : "#e11d48");
    if (!reduce) { drop.setAttribute("opacity", 1); drop.classList.add("drip"); }
    out.innerHTML = acid ? "Adding a base (NaOH) drop by drop…<br><b>HCl + NaOH → NaCl + H₂O</b>" : "Adding an acid (HCl) drop by drop…<br><b>NaOH + HCl → NaCl + H₂O</b>";
    neuTimer = setInterval(() => {
      const step = reduce ? 0.5 : 0.1;
      const nv = acid ? Math.min(7, phVal + step) : Math.max(7, phVal - step);
      setPh(nv);
      if (Math.abs(nv - 7) < 0.001) {
        stopNeu();
        out.innerHTML = "<b>Neutralised! pH = 7.</b><br>H⁺ and OH⁻ have combined into water (H₂O), leaving the salt NaCl.";
      }
    }, reduce ? 150 : 90);
  }

  /* ---------- Врски ---------- */
  function player(svgId, btnId, readId, caps) {
    const svg = $(svgId), btn = $(btnId), out = $(readId);
    let timers = [];
    function set(i) { svg.setAttribute("data-step", i); out.innerHTML = caps[i]; }
    function reset() { timers.forEach(clearTimeout); timers = []; set(0); }
    btn.addEventListener("click", () => {
      reset();
      btn.textContent = "↺ Repeat";
      const t = reduce ? [0, 0] : [250, 2700];
      timers.push(setTimeout(() => set(1), t[0]));
      timers.push(setTimeout(() => set(2), t[1] + (reduce ? 0 : 0)));
    });
    set(0);
  }
  player("ion-svg", "ion-btn", "ion-read", [
    "Sodium (Na) has 1 electron in its outer shell and chlorine (Cl) has 7. Chlorine is just one short!",
    "Na gives its electron to Cl. Now Na is <b>Na⁺</b> (a cation) and Cl is <b>Cl⁻</b> (an anion).",
    "The opposite charges attract: Na⁺ and Cl⁻ are held together by an <b>ionic bond</b> – this is how table salt is formed, <b>NaCl</b>."
  ]);
  player("cov-svg", "cov-btn", "cov-read", [
    "Each hydrogen atom has 1 electron but would like to have 2 (like helium).",
    "Neither wants to give up its electron, so the atoms move closer to each other.",
    "They share one pair of electrons: each atom “counts” both electrons as its own. This is a <b>covalent bond</b>, the molecule <b>H₂</b>."
  ]);

  // Метална
  (function metal() {
    const svg = $("met-svg");
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
      const g = s("g", { transform: "translate(" + (62 + c * 56) + " " + (52 + r * 58) + ")" }, svg);
      s("circle", { r: 17, fill: "#fbbf24", stroke: "#d97706", "stroke-width": 1.5 }, g);
      const t = s("text", { "text-anchor": "middle", y: 5, "font-size": 14, "font-weight": 700, fill: "#2a1f2d" }, g);
      t.textContent = "+";
    }
    const arrow = s("text", { x: 200, y: 214, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#9a3412", opacity: 0 }, svg);
    arrow.textContent = "− electrons move towards + →";
    const els = [];
    for (let i = 0; i < 24; i++) {
      const c = s("circle", { r: 4.5, fill: "#2563eb" }, svg);
      els.push({ c, x: 20 + Math.random() * 360, y: 12 + Math.random() * 196, a: Math.random() * 6.28 });
    }
    let on = false;
    function tick() {
      els.forEach((e) => {
        e.a += (Math.random() - .5) * .8;
        e.x += Math.cos(e.a) * 1.3 + (on ? 1.6 : 0);
        e.y += Math.sin(e.a) * 1.3;
        if (e.x > 392) e.x = 8; if (e.x < 8) e.x = 392;
        if (e.y < 8) e.y = 8; if (e.y > 212) e.y = 212;
        e.c.setAttribute("cx", e.x.toFixed(1)); e.c.setAttribute("cy", e.y.toFixed(1));
      });
      if (!reduce) requestAnimationFrame(tick);
    }
    tick();
    $("met-btn").addEventListener("click", function () {
      on = !on;
      this.textContent = on ? "⏹ Switch off voltage" : "🔋 Apply voltage";
      this.classList.toggle("on", on);
      arrow.setAttribute("opacity", on ? 1 : 0);
      $("met-read").innerHTML = on ? "Under an applied voltage the electrons move in the same direction: this is an <b>electric current</b>. That is why metals conduct it." : "The electrons move freely among the metal ions.";
      if (reduce) tick();
    });
  })();

  /* ---------- Периоден систем ---------- */
  const EL = [
    [1, "H", "Hydrogen"], [2, "He", "Helium"], [3, "Li", "Lithium"], [4, "Be", "Beryllium"], [5, "B", "Boron"], [6, "C", "Carbon"],
    [7, "N", "Nitrogen"], [8, "O", "Oxygen"], [9, "F", "Fluorine"], [10, "Ne", "Neon"], [11, "Na", "Sodium"], [12, "Mg", "Magnesium"],
    [13, "Al", "Aluminium"], [14, "Si", "Silicon"], [15, "P", "Phosphorus"], [16, "S", "Sulfur"], [17, "Cl", "Chlorine"], [18, "Ar", "Argon"],
    [19, "K", "Potassium"], [20, "Ca", "Calcium"], [21, "Sc", "Scandium"], [22, "Ti", "Titanium"], [23, "V", "Vanadium"], [24, "Cr", "Chromium"],
    [25, "Mn", "Manganese"], [26, "Fe", "Iron"], [27, "Co", "Cobalt"], [28, "Ni", "Nickel"], [29, "Cu", "Copper"], [30, "Zn", "Zinc"],
    [31, "Ga", "Gallium"], [32, "Ge", "Germanium"], [33, "As", "Arsenic"], [34, "Se", "Selenium"], [35, "Br", "Bromine"], [36, "Kr", "Krypton"]
  ];
  const CAT = {
    alk: ["Alkali metals", "c-alk"], ear: ["Alkaline earth metals", "c-ear"], tr: ["Transition elements", "c-tr"], met: ["Other metals", "c-met"],
    semi: ["Metalloids", "c-semi"], non: ["Non-metals", "c-non"], hal: ["Halogens", "c-hal"], nob: ["Noble gases", "c-nob"]
  };
  function catOf(z) {
    if ([3, 11, 19].includes(z)) return "alk";
    if ([4, 12, 20].includes(z)) return "ear";
    if (z >= 21 && z <= 30) return "tr";
    if ([13, 31].includes(z)) return "met";
    if ([5, 14, 32, 33].includes(z)) return "semi";
    if ([9, 17, 35].includes(z)) return "hal";
    if ([2, 10, 18, 36].includes(z)) return "nob";
    return "non";
  }
  // позиции: [периода, група]
  const POS = {};
  EL.forEach((e) => {
    const z = e[0];
    let per, grp;
    if (z <= 2) { per = 1; grp = z === 1 ? 1 : 18; }
    else if (z <= 18) { per = z <= 10 ? 2 : 3; const k = z - (z <= 10 ? 2 : 10); grp = k <= 2 ? k : k + 10; }
    else { per = 4; grp = z - 18; }
    POS[z] = [per, grp];
  });
  function valence(z) {
    const g = POS[z][1];
    if (g >= 3 && g <= 12) return "variable (transition element)";
    if (z === 2) return 2;
    return g <= 2 ? g : g - 10;
  }
  let ptSel = 0, ptFilter = "all";
  const ptBtn = {};
  function buildPt() {
    const grid = $("pt");
    for (let per = 1; per <= 4; per++) {
      for (let g = 1; g <= 18; g++) {
        const z = Object.keys(POS).find((k) => POS[k][0] === per && POS[k][1] === g);
        if (!z) { grid.appendChild(h("div", { class: "gap" })); continue; }
        const e = EL[z - 1];
        const b = h("button", { class: CAT[catOf(+z)][1], text: e[1], title: e[2], "aria-label": e[2] + ", " + e[1] });
        b.addEventListener("click", () => selEl(+z));
        ptBtn[z] = b;
        grid.appendChild(b);
      }
    }
    const leg = $("pt-leg");
    Object.keys(CAT).forEach((k) => leg.appendChild(h("span", { html: '<i class="' + CAT[k][1] + '"></i>' + CAT[k][0] })));
    const fb = $("pt-filters");
    const filters = [["all", "All"], ["g1", "Group 1"], ["g2", "Group 2"], ["g17", "Group 17"], ["g18", "Group 18"], ["p2", "Period 2"], ["p3", "Period 3"], ["tr", "Transition"]];
    filters.forEach((f) => {
      const b = h("button", { class: "t-btn" + (f[0] === "all" ? " on" : ""), text: f[1] });
      b.addEventListener("click", () => {
        ptFilter = f[0];
        Array.from(fb.children).forEach((x) => x.classList.toggle("on", x === b));
        applyFilter();
      });
      fb.appendChild(b);
    });
    selEl(11);
  }
  function inFilter(z) {
    const f = ptFilter, p = POS[z];
    if (f === "all") return true;
    if (f === "tr") return catOf(z) === "tr";
    if (f[0] === "g") return p[1] === +f.slice(1);
    return p[0] === +f.slice(1);
  }
  function applyFilter() { Object.keys(ptBtn).forEach((z) => ptBtn[z].classList.toggle("dim", !inFilter(+z))); }
  function selEl(z) {
    if (ptSel) ptBtn[ptSel].classList.remove("sel");
    ptSel = z; ptBtn[z].classList.add("sel");
    const e = EL[z - 1], c = CAT[catOf(z)];
    $("el-card").innerHTML = "";
    $("el-card").appendChild(h("div", { class: "el-big " + c[1], html: "<small>" + z + "</small><span>" + e[1] + "</span>" }));
    $("el-card").appendChild(h("div", { class: "el-info", html: "<b>" + e[2] + "</b><br>" + c[0] + "<br>Group " + POS[z][1] + " · Period " + POS[z][0] + "<br>Valence electrons: " + valence(z) }));
  }

  /* ---------- Мини квизови ---------- */
  const QUIZ = {
    atom: [
      ["Which particle determines which element it is?", ["Protons", "Neutrons", "Electrons"], 0, "The number of protons is the atomic number Z: each element has its own."],
      ["A sodium atom has 11 protons. How many electrons does the neutral atom have?", ["1", "11", "23"], 1, "In a neutral atom the number of electrons equals the number of protons."],
      ["What happens when Na becomes Na⁺?", ["It gains an electron", "It loses an electron", "It loses a proton"], 1, "A positive ion forms when an atom gives away an electron."],
      ["Atoms of the same element with different numbers of neutrons are…", ["Ions", "Isotopes", "Molecules"], 1, "Isotopes have the same number of protons but different numbers of neutrons."]
    ],
    kiselini: [
      ["A solution with pH 3 is…", ["acidic", "basic", "neutral"], 0, "A pH below 7 means an acidic solution."],
      ["How many times more H⁺ ions does a solution of pH 3 have than one of pH 4?", ["2 times", "10 times", "100 times"], 1, "The pH scale is logarithmic: each unit is a factor of 10."],
      ["In a basic solution phenolphthalein becomes…", ["pink", "yellow", "stays colourless"], 0, "In a base phenolphthalein is pink; in acidic and neutral media it is colourless."],
      ["What is formed in the reaction HCl + NaOH?", ["NaCl + H₂O", "NaH + ClOH", "Na + HCl"], 0, "Neutralisation: acid + base → salt + water."]
    ],
    vrski: [
      ["What kind of bond is found in sodium chloride (NaCl)?", ["Covalent", "Ionic", "Metallic"], 1, "A metal (Na) gives an electron to a non-metal (Cl): an ionic bond."],
      ["What happens in a covalent bond?", ["The atoms share a pair of electrons", "One atom gives away an electron", "The electrons are free in a “sea”"], 0, "Covalent bond = shared electron pairs."],
      ["Why are metals good conductors of electricity?", ["They have many neutrons", "They have free electrons", "They are ionic compounds"], 1, "The electrons move freely among the cations."],
      ["Which atom gains an electron most readily?", ["Chlorine", "Sodium", "Neon"], 0, "Chlorine has 7 valence electrons and is one short."]
    ],
    periodenSistem: [
      ["How many groups (columns) does the periodic table have?", ["7", "18", "8"], 1, "There are 18 groups and 7 periods."],
      ["What do elements in the same group have in common?", ["The same number of valence electrons", "The same mass", "The same number of neutrons"], 0, "That is why they have similar chemical properties."],
      ["Which elements are noble gases?", ["Helium, neon, argon", "Lithium, sodium, potassium", "Fluorine, chlorine, bromine"], 0, "The noble gases are in group 18 and have a full outer shell."],
      ["Which group is potassium (K) in?", ["1", "2", "17"], 0, "Potassium is an alkali metal, group 1."]
    ]
  };
  document.querySelectorAll(".mq").forEach((box) => {
    const qs = QUIZ[box.dataset.quiz];
    let i = 0, score = 0;
    function render() {
      box.innerHTML = "";
      if (i >= qs.length) {
        box.appendChild(h("h4", { text: "Mini quiz – result" }));
        box.appendChild(h("p", { class: "q", text: score + " out of " + qs.length + (score === qs.length ? " – excellent! 🎉" : " – try again!") }));
        const b = h("button", { class: "t-btn", text: "↺ Repeat" });
        b.addEventListener("click", () => { i = 0; score = 0; render(); });
        box.appendChild(b);
        return;
      }
      const q = qs[i];
      box.appendChild(h("h4", { text: "Mini quiz · " + (i + 1) + "/" + qs.length }));
      box.appendChild(h("p", { class: "q", text: q[0] }));
      const opts = h("div", { class: "opts" });
      const why = h("p", { class: "why" });
      const nxt = h("button", { class: "t-btn nxt", text: i + 1 < qs.length ? "Next →" : "Result →", hidden: "" });
      q[1].forEach((t, k) => {
        const b = h("button", { class: "opt", text: t });
        b.addEventListener("click", () => {
          Array.from(opts.children).forEach((o, j) => { o.disabled = true; if (j === q[2]) o.classList.add("good"); });
          if (k === q[2]) score++; else b.classList.add("bad");
          why.textContent = (k === q[2] ? "✔ Correct! " : "✘ Incorrect. ") + q[3];
          nxt.hidden = false;
        });
        opts.appendChild(b);
      });
      nxt.addEventListener("click", () => { i++; render(); });
      box.appendChild(opts); box.appendChild(why); box.appendChild(nxt);
    }
    render();
  });

  /* ---------- Старт ---------- */
  buildAtomCtl(); buildPresets(); drawAtom();
  buildPh(); buildPt();
  showTab(location.hash.slice(1) || "atom", false);
})();
