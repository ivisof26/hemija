// Игра „Лабораториско бегство“
(function () {
  const root = document.getElementById("beg-root");
  if (!root) return;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  const mix = a => [...a].sort(() => Math.random() - .5);
  // задачи со понудени одговори: [прашање, точен, погрешни...]
  const SAFE = [
    ["Како се разредува концентрирана сулфурна киселина?", "Киселината полека се додава во водата", "Водата брзо се додава во киселината", "Редоследот не е важен"],
    ["Киселина ти прсна на кожата. Што правиш прво?", "Долго плакнам со многу вода", "Ставам силна база", "Бришам со крпа и продолжувам"],
    ["Како правилно се проверува мирисот на непозната супстанца?", "Со рака ги повлекуваш пареите кон носот", "Го ставаш носот над шишето", "Силно вдишуваш од епруветата"],
    ["Се запали алкохол во чаша поставена на масата. Што правиш?", "Чашата ја поклопувам со саатно стакло", "Дувам во пламенот", "Ја носам чашата низ лабораторијата"]];
  const ION = [
    ["Бел талог со HCl, кој се раствора во NH₃.", "Ag⁺", "Ba²⁺", "Cu²⁺"],
    ["Жолт талог со KI.", "Pb²⁺", "Ca²⁺", "Al³⁺"],
    ["Црвенокафеав талог со NaOH.", "Fe³⁺", "Mg²⁺", "Zn²⁺"],
    ["Син талог со NaOH.", "Cu²⁺", "Ag⁺", "Na⁺"],
    ["Бел талог со H₂SO₄, нерастворлив во киселини.", "Ba²⁺", "K⁺", "Fe²⁺"],
    ["Виолетов пламен.", "K⁺", "Na⁺", "Li⁺"]];
  const SALT = [["NaOH", 40], ["H₂SO₄", 98], ["CaCO₃", 100], ["NaCl", 58.5], ["H₂O", 18], ["CO₂", 44], ["HNO₃", 63]];
  // четврта опција, по точниот одговор
  const MORE = { "Киселината полека се додава во водата": "Двете течности се сипуваат одеднаш", "Долго плакнам со многу вода": "Ставам крема", "Со рака ги повлекуваш пареите кон носот": "Ја вкусуваш со врвот на јазикот", "Чашата ја поклопувам со саатно стакло": "Полевам со уште алкохол",
    "Запален метален натриум": "Запалена ткаенина", "Корозивно": "Запаливо", "Во дигестор": "На прозорец", "Го известувам наставникот и не ја допирам": "Ја метам со метла",
    "Ag⁺": "Zn²⁺", "Pb²⁺": "Mg²⁺", "Fe³⁺": "Ca²⁺", "Cu²⁺": "Ba²⁺", "Ba²⁺": "Na⁺", "K⁺": "Ca²⁺", "Al³⁺": "Ca²⁺", "Zn²⁺": "Mg²⁺", "NH₄⁺": "Na⁺",
    "Жива": "Натриум", "Јаглерод": "Фосфор", "Сулфур": "Азот", "Кислород": "Водород", "Натриум": "Калциум", "Бром": "Флуор", "NaHCO₃": "NaOH", "CaCO₃": "Al₂O₃",
    "GeNiUS": "GeNiOS", "LiON": "LiOF", "BiOK": "PbOK", "CaRbON": "CuRbON" };
  const choice = (pool) => { const [q, ok, ...no] = pick(pool); if (no.length < 3 && MORE[ok] && !no.includes(MORE[ok])) no.push(MORE[ok]); return { q, ok, opts: mix([ok, ...no]) }; };
  const STATIONS = [
    ["🗄️", "Шкаф за реагенси", () => choice(SAFE)],
    ["⚖️", "Вага", () => { const [f, m] = pick(SALT), n = rnd(2, 5); return { q: `Колкава е масата на ${n} mol ${f}, изразена во g?<br><small>Ar: H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Cl = 35,5, Ca = 40</small>`, num: n * m }; }],
    ["📟", "pH-метар", () => { const k = rnd(1, 4), acid = Math.random() < .5; return { q: `Колкав е pH на раствор од ${acid ? "HCl" : "NaOH"} со c = 10<sup>−${k}</sup> mol/L (25 °C)?`, num: acid ? k : 14 - k }; }],
    ["🧪", "Епрувета со непозната супстанца", () => { const c = choice(ION); c.q = "Кој катјон е присутен во епруветата? " + c.q; return c; }],
    ["📜", "Порака на ѕидот", () => choice(Math.random() < .6 ? ELEM : RIDDLE)]];

  const RIDDLE = [
    ["Метал сум, а на собна температура течам. Кој сум?", "Жива", "Галиум", "Олово"],
    ["Еднаш сум дијамант, еднаш графит во твојот молив. Кој сум?", "Јаглерод", "Силициум", "Сулфур"],
    ["Жолт неметал сум, а со водородот мирисам на расипани јајца. Кој сум?", "Сулфур", "Фосфор", "Хлор"],
    ["Во воздухот ме има околу 21 %, и без мене свеќата гаснее. Кој сум?", "Кислород", "Азот", "Аргон"],
    ["Ме чуваат под петролеум, а пламенот го бојам жолто. Кој сум?", "Натриум", "Калиум", "Магнезиум"],
    ["Неметал сум и црвенокафеава течност. Кој сум?", "Бром", "Јод", "Хлор"],
    ["Ме има во прашокот за пециво, а при загревање испуштам CO₂. Што сум?", "NaHCO₃", "NaCl", "CaSO₄"],
    ["Градам и мермер и лушпа од јајце. Што сум?", "CaCO₃", "SiO₂", "MgO"]];
  const WORD = [
    ["20 · 37 · 8 · 7", "CaRbON", "CaSrON", "KRbOP"],
    ["32 · 28 · 92 · 16", "GeNiUS", "GaNiUS", "GeNeSi"],
    ["3 · 8 · 7", "LiON", "BeON", "LiFN"],
    ["83 · 8 · 19", "BiOK", "BOCa", "BiOCa"]];
  const word = () => { const c = choice(WORD); c.q = `Тајна порака: замени ги атомските броеви со симболи на елементи.<br><b>${c.q}</b>`; return c; };

  // прашања за размислување за елементите
  const ELEM = [
    ["Кој атом гради јон со полнеж 2+ со ист електронски распоред како неонот?", "Mg", "Ca", "O", "Na"],
    ["Кој од овие атоми има најголем радиус?", "K", "Na", "Ca", "Mg"],
    ["Елемент од 3. период гради оксид X₂O₃. Кој е тоа?", "Al", "Mg", "Si", "B"],
    ["Кој метал не истиснува водород од разредена HCl?", "Cu", "Zn", "Fe", "Mg"],
    ["Кој елемент е најзастапен во Земјината кора според масата?", "O", "Si", "Al", "Fe"],
    ["Кој елемент има најголема прва енергија на јонизација?", "He", "Ne", "F", "H"],
    ["Јонот X²⁻ има 18 електрони. Кој е елементот X?", "S", "O", "Ar", "Ca"],
    ["Кој елемент во соединенијата никогаш нема позитивен оксидациски број?", "F", "O", "Cl", "H"],
    ["Кој од овие метали најбурно реагира со вода?", "Cs", "K", "Na", "Li"],
    ["Кој елемент има електронска конфигурација што завршува на 3d⁵4s¹?", "Cr", "Mn", "V", "Mo"],
    ["Кој од овие елементи гради амфотерен оксид?", "Zn", "Na", "S", "Ca"]];

  // тешко ниво: две соби
  const SAFE2 = [
    ["Што не смее да се гаси со вода?", "Запален метален натриум", "Запалена хартија", "Запалено дрво"],
    ["Кој пиктограм одговара на супстанца што ги разјадува кожата и металите?", "Корозивно", "Оксидирачко", "Под притисок"],
    ["Каде се работи со концентрирана HNO₃?", "Во дигестор", "Покрај пламеник", "Во затворена просторија без вентилација"],
    ["Се истури жива од скршен термометар. Што правиш?", "Го известувам наставникот и не ја допирам", "Ја бришам со рака", "Ја чистам со правосмукалка"]];
  const ION2 = [
    ["Со NaOH дава бел талог кој се раствора во вишок. Со NH₃ дава бел талог кој НЕ се раствора во вишок.", "Al³⁺", "Zn²⁺", "Mg²⁺"],
    ["Со NaOH и со NH₃ дава бел талог, и двата се раствораат во вишок.", "Zn²⁺", "Al³⁺", "Ba²⁺"],
    ["Со KSCN дава крваво црвен раствор.", "Fe³⁺", "Fe²⁺", "Co²⁺"],
    ["Со HCl дава бел талог кој се раствора во врела вода.", "Pb²⁺", "Ag⁺", "Hg₂²⁺"],
    ["При загревање со NaOH се ослободува гас што ја обојува влажната црвена лакмусова хартија сино.", "NH₄⁺", "K⁺", "Ca²⁺"]];
  const EQ = [["Al + O₂ → Al₂O₃", 9], ["C₃H₈ + O₂ → CO₂ + H₂O", 13], ["Fe₂O₃ + CO → Fe + CO₂", 9], ["NH₃ + O₂ → NO + H₂O", 19], ["Al + HCl → AlCl₃ + H₂", 13], ["C₂H₆ + O₂ → CO₂ + H₂O", 19]];
  const OX = [["S во H₂SO₄", 6], ["Mn во KMnO₄", 7], ["Cr во K₂Cr₂O₇", 6], ["N во HNO₃", 5], ["Cl во KClO₃", 5], ["S во Na₂SO₃", 4], ["P во H₃PO₄", 5]];
  const HARD = [
    ["🗄️", "Шкаф за отровни супстанции", () => choice(SAFE2)],
    ["⚖️", "Аналитичка вага", () => { const v = pick([250, 500]), c = pick([.1, .2, .5]); return { q: `Колкава маса на NaOH (M = 40 g/mol), изразена во g, е потребна за ${v} mL раствор со c = ${String(c).replace(".", ",")} mol/L?`, num: c * v / 1000 * 40 }; }],
    ["📟", "Неисправен pH-метар", () => pick([{ q: "Пресметај pH на Ba(OH)₂ со c = 0,005 mol/L.", num: 12 }, { q: "Пресметај pH на H₂SO₄ со c = 0,005 mol/L (целосна дисоцијација).", num: 2 }, { q: "HCl со pH = 1 се разредува 100 пати. Колкав е новиот pH?", num: 3 }, { q: "NaOH со pH = 13 се разредува 10 пати. Колкав е новиот pH?", num: 12 }])],
    ["🧪", "Епрувета со непозната супстанца", () => { const c = choice(ION2); c.q = "Кој катјон е присутен во епруветата? " + c.q; return c; }],
    ["✉️", "Шифрирано писмо", word],
    ["📋", "Таблата со равенки", () => { const [e, n] = pick(EQ); return { q: `Израмни и внеси го збирот на стехиометриските коефициенти:<br>${e}`, num: n }; }],
    ["💧", "Бирета", () => { const v = pick([10, 12.5, 15, 20]); return { q: `При титрација на 25,0 mL раствор на HCl се потрошени ${String(v).replace(".", ",")} mL раствор на NaOH со концентрација c = 0,100 mol/L. Колкава е концентрацијата на HCl во mol/L?`, num: v * .1 / 25 }; }],
    ["⚛️", "Сеф со изотопи", () => { const [iso, e, n] = pick([["⁵⁶Fe³⁺ (Z = 26)", 23, 30], ["³⁵Cl⁻ (Z = 17)", 18, 18], ["²⁷Al³⁺ (Z = 13)", 10, 14], ["⁴⁰Ca²⁺ (Z = 20)", 18, 20]]); return { q: `Јонот ${iso}: колку е збирот на електроните и неутроните?`, num: e + n }; }],
    ["🔐", "Последната брава", () => { const [x, n] = pick(OX); return { q: `Кој е оксидацискиот број на ${x}?`, num: n }; }],
    ["🕯️", "Загатката на алхемичарот", () => Math.random() < .5 ? choice(ELEM) : pick([
      { q: "Земи го бројот на протони во јаглерод, додај го бројот на неутрони во ¹⁶O и одземи ја валентноста на натриум.", num: 13 },
      { q: "Колку вкупно атоми има во една формулска единка CuSO₄ · 5H₂O?", num: 21 },
      { q: "Јас сум благороден гас од третата периода. Колкав е мојот атомски број?", num: 18 },
      { q: "Колку електронски парови се заеднички во молекулата N₂, помножено со атомскиот број на хелиум?", num: 6 }])]];
  let level, room_, list;

  root.innerHTML = `<style>
    #beg-root.bg-full{position:fixed;inset:0;z-index:1000;overflow:auto;margin:0;width:100%;max-width:none;border:0;border-radius:0;padding:12px;background:#1c1033}
    .bg-box{max-width:640px;margin:0 auto;color:#fff;background:linear-gradient(#1c1033,#3b2463);border-radius:18px;padding:18px;text-align:center}
    .bg-top{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-variant-numeric:tabular-nums}
    .bg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:8px 0}
    .bg-box button,.bg-box input{font:inherit;border-radius:12px;border:1px solid rgba(255,255,255,.25);padding:10px 14px;background:rgba(255,255,255,.08);color:#fff;cursor:pointer}
    .bg-box button:hover:not(:disabled){background:rgba(255,255,255,.18)}
    .bg-grid button{padding:8px}.bg-grid span{display:block;font-size:1.6rem;line-height:1.3}.bg-grid b{display:block;color:#5eead4;font-size:1.4rem}
    .bg-opts{display:grid;gap:8px}.bg-box input{width:8em;text-align:center;cursor:text}
    .bg-task{min-height:110px;margin:4px 0}.bg-msg{min-height:1.6em;color:#fdba74}
    .bg-door{border-top:1px solid rgba(255,255,255,.2);padding-top:12px}
  </style><div class="bg-box"></div>`;
  const box = root.querySelector(".bg-box");
  const $ = s => box.querySelector(s);
  let tasks, digits, solved, left, timer, total;

  function stop() { clearInterval(timer); timer = null; }
  function quit() { stop(); root.classList.remove("bg-full"); document.body.style.overflow = ""; intro(); }
  function intro() {
    box.innerHTML = `<p style="font-size:3rem;margin:0">🚪🔒</p><p>Заглавен си во лабораторијата! Реши ги задачите, откриј ги цифрите на шифрата и отвори ја вратата. За секој погрешен одговор се одземаат 30 секунди.</p><button type="button" data-l="0">🟢 Лесно: 1 соба, 12 минути</button> <button type="button" data-l="1">🔴 Тешко: 2 соби, 18 минути</button>`;
    box.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { level = +b.dataset.l; start(); });
  }
  const clock = () => `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  function tick(s) {
    left = Math.max(0, left - s);
    if ($("#bg-time")) $("#bg-time").textContent = clock();
    if (!left) end(false);
  }
  function newRoom(n) {
    room_ = n; list = level ? HARD.slice(n * 5, n * 5 + 5) : STATIONS;
    tasks = list.map(s => s[2]()); digits = tasks.map(() => rnd(0, 9)); solved = [];
  }
  function start() {
    newRoom(0); total = left = level ? 1080 : 720;
    root.classList.add("bg-full"); document.body.style.overflow = "hidden";
    stop(); timer = setInterval(() => tick(1), 1000); room();
  }
  function room() {
    box.innerHTML = `<div class="bg-top"><span id="bg-time">${clock()}</span><button type="button" id="bg-x" aria-label="Затвори">✕</button></div>
      <p style="margin:4px 0">${level ? `Соба ${room_ + 1} од 2` : ""}</p>
      <div class="bg-grid">${list.map((s, i) => `<button type="button" data-i="${i}" ${solved[i] ? "disabled" : ""}><span>${s[0]}</span>${i + 1}. ${s[1]}<b>${solved[i] ? digits[i] : "?"}</b></button>`).join("")}</div>
      <div class="bg-task"><p>Избери станица.</p></div><p class="bg-msg" aria-live="polite"></p>
      <div class="bg-door">🚪 Шифра (по редослед 1–5)<br><input id="bg-code" inputmode="numeric" maxlength="5" aria-label="Шифра за вратата"> <button type="button" id="bg-open">Отвори</button></div>`;
    $("#bg-x").onclick = quit;
    box.querySelectorAll("[data-i]").forEach(b => b.onclick = () => task(+b.dataset.i));
    $("#bg-open").onclick = () => {
      if (solved.filter(Boolean).length === list.length && $("#bg-code").value === digits.join("")) {
        if (level && !room_) { newRoom(1); room(); $(".bg-msg").textContent = "Вратата се отвори, но зад неа има уште една соба!"; return; }
        return end(true);
      }
      $(".bg-msg").textContent = "Вратата не се отвора. −30 секунди."; tick(30);
    };
  }
  function task(i) {
    const t = tasks[i], area = $(".bg-task");
    $(".bg-msg").textContent = "";
    area.innerHTML = `<p>${t.q}</p><div class="bg-opts">${t.opts ? t.opts.map(o => `<button type="button" class="bg-a">${o}</button>`).join("") : `<div><input id="bg-num" inputmode="decimal" aria-label="Одговор"> <button type="button" class="bg-a">Провери</button></div>`}</div>`;
    const check = ok => {
      if (ok) { solved[i] = true; room(); $(".bg-msg").textContent = `Точно! Цифра ${i + 1} од шифрата е ${digits[i]}.`; return; }
      $(".bg-msg").textContent = "Не е точно. −30 секунди."; tick(30);
    };
    area.querySelectorAll(".bg-a").forEach(b => b.onclick = () => check(t.opts ? b.textContent === t.ok : Math.abs(parseFloat($("#bg-num").value.replace(",", ".").replace("−", "-")) - t.num) < 1e-6));
    const inp = $("#bg-num");
    if (inp) { inp.focus(); inp.onkeydown = e => { if (e.key === "Enter") area.querySelector(".bg-a").click(); }; }
  }
  function end(won) {
    stop();
    const used = total - left, key = "beg-best" + (level ? "-t" : "");
    let best = 0;
    try { best = +localStorage.getItem(key) || 0; if (won && (!best || used < best)) localStorage.setItem(key, best = used); } catch (e) {}
    const f = s => `${Math.floor(s / 60)} мин ${s % 60} с`;
    box.innerHTML = `<p style="font-size:3.5rem;margin:0">${won ? "🎉🚪" : "⌛"}</p><h3>${won ? "Избега од лабораторијата!" : "Времето истече"}</h3>
      <p>${won ? "Време: " + f(used) + (best ? " · Најдобро: " + f(best) : "") : "Вратата остана заклучена."}</p>
      <button type="button" id="bg-go">🔄 Играј пак</button> <button type="button" id="bg-x">Затвори</button>`;
    $("#bg-go").onclick = intro; $("#bg-x").onclick = quit;
  }
  intro();
})();
