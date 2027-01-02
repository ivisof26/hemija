(function () {
  const Q = typeof TEST_QUESTIONS !== "undefined" ? TEST_QUESTIONS : QA_QUESTIONS;
  const pts = q => q.points || 1;
  const MAX = Q.reduce((s, q) => s + pts(q), 0);
  const stage = document.getElementById("qa-stage"), counter = document.getElementById("qa-counter");
  const scoreLabel = document.getElementById("qa-score"), bar = document.getElementById("qa-bar"), quizBox = document.getElementById("qa-quiz");
  let items = [], submitted = false, total = 0, warned = false, submitNote, submitBtn, submitRow;
  const btn = (t, c) => { const b = G.el("button", c, t); b.type = "button"; return b; };
  const fmt = n => String(Math.round(n * 10) / 10).replace(".", ",");
  const sticky = document.getElementById("qa-sticky");
  function placeSticky() { const h = document.querySelector(".site-header"); if (sticky && h) sticky.style.top = h.offsetHeight + "px"; }
  window.addEventListener("resize", placeSticky); placeSticky();

  function meta() {
    const done = items.filter(i => i.answered()).length;
    counter.textContent = `Одговорени: ${done} од ${Q.length}`;
    scoreLabel.textContent = submitted ? `Поени: ${fmt(total)}` : "";
    bar.style.width = `${((submitted ? Q.length : done) / Q.length) * 100}%`;
    if (submitNote && !submitted) { warned = false; submitNote.textContent = done < Q.length ? `Неодговорени: ${Q.length - done}` : "Сè е одговорено."; }
  }

  const SUB = "₀₁₂₃₄₅₆₇₈₉", SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", UN = {};
  const toSub = c => (/\d/.test(c) ? SUB[+c] : c);
  const toSup = c => (/\d/.test(c) ? SUP[+c] : c === "+" ? "⁺" : /[-‒−]/.test(c) ? "⁻" : c);
  [...SUB].forEach((c, i) => (UN[c] = String(i))); [...SUP].forEach((c, i) => (UN[c] = String(i))); UN["⁺"] = "+"; UN["⁻"] = "-";
  const plain = s => Array.from(s).map(c => UN[c] ?? c).join("").replace(/[\s\u00a0]/g, "").replace(/[‒−–—]/g, "-");
  const judge = (val, exp) => (plain(val) !== plain(exp) ? "bad" : val.replace(/[\s\u00a0]/g, "").replace(/[‒−–—-]/g, "⁻") === exp.replace(/[\s\u00a0]/g, "") ? "ok" : "fmt");
  const mark = (el, r) => { el.classList.remove("ok", "bad", "fmt"); el.classList.add(r); if (r === "fmt") el.title = "Формулата е точна, провери ги индексите и степените."; };

  function editor(onChange) {
    let mode = "n";
    const tools = G.el("div", "qa-tools");
    tools.appendChild(G.el("span", "qa-tools-label", "Пишување:"));
    const modes = ["n", "sub", "sup"];
    const btns = [["Aa Нормално"], ["x₂ Индекс"], ["x² Степен"]].map(([t], k) => {
      const b = btn(t, "btn ghost" + (k === 0 ? " active" : ""));
      b.addEventListener("pointerdown", e => e.preventDefault());
      b.addEventListener("click", () => { mode = modes[k]; btns.forEach((x, j) => x.classList.toggle("active", j === k)); });
      tools.appendChild(b); return b;
    });
    tools.appendChild(G.el("span", "qa-tools-hint", "Кликни на линија и пиши. Избери Индекс или Степен пред да ги внесеш цифрите (на пример PO₄³⁻)."));
    function field(cls) {
      const i = G.el("input", "qa-fill " + (cls || ""));
      i.type = "text"; i.autocomplete = "off"; i.spellcheck = false; i.setAttribute("autocapitalize", "off");
      i.addEventListener("input", e => {
        if (e.data && mode !== "n" && /^insert/.test(e.inputType)) {
          const conv = [...e.data].map(mode === "sub" ? toSub : toSup).join("");
          if (conv !== e.data) { const pos = i.selectionStart, start = pos - e.data.length; i.value = i.value.slice(0, start) + conv + i.value.slice(pos); i.setSelectionRange(start + conv.length, start + conv.length); }
        }
        onChange();
      });
      return i;
    }
    return { tools, field };
  }

  function answerBox(q) {
    const ans = G.el("div", "explain qa-answer");
    ans.append(G.el("strong", "", q.expl ? "Објаснување" : "Точен одговор"), G.el("div", "qa-answer-text", q.expl || q.answer));
    if (q.imgAnswer) { const im = G.el("img", "qa-img"); im.src = q.imgAnswer; im.alt = "Шема со одговорите"; ans.appendChild(im); }
    return ans;
  }

  function mc(q, onChange) {
    const box = G.el("div", "options"); let picked = -1;
    const btns = q.options.map((t, i) => {
      const b = G.el("button", "option", t); b.type = "button";
      b.addEventListener("click", () => { if (submitted) return; picked = i; btns.forEach((x, j) => x.classList.toggle("picked", j === i)); onChange(); });
      box.appendChild(b); return b;
    });
    return {
      nodes: [box], answered: () => picked >= 0,
      grade() {
        btns.forEach(b => { b.disabled = true; b.classList.remove("picked"); });
        if (picked === q.answer) btns[picked].classList.add("correct");
        else { if (picked >= 0) btns[picked].classList.add("wrong"); btns[q.answer].classList.add("correct"); }
        return { got: picked === q.answer ? 1 : 0, total: 1 };
      }
    };
  }

  function scheme(q, onChange) {
    const D = QA_SCHEME, ed = editor(onChange), nodes = [ed.tools], all = [];
    nodes.push(G.el("p", "qa-q qa-part", "А) Кои јони ги содржи растворот?"));
    const ionRow = G.el("div", "qa-ions");
    const ionFields = D.ions.map(ion => { const w = G.el("label", "qa-ion"), f = ed.field("inline"); w.append(G.el("span", "", ion.label + " ="), f); ionRow.appendChild(w); all.push(f); return f; });
    nodes.push(ionRow, G.el("p", "qa-q qa-part", "Б) На празните линии во шемата запиши ги формулите на формираните талози."));
    const scroll = G.el("div", "qa-scheme-scroll"), box = G.el("div", "qa-scheme");
    box.style.aspectRatio = `${D.w} / ${D.h}`;
    let s = `<svg class="qa-svg" viewBox="0 0 ${D.w} ${D.h}" aria-hidden="true"><defs><marker id="qa-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0L10 5L0 10z" fill="#222"/></marker></defs>`;
    D.boxes.forEach(b => { s += `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="${b.g ? "#e6e6e6" : "#fff"}" stroke="#222" stroke-width="2"/>`; b.t.forEach((line, i) => { s += `<text x="${b.x + b.w / 2}" y="${b.y + b.h / 2 + (i - (b.t.length - 1) / 2) * 32 + 9}" text-anchor="middle">${line}</text>`; }); });
    D.arrows.forEach(a => { s += `<path d="${a.d}" fill="none" stroke="#222" stroke-width="2"${a.head ? ' marker-end="url(#qa-ah)"' : ""}/>`; });
    D.labels.forEach(l => { s += `<text x="${l.x}" y="${l.y}" text-anchor="${l.a || "middle"}">${l.t}</text>`; });
    box.innerHTML = s + "</svg>";
    const blankFields = D.blanks.map(b => { const f = ed.field(); f.style.cssText = `left:${(b.x / D.w) * 100}%;top:${(b.y / D.h) * 100}%;width:${(b.w / D.w) * 100}%;height:${(b.h / D.h) * 100}%`; f.setAttribute("aria-label", "Формула на талог"); box.appendChild(f); all.push(f); return f; });
    scroll.appendChild(box); nodes.push(scroll);
    box.style.setProperty("--s", 0.6);
    if (window.ResizeObserver) new ResizeObserver(() => box.style.setProperty("--s", box.clientWidth / D.w)).observe(box);
    nodes.push(G.el("p", "qa-q qa-part", "В) Дали следното тврдење е точно: A1 во почетниот раствор може да биде SO₄²⁻."));
    const yn = G.el("div", "qa-yn"); let pick = null;
    const ynBtns = ["ДА", "НЕ"].map(t => { const b = btn(t, "btn ghost"); b.addEventListener("click", () => { if (submitted) return; pick = t; ynBtns.forEach(x => x.classList.toggle("active", x === b)); onChange(); }); yn.appendChild(b); return b; });
    nodes.push(yn);
    return {
      nodes, answered: () => pick !== null || all.some(f => f.value.trim()),
      grade() {
        let got = 0; all.forEach(f => (f.disabled = true)); ynBtns.forEach(b => (b.disabled = true));
        ionFields.forEach((f, i) => { const r = judge(f.value, D.ions[i].a); mark(f, r); if (r !== "bad") got++; });
        const pairs = {}; D.blanks.forEach((b, i) => { if (b.pair) (pairs[b.pair] = pairs[b.pair] || []).push(i); });
        D.blanks.forEach((b, i) => {
          const f = blankFields[i]; let r = judge(f.value, b.a);
          if (r === "bad" && b.pair) { const other = pairs[b.pair].find(j => j !== i); if (plain(f.value) === plain(D.blanks[other].a) && plain(blankFields[other].value) === plain(b.a)) r = judge(f.value, D.blanks[other].a); }
          mark(f, r); if (r !== "bad") got++;
        });
        ynBtns.forEach(x => { if (x.textContent === D.yesno) x.classList.add("good-pick"); else if (x.classList.contains("active")) x.classList.add("bad-pick"); });
        if (pick === D.yesno) got++;
        return { got, total: D.ions.length + D.blanks.length + 1 };
      }
    };
  }

  function dnd(q, onChange) {
    let locked = false, sel = null;
    const chips = [], pool = G.el("div", "dz-body dz-pool"), groups = G.el("div", "dnd-groups"), bodies = [pool], groupBodies = {};
    const zoneAt = (x, y) => { const el = document.elementsFromPoint(x, y).find(e => e.classList && e.classList.contains("dz-body")); return el && bodies.includes(el) ? el : null; };
    function makeChip(label) {
      const c = G.el("div", "chip", label); c.dataset.ion = label;
      c.addEventListener("pointerdown", e => {
        if (locked || e.button > 0) return; e.preventDefault(); c.setPointerCapture(e.pointerId);
        const r = c.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ox = sx - r.left, oy = sy - r.top;
        let moved = false, ghost = null, over = null;
        const clearOver = () => over && over.classList.remove("over");
        c.onpointermove = ev => {
          if (!moved && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
          if (!moved) { moved = true; ghost = c.cloneNode(true); ghost.classList.add("ghost"); document.body.appendChild(ghost); c.classList.add("dragging"); }
          ghost.style.left = ev.clientX - ox + "px"; ghost.style.top = ev.clientY - oy + "px";
          const z = zoneAt(ev.clientX, ev.clientY); if (z !== over) { clearOver(); over = z; if (z) z.classList.add("over"); }
        };
        const end = ev => {
          c.onpointermove = c.onpointerup = c.onpointercancel = null; clearOver(); if (ghost) ghost.remove(); c.classList.remove("dragging");
          if (moved) { const z = zoneAt(ev.clientX, ev.clientY); if (z) z.appendChild(c); if (sel) { sel.classList.remove("sel"); sel = null; } onChange(); }
          else if (sel === c) { c.classList.remove("sel"); sel = null; } else { if (sel) sel.classList.remove("sel"); sel = c; c.classList.add("sel"); }
        };
        c.onpointerup = end; c.onpointercancel = end;
      });
      chips.push(c); return c;
    }
    G.shuffle(q.ions).forEach(l => pool.appendChild(makeChip(l)));
    q.groups.forEach(([name]) => {
      const g = G.el("div", "dz-group"), body = G.el("div", "dz-body");
      body.dataset.group = name; groupBodies[name] = body; g.append(G.el("h4", "", name), body); groups.appendChild(g); bodies.push(body);
    });
    bodies.forEach(b => b.addEventListener("click", e => { if (locked || !sel || e.target.closest(".chip")) return; b.appendChild(sel); sel.classList.remove("sel"); sel = null; onChange(); }));
    const h2s = G.el("div", "dz-body h2s-row");
    const togs = !q.h2s ? [] : q.ions.map(l => { const t = G.el("button", "chip tog", l); t.type = "button"; t.addEventListener("click", () => { if (!locked) { t.classList.toggle("on"); onChange(); } }); h2s.appendChild(t); return t; });
    return {
      nodes: [G.el("p", "qa-q qa-part", q.poolLabel || "Катјони (повлечи ги во групите, или кликни на катјон па на група):"), pool, groups, ...(q.h2s ? [G.el("p", "qa-q qa-part", "Од нив со H₂S(aq) во кисела средина ќе се исталожат (кликни за да избереш):"), h2s] : [])],
      answered: () => chips.some(c => c.parentElement !== pool) || togs.some(t => t.classList.contains("on")),
      grade() {
        locked = true; if (sel) sel.classList.remove("sel");
        let got = 0; const where = {}; q.groups.forEach(([name, ions]) => ions.forEach(i => (where[i] = (where[i] || []).concat(name))));
        chips.forEach(c => {
          const targets = where[c.dataset.ion] || [], target = targets[0], ok = targets.includes(c.parentElement.dataset.group);
          c.classList.remove("ok", "bad");
          if (target && groupBodies[target] && !ok) { groupBodies[target].appendChild(c); c.title = "Точна група: " + targets.join(" или "); }
          c.classList.add("ok"); if (ok) got++;
        });
        let hits = 0, fp = 0;
        togs.forEach(t => {
          const should = (q.h2s || []).includes(t.textContent), on = t.classList.contains("on");
          t.classList.remove("ok", "bad", "missing");
          if (on && should) { hits++; t.classList.add("ok"); }
          else if (on) { fp++; t.classList.add("bad"); }
          else if (should) { t.classList.add("on", "ok"); }
        });
        return { got: got + Math.max(0, hits - fp), total: q.ions.length + (q.h2s ? q.h2s.length : 0) };
      }
    };
  }

  function fill(q, onChange) {
    const ed = editor(onChange), nodes = [ed.tools];
    const fields = q.parts.map(p => { nodes.push(G.el("p", "qa-q qa-part", p.text)); const row = G.el("label", "qa-ion qa-ion-wide"), f = ed.field("inline"); row.append(G.el("span", "", p.label), f); nodes.push(row); return f; });
    return {
      nodes, answered: () => fields.some(f => f.value.trim()),
      grade() {
        let got = 0;
        fields.forEach((f, i) => { f.disabled = true; const r = judge(f.value, q.parts[i].a); if (r === "bad") f.value = q.parts[i].a; mark(f, r === "bad" ? "ok" : r); if (r !== "bad") got++; });
        return { got, total: q.parts.length };
      }
    };
  }

  function multi(q, onChange) {
    const sel = new Set(), box = G.el("div", "options");
    const btns = q.options.map((t, i) => { const b = G.el("button", "option multi", t); b.type = "button"; b.addEventListener("click", () => { if (submitted) return; if (sel.has(i)) sel.delete(i); else sel.add(i); b.classList.toggle("picked", sel.has(i)); onChange(); }); box.appendChild(b); return b; });
    return {
      nodes: [G.el("p", "qa-hint", "Означи ги сите точни одговори."), box], answered: () => sel.size > 0,
      grade() {
        let hits = 0, wrong = 0;
        btns.forEach((b, i) => { b.disabled = true; b.classList.remove("picked"); const should = q.answers.includes(i), on = sel.has(i); if (should && on) { hits++; b.classList.add("correct"); } else if (on) { wrong++; b.classList.add("wrong"); } else if (should) b.classList.add("missed"); });
        return { got: Math.max(0, hits - wrong), total: q.answers.length };
      }
    };
  }

  function fallbackFromField(f) {
    if (f.sol) return f.sol;
    const raw = ((f.accept || [])[0] || "").split("|")[0].trim();
    return raw ? raw.charAt(0).toUpperCase() + raw.slice(1) : "";
  }
  function parseNumberedAnswer(str, idx) {
    if (!str) return "";
    const m = str.match(new RegExp("(?:^|[.;]\\s*)" + idx + "\\s*[—–-]\\s*([^.;]+)", "u"));
    return m ? m[1].trim() : "";
  }

  function text(q, onChange) {
    const norm = v => v.toLowerCase().replace(/[„“”"'.,;:!?()]/g, " ").replace(/\s+/g, " ").trim();
    const nodes = [], ppeSample = ["Заштитни очила", "Лабораториски мантил", "Заштитни ракавици", "Заштитни обувки"];
    const fields = q.fields.map((f, idx) => {
      const row = G.el("label", "qa-ion qa-ion-wide"), inp = G.el("input", "qa-fill inline qa-wide");
      inp.type = "text"; inp.autocomplete = "off"; inp.spellcheck = false; inp.addEventListener("input", onChange);
      row.append(G.el("span", "", f.label || "Одговор:"), inp); nodes.push(row); return { inp, f, idx };
    });
    return {
      nodes, answered: () => fields.some(({ inp }) => inp.value.trim()),
      grade() {
        let got = 0;
        fields.forEach(({ inp, f, idx }) => {
          inp.disabled = true;
          const ok = f.accept.some(p => new RegExp(p, "i").test(norm(inp.value)));
          if (ok) { inp.classList.remove("bad"); inp.classList.add("ok"); got++; }
          else {
            let sol = f.sol || parseNumberedAnswer(q.answer, idx + 1) || (q.n === 19 ? ppeSample[idx] : "") || (q.fields.length === 1 ? q.answer : "") || fallbackFromField(f);
            inp.value = sol; inp.classList.remove("bad"); inp.classList.add("ok");
          }
        });
        return { got, total: fields.length };
      }
    };
  }

  function textrows(q, onChange) {
    const norm = v => v.toLowerCase().replace(/[„“”"'.,;:!?()\/]/g, " ").replace(/\s+/g, " ").trim();
    const nodes = [], fields = [];
    q.rows.forEach((r, i) => {
      const row = G.el("div", "qa-signrow");
      row.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:8px 0;border-bottom:1px solid #eee0d4";
      const num = G.el("strong", "", String(i + 1) + "."); num.style.cssText = "min-width:22px;color:#2d1b4e";
      const im = G.el("img", "qa-sign-img"); im.src = r.img; im.alt = "Знак " + (i + 1); im.style.cssText = "height:76px;width:110px;object-fit:contain;flex:none";
      row.append(num, im);
      const seg = parseNumberedAnswer(q.answer, i + 1), cIdx = seg.indexOf(":");
      const segG = cIdx >= 0 ? seg.slice(0, cIdx).trim() : "", segM = cIdx >= 0 ? seg.slice(cIdx + 1).trim() : "";
      r.fields.forEach((f, fIdx) => {
        const inp = G.el("input", "qa-fill inline");
        inp.type = "text"; inp.autocomplete = "off"; inp.spellcheck = false;
        inp.placeholder = f.label; inp.setAttribute("aria-label", "Знак " + (i + 1) + " – " + f.label.toLowerCase());
        inp.style.cssText = "flex:1 1 150px;min-width:130px"; inp.addEventListener("input", onChange); row.appendChild(inp);
        const sol = f.sol || (fIdx === 0 && segG ? segG : fIdx === 1 && segM ? segM : fallbackFromField(f));
        fields.push({ inp, f, sol });
      });
      nodes.push(row);
    });
    return {
      nodes, answered: () => fields.some(({ inp }) => inp.value.trim()),
      grade() {
        let got = 0;
        fields.forEach(({ inp, f, sol }) => {
          inp.disabled = true;
          const ok = f.accept.some(p => new RegExp(p, "i").test(norm(inp.value)));
          if (ok) { inp.classList.remove("bad"); inp.classList.add("ok"); got++; }
          else { inp.value = sol; inp.classList.remove("bad"); inp.classList.add("ok"); }
        });
        return { got, total: fields.length };
      }
    };
  }

  // бројчени одговори (прима запирка или точка, со толеранција)
  function num(q, onChange) {
    const nodes = [G.el("p", "qa-hint", "Внеси само броеви (запирка или точка).")];
    const num0 = s => Number(String(s).trim().replace(",", ".") || NaN);
    // графикон на диференцијалната крива (ΔpH/ΔV наспроти средна вредност на волуменот)
    let plot = null;
    if (q.plot) {
      const n = q.plot.n, st = q.plot.step || 0.1;
      const xs = q.parts.slice(0, n).map(p => { const m = /V = ([\d,\.]+)/.exec(p.label); return m ? num0(m[1]) - st / 2 : NaN; });
      const ys = q.parts.slice(0, n).map(p => p.v);
      const zp = q.parts.find(p => /^V\(З\.Т\.Т\./.test(p.label));
      const ymax = Math.ceil(Math.max(...ys) / 5) * 5, x0 = xs[0] - st, x1 = xs[n - 1] + st;
      const W = 520, H = 250, L = 52, R = 14, T = 14, B = 46;
      const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => T + (1 - y / ymax) * (H - T - B);
      const fmt = v => String(Math.round(v * 100) / 100).replace(".", ",");
      const NS = "http://www.w3.org/2000/svg";
      const mk = (tag, a, t) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (t !== undefined) e.textContent = t; return e; };
      const svg = mk("svg", { viewBox: `0 0 ${W} ${H}`, class: "qa-plot", role: "img", "aria-label": "Диференцијална крива" });
      svg.style.cssText = "width:100%;max-width:560px;height:auto;background:#fff;border:1px solid #e5e7eb;border-radius:10px";
      svg.appendChild(mk("rect", { x: 0, y: 0, width: W, height: H, fill: "#fff" }));
      for (let y = 0; y <= ymax; y += 5) { svg.appendChild(mk("line", { x1: L, x2: W - R, y1: Y(y), y2: Y(y), stroke: "#e5e7eb" })); svg.appendChild(mk("text", { x: L - 6, y: Y(y) + 4, "text-anchor": "end", "font-size": 12, fill: "#555" }, y)); }
      for (let x = Math.ceil(x0 * 10 - 1e-6) / 10; x <= x1 + 1e-6; x += 0.1) { svg.appendChild(mk("line", { x1: X(x), x2: X(x), y1: T, y2: H - B, stroke: "#eee" })); svg.appendChild(mk("text", { x: X(x), y: H - B + 16, "text-anchor": "middle", "font-size": 12, fill: "#555" }, fmt(x))); }
      svg.appendChild(mk("rect", { x: L, y: T, width: W - L - R, height: H - T - B, fill: "none", stroke: "#444" }));
      svg.appendChild(mk("text", { x: (L + W - R) / 2, y: H - 8, "text-anchor": "middle", "font-size": 13, fill: "#222" }, "средна вредност на V(NaOH) / cm³"));
      svg.appendChild(mk("text", { x: 14, y: (T + H - B) / 2, "text-anchor": "middle", "font-size": 13, fill: "#222", transform: `rotate(-90 14 ${(T + H - B) / 2})` }, "ΔpH/ΔV"));
      const layer = mk("g", {}), extra = mk("g", {});
      svg.append(layer, extra);
      const wrap = G.el("div", "qa-plot-wrap");
      wrap.appendChild(G.el("p", "qa-hint", "Графиконот се црта од вредностите што ги внесуваш (на средината на секој интервал)."));
      wrap.appendChild(svg);
      plot = { wrap, xs, ys, layer, extra, zp, X, Y, mk, ymax };
    }
    const redraw = () => {
      if (!plot) return; plot.layer.textContent = "";
      const pts = [];
      fields.slice(0, q.plot.n).forEach((f, i) => { const v = num0(f.value); if (isFinite(v)) pts.push([plot.xs[i], Math.min(Math.max(v, 0), plot.ymax)]); });
      if (pts.length > 1) plot.layer.appendChild(plot.mk("polyline", { points: pts.map(p => plot.X(p[0]) + "," + plot.Y(p[1])).join(" "), fill: "none", stroke: "#c00000", "stroke-width": 2 }));
      pts.forEach(p => plot.layer.appendChild(plot.mk("circle", { cx: plot.X(p[0]), cy: plot.Y(p[1]), r: 4.5, fill: "#c00000" })));
    };
    const fields = q.parts.map((p, i) => { const row = G.el("label", "qa-ion qa-ion-wide"), f = G.el("input", "qa-fill inline"); f.type = "text"; f.inputMode = "decimal"; f.autocomplete = "off"; f.addEventListener("input", () => { redraw(); onChange(); }); row.append(G.el("span", "", p.label), f); nodes.push(row); if (plot && i === q.plot.n - 1) nodes.push(plot.wrap); return f; });
    return {
      nodes, answered: () => fields.some(f => f.value.trim()),
      grade() {
        let got = 0;
        fields.forEach((f, i) => { f.disabled = true; const p = q.parts[i], v = num0(f.value), ok = Math.abs(v - p.v) <= p.tol + 1e-9; mark(f, ok ? "ok" : "bad"); if (ok) got++; });
        if (plot) {
          // точната крива (зелено) и З.Т.Т. (испрекината линија)
          plot.xs.forEach((x, i) => plot.extra.appendChild(plot.mk("circle", { cx: plot.X(x), cy: plot.Y(plot.ys[i]), r: 6, fill: "none", stroke: "#15803d", "stroke-width": 2 })));
          if (plot.zp) {
            plot.extra.appendChild(plot.mk("line", { x1: plot.X(plot.zp.v), x2: plot.X(plot.zp.v), y1: plot.Y(0), y2: plot.Y(plot.ymax), stroke: "#15803d", "stroke-dasharray": "5 4", "stroke-width": 1.6 }));
            plot.extra.appendChild(plot.mk("text", { x: plot.X(plot.zp.v) + 5, y: plot.Y(plot.ymax) + 14, "font-size": 12, fill: "#15803d" }, "З.Т.Т. = " + String(plot.zp.v).replace(".", ",") + " cm³"));
          }
        }
        return { got, total: q.parts.length };
      }
    };
  }

  // избор од паѓачко мени
  function pick(q, onChange) {
    const nodes = [];
    const fields = q.parts.map(p => { const row = G.el("label", "qa-ion qa-ion-wide"), s = G.el("select", "qa-fill inline"); ["—", ...q.choices].forEach((t, i) => { const o = G.el("option", "", t); o.value = i ? t : ""; s.appendChild(o); }); s.addEventListener("change", onChange); row.append(G.el("span", "", p.label), s); nodes.push(row); return s; });
    return {
      nodes, answered: () => fields.some(f => f.value),
      grade() {
        let got = 0;
        fields.forEach((f, i) => { f.disabled = true; const ok = f.value === q.parts[i].a; mark(f, ok ? "ok" : "bad"); if (ok) got++; });
        return { got, total: q.parts.length };
      }
    };
  }

  const builders = { mc, multi, text, textrows, scheme, dnd, fill, num, pick };

  function build() {
    submitted = false; total = 0; warned = false;
    items = Q.map(q => {
      const it = builders[q.type](q, meta); it.q = q;
      const el = G.el("section", "qa-item"), head = G.el("div", "qa-head");
      it.badge = G.el("span", "qa-badge"); head.append(G.el("span", "qa-num", `Прашање ${q.n}`), it.badge);
      el.append(head);
      if (q.data) el.appendChild(G.el("p", "qa-data", q.data));
      el.append(G.el("h3", "question qa-q", q.q));
      if (q.img) { const im = G.el("img", "qa-img qa-q-img"); im.src = q.img; im.alt = "Слика кон прашањето"; el.appendChild(im); }
      el.append(...it.nodes);
      if (typeof q.answer === "string" || q.expl) { it.ans = answerBox(q); el.appendChild(it.ans); }
      it.el = el; return it;
    });
    submitNote = G.el("span", "qa-result"); submitBtn = btn("Предај и провери", "btn primary"); submitBtn.addEventListener("click", submit);
    submitRow = G.el("div", "actions qa-grade"); submitRow.append(submitNote, submitBtn);
    stage.replaceChildren(...items.map(i => i.el), submitRow); meta();
  }

  function submit() {
    const left = items.filter(i => !i.answered()).length;
    if (left && !warned) { warned = true; submitNote.textContent = `Има ${left} неодговорени прашања. Кликни повторно за да предадеш.`; return; }
    if (window.QUIZ_GUARD && !window.QUIZ_GUARD()) return;
    submitted = true; total = 0; const missed = [];
    items.forEach(it => {
      // QUIZ_HIDE: решението се гледа само за целосно одговорено прашање
      const fields = [...it.el.querySelectorAll("input, select")];
      const complete = it.q.type === "mc" ? it.answered() : fields.every(f => f.value.trim());
      if (window.QUIZ_HIDE && it.q.type === "mc" && !complete) {
        it.el.querySelectorAll("button.option").forEach(b => (b.disabled = true));
        it.badge.textContent = "Без одговор"; it.badge.classList.add("bad"); missed.push(it); return;
      }
      const r = it.grade(), frac = r.got / r.total; total += frac * pts(it.q);
      it.badge.textContent = frac > 0.999 ? "✔ Точно" : r.total === 1 ? "✘ Погрешно" : `Точно: ${r.got} од ${r.total}`;
      it.badge.classList.add(frac > 0.999 ? "good" : "bad");
      if (it.ans && (complete || !window.QUIZ_HIDE)) it.ans.classList.add("show");
      if (frac <= 0.999) missed.push(it);
    });
    const pct = Math.round((total / MAX) * 100), [emoji, msg] = G.grade(pct), sum = G.el("div", "qa-summary");
    sum.append(G.el("p", "big", emoji), G.el("h3", "", `${fmt(total)} од ${MAX} поени (${pct}%)`), G.el("p", "", msg));
    if (missed.length) {
      const list = G.el("p", "qa-missed", "За повторување: ");
      missed.forEach((it, k) => {
        const a = G.el("button", "qa-jump", `прашање ${it.q.n}`); a.type = "button";
        a.addEventListener("click", () => it.el.scrollIntoView({ behavior: "smooth", block: "start" }));
        list.appendChild(a); if (k < missed.length - 1) list.appendChild(document.createTextNode(", "));
      });
      sum.appendChild(list);
    }
    stage.insertBefore(sum, stage.firstChild);
    if (window.QUIZ_DONE) window.QUIZ_DONE({ total: Math.round(total * 10) / 10, max: MAX, pct, missed: missed.map(i => i.q.n), box: sum });
    const again = btn("Обиди се пак", "btn primary");
    again.addEventListener("click", () => { build(); quizBox.scrollIntoView({ behavior: "smooth", block: "start" }); });
    submitRow.replaceChildren(again); meta(); sum.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  build();
})();
