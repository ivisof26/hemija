// Алатки: мерење, раствори и пресметки од практикумот „Основи на аналитичка хемија“.
// Секоја задача е со случајни бројки; одговорот се дава со број и единица.
(function () {
  "use strict";
  const root = document.getElementById("mer-root");
  if (!root) return;

  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const btn = (text, cls, fn) => { const b = el("button", cls || "btn", text); b.type = "button"; if (fn) b.addEventListener("click", fn); return b; };
  const fmt = (x, d) => x.toFixed(d).replace(".", ",");
  const rnd = (a, b, d) => { const k = Math.pow(10, d); return Math.round((a + Math.random() * (b - a)) * k) / k; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const num = s => { const v = parseFloat(String(s).trim().replace(",", ".")); return isFinite(v) ? v : NaN; };

  /* Единици: f е факторот до основната единица (g, mol, L, mol/L); null = погрешна димензија */
  const UN = {
    m: [{ u: "g", f: 1 }, { u: "mg", f: 1e-3 }, { u: "kg", f: 1e3 }, { u: "mol", f: null }, { u: "mL", f: null }],
    n: [{ u: "mol", f: 1 }, { u: "mmol", f: 1e-3 }, { u: "g", f: null }, { u: "mol/L", f: null }],
    V: [{ u: "mL", f: 1e-3 }, { u: "L", f: 1 }, { u: "μL", f: 1e-6 }, { u: "g", f: null }, { u: "mol", f: null }],
    c: [{ u: "mol/L", f: 1 }, { u: "mmol/L", f: 1e-3 }, { u: "g/L", f: null }, { u: "mol", f: null }],
    dH: [{ u: "°dH", f: 1 }, { u: "°F", f: null }, { u: "mg/L", f: null }, { u: "mol/L", f: null }],
    F: [{ u: "°F", f: 1 }, { u: "°dH", f: null }, { u: "mg/L", f: null }, { u: "mol/L", f: null }],
    mgL: [{ u: "mg/L", f: 1 }, { u: "g/L", f: 1e3 }, { u: "mol/L", f: null }, { u: "°dH", f: null }]
  };
  const baseOf = (kind, u) => (UN[kind].find(x => x.u === u) || {}).f;

  /* Бројот на значајни цифри на број запишан како текст (на пр. 1,3245 → 5; 0,9876 → 4) */
  const sig = s => s.replace(/[.,]/g, "").replace(/^0+/, "").length;

  /* ---------- Задачи (генератори) ---------- */
  const TOPICS = [
    { id: "razl", label: "Маса на одмерен примерок", vezba: "Вежба 1–2",
      gen() {
        const m2 = rnd(10, 20, 4), m = rnd(0.8, 2.6, 4), m1 = Math.round((m2 + m) * 1e4) / 1e4, md = Math.round((m1 - m2) * 1e4) / 1e4;
        return {
          formula: "m = m₁ − m₂   (m₁ = маса на полното сатче, m₂ = маса на сатчето по префрлањето; во g)",
          text: `Сатчето со супстанца е извагано на аналитичка вага пред префрлањето во колбата: <b>m₁ = ${fmt(m1, 4)} g</b>. По префрлањето, сатчето (со можен остаток од супстанцата) е повторно извагано: <b>m₂ = ${fmt(m2, 4)} g</b>. Колкава е масата на префрлената супстанца и колку значајни цифри има?`,
          fields: [
            { label: "Маса на префрлената супстанца, m", kind: "m", unit: "g", exp: md, dec: 4, tol: 0.0005 },
            { label: "Број на значајни цифри на m (запиши како g со 4 децимали)", kind: "int", exp: sig(fmt(md, 4)) }],
          sol: [`m = m₁ − m₂ = ${fmt(m1, 4)} g − ${fmt(m2, 4)} g = ${fmt(md, 4)} g`, `Вагата дава 4 децимали (± 0,0001 g), па ${fmt(md, 4)} g има ${sig(fmt(md, 4))} значајни цифри.`] };
      } },

    { id: "std", label: "Подготовка на примарен стандарден раствор", vezba: "Вежба 2",
      gen() {
        const S = pick([{ n: "Na₂CO₃", M: 105.99 }, { n: "KHP (KHC₈H₄O₄)", M: 204.22 }, { n: "NaCl", M: 58.44 }]);
        const V = pick([100, 250, 500]), c = pick([0.02, 0.05, 0.1]);
        const n = c * V / 1000, m = n * S.M;
        return {
          formula: "n = c · V   [mol = mol/L · L]      m = n · M   [g = mol · g/mol]",
          text: `Треба да се подготви <b>${V} mL</b> раствор на <b>${S.n}</b> (M = ${fmt(S.M, 2)} g/mol) со концентрација <b>${fmt(c, 3)} mol/L</b>. Колкава маса од цврстата супстанца треба да се одмери?`,
          fields: [
            { label: "Количество супстанца, n", kind: "n", unit: "mol", exp: n, dec: 5, tol: 0.01 },
            { label: "Маса за одмерување, m", kind: "m", unit: "g", exp: m, dec: 4, tol: 0.005 }],
          sol: [`n = c · V = ${fmt(c, 3)} mol/L · ${fmt(V / 1000, 3)} L = ${fmt(n, 5)} mol`, `m = n · M = ${fmt(n, 5)} mol · ${fmt(S.M, 2)} g/mol = ${fmt(m, 4)} g`] };
      } },

    { id: "tocna", label: "Концентрација на примарен стандарден раствор", vezba: "Вежба 2",
      gen() {
        const M = 105.99, V = pick([250, 500]), c0 = pick([0.05, 0.1]), m0 = c0 * V / 1000 * M;
        const m2 = rnd(12, 18, 4), md = Math.round((m0 * (1 + rnd(-0.04, 0.04, 3))) * 1e4) / 1e4, m1 = Math.round((m2 + md) * 1e4) / 1e4, mm = Math.round((m1 - m2) * 1e4) / 1e4;
        const c = mm / (M * V / 1000);
        return {
          formula: "m = m₁ − m₂      c = m / (M · V)   [mol/L = g / (g/mol · L)]",
          text: `За подготовка на <b>${V} mL</b> раствор на Na₂CO₃ (M = ${fmt(M, 2)} g/mol), измерени се: <b>m₁ = ${fmt(m1, 4)} g</b> (сатче со супстанца) и <b>m₂ = ${fmt(m2, 4)} g</b> (празно сатче по префрлањето). Пресметај ја точната концентрација на растворот.`,
          fields: [
            { label: "Маса на Na₂CO₃, m", kind: "m", unit: "g", exp: mm, dec: 4, tol: 0.0005 },
            { label: "Точна концентрација, c(Na₂CO₃)", kind: "c", unit: "mol/L", exp: c, dec: 5, tol: 0.003 }],
          sol: [`m = ${fmt(m1, 4)} g − ${fmt(m2, 4)} g = ${fmt(mm, 4)} g`, `c = m / (M · V) = ${fmt(mm, 4)} g / (${fmt(M, 2)} g/mol · ${fmt(V / 1000, 3)} L) = ${fmt(c, 5)} mol/L`, `Резултатот се дава со онолку значајни цифри колку што има масата (${sig(fmt(mm, 4))}).`] };
      } },

    { id: "razr", label: "Подготовка на раствор со разредување", vezba: "Вежба 3",
      gen() {
        const A = pick([{ n: "HCl", M: 36.46, w: 0.37, r: 1.19 }, { n: "HNO₃", M: 63.01, w: 0.65, r: 1.40 }, { n: "H₂SO₄", M: 98.08, w: 0.96, r: 1.84 }]);
        const V = pick([250, 500, 1000]), c = pick([0.1, 0.2, 0.5]);
        const m = c * V / 1000 * A.M, mr = m / A.w, Vk = mr / A.r;
        return {
          formula: "m(чиста киселина) = c · V · M      m(раствор) = m / w      V(конц.) = m(раствор) / ρ",
          text: `Треба да се подготви <b>${V} mL</b> раствор на ${A.n} со концентрација <b>${fmt(c, 2)} mol/L</b> од концентрирана киселина: <b>w = ${fmt(A.w * 100, 0)} %</b>, <b>ρ = ${fmt(A.r, 2)} g/mL</b>, M = ${fmt(A.M, 2)} g/mol. Колкав волумен од концентрираната киселина треба да се земе? <i>(Концентрираната киселина секогаш се додава во водата, не обратно.)</i>`,
          fields: [
            { label: `Маса на чиста ${A.n} во разредениот раствор`, kind: "m", unit: "g", exp: m, dec: 3, tol: 0.01 },
            { label: "Маса на концентрираниот раствор", kind: "m", unit: "g", exp: mr, dec: 3, tol: 0.01 },
            { label: "Волумен на концентрираната киселина, V", kind: "V", unit: "mL", exp: Vk, dec: 2, tol: 0.01 }],
          sol: [`m(${A.n}) = c · V · M = ${fmt(c, 2)} mol/L · ${fmt(V / 1000, 3)} L · ${fmt(A.M, 2)} g/mol = ${fmt(m, 3)} g`, `m(раствор) = m / w = ${fmt(m, 3)} g / ${fmt(A.w, 2)} = ${fmt(mr, 3)} g`, `V = m(раствор) / ρ = ${fmt(mr, 3)} g / ${fmt(A.r, 2)} g/mL = ${fmt(Vk, 2)} mL`] };
      } },

    { id: "stdhcl", label: "Стандардизација на HCl со Na₂CO₃", vezba: "Вежба 3",
      gen() {
        const cs = pick([0.0400, 0.0500]), Vp = pick([20, 25]), ct = rnd(0.092, 0.108, 4), Vt = Math.round(2 * cs * Vp / ct * 100) / 100;
        const n1 = cs * Vp, n2 = 2 * n1, c = n2 / Vt;
        return {
          formula: "Na₂CO₃ + 2HCl → 2NaCl + CO₂ + H₂O      n(HCl) = 2 · n(Na₂CO₃)      c(HCl) = n(HCl) / V(HCl)",
          text: `За <b>${fmt(Vp, 2)} mL</b> раствор на Na₂CO₃ со <b>c = ${fmt(cs, 4)} mol/L</b> (метил црвено, со варење) потрошени се <b>${fmt(Vt, 2)} mL</b> HCl. Колкава е концентрацијата на HCl?`,
          fields: [
            { label: "Количество Na₂CO₃ во пробата", kind: "n", unit: "mmol", exp: n1, dec: 3, tol: 0.005 },
            { label: "Количество HCl", kind: "n", unit: "mmol", exp: n2, dec: 3, tol: 0.005 },
            { label: "Концентрација c(HCl)", kind: "c", unit: "mol/L", exp: c, dec: 4, tol: 0.005 }],
          sol: [`n(Na₂CO₃) = c · V = ${fmt(cs, 4)} mol/L · ${fmt((Vp) / 1000, 5)} L = ${fmt((n1) / 1000, 6)} mol = ${fmt(n1, 3)} mmol`, `n(HCl) = 2 · n(Na₂CO₃) = 2 · ${fmt(n1, 3)} mmol = ${fmt(n2, 3)} mmol = ${fmt(n2 / 1000, 6)} mol`, `c(HCl) = n / V = ${fmt(n2 / 1000, 6)} mol / ${fmt(Vt / 1000, 5)} L = ${fmt(c, 4)} mol/L`] };
      } },

    { id: "naoh", label: "Маса на NaOH во проба", vezba: "Вежба 4",
      gen() {
        const ct = pick([0.1000, 0.0500]), Vt = rnd(14, 24, 2), M = 40.00, Va = 20, Vf = pick([100, 250]);
        const n = ct * Vt, m20 = n * M / 1000, mf = m20 * Vf / Va;
        return {
          formula: "NaOH + HCl → NaCl + H₂O      n(NaOH) = n(HCl) = c · V      m = n · M",
          text: `Пробата од NaOH е во одмерна колба од <b>${Vf} mL</b>. Од неа се пипетираат <b>${fmt(Va, 2)} mL</b> (метил црвено) и се титрираат со <b>${fmt(Vt, 2)} mL</b> HCl со <b>c = ${fmt(ct, 4)} mol/L</b>. Колкава е масата на NaOH во пипетираната проба и во целата колба (M = ${fmt(M, 2)} g/mol)?`,
          fields: [
            { label: "Количество NaOH во пипетираната проба, n", kind: "n", unit: "mmol", exp: n, dec: 3, tol: 0.005 },
            { label: "Маса на NaOH во пипетираната проба", kind: "m", unit: "g", exp: m20, dec: 4, tol: 0.005 },
            { label: "Маса на NaOH во целата колба", kind: "m", unit: "g", exp: mf, dec: 4, tol: 0.005 }],
          sol: [`n(NaOH) = c · V = ${fmt(ct, 4)} mol/L · ${fmt((Vt) / 1000, 5)} L = ${fmt((n) / 1000, 6)} mol = ${fmt(n, 3)} mmol`, `m(пипетирана проба) = n · M = ${fmt((n) / 1000, 6)} mol · ${fmt(M, 2)} g/mol = ${fmt(m20, 4)} g = ${fmt(m20 * 1000, 1)} mg`, `m(колба) = ${fmt(m20, 4)} g · (${Vf} mL / ${fmt(Va, 2)} mL) = ${fmt(mf, 4)} g`] };
      } },

    { id: "karb", label: "Карбонатна тврдина на вода", vezba: "Вежба 5",
      gen() {
        const c = pick([0.0500, 0.1000]), D = rnd(3, 14, 1);
        const V = Math.round(D * 2 / (c * 56.08) * 100) / 100;   // D = 1/2 · c · V · M(CaO)
        const n = c * V, mCaO = n / 2 * 56.08, mCaCO3 = n / 2 * 100.09;
        const dH = mCaO, F = mCaCO3;
        const useF = Math.random() < 0.5;
        return {
          formula: "Ca(HCO₃)₂ + 2HCl → CaCl₂ + 2CO₂ + 2H₂O      n(CaO) = ½ · n(HCl)      1 °dH = 1 mg CaO / 100 mL      1 °F = 1 mg CaCO₃ / 100 mL",
          text: `За титрација на <b>100 mL</b> вода (метил црвено) потрошени се <b>${fmt(V, 2)} mL</b> HCl со <b>c = ${fmt(c, 4)} mol/L</b>. Пресметај ја карбонатната тврдина во ${useF ? "француски (°F)" : "германски (°dH)"} степени. M(CaO) = 56,08 g/mol, M(CaCO₃) = 100,09 g/mol.`,
          fields: [
            { label: "Количество HCl, n", kind: "n", unit: "mmol", exp: n, dec: 3, tol: 0.005 },
            useF ? { label: "Маса на CaCO₃ во 100 mL вода, m", kind: "m", unit: "mg", exp: mCaCO3, dec: 2, tol: 0.01 } : { label: "Маса на CaO во 100 mL вода, m", kind: "m", unit: "mg", exp: mCaO, dec: 2, tol: 0.01 },
            useF ? { label: "Карбонатна тврдина", kind: "F", unit: "°F", exp: F, dec: 1, tol: 0.01 } : { label: "Карбонатна тврдина", kind: "dH", unit: "°dH", exp: dH, dec: 1, tol: 0.01 }],
          sol: [`n(HCl) = c · V = ${fmt(c, 4)} mol/L · ${fmt((V) / 1000, 5)} L = ${fmt((n) / 1000, 6)} mol = ${fmt(n, 3)} mmol`, useF ? `m(CaCO₃) = ½ · n · M = ½ · ${fmt((n) / 1000, 6)} mol · 100,09 g/mol = ${fmt((mCaCO3) / 1000, 5)} g = ${fmt(mCaCO3, 2)} mg во 100 mL` : `m(CaO) = ½ · n · M = ½ · ${fmt((n) / 1000, 6)} mol · 56,08 g/mol = ${fmt((mCaO) / 1000, 5)} g = ${fmt(mCaO, 2)} mg во 100 mL`, useF ? `1 °F = 1 mg CaCO₃ / 100 mL, па тврдината е ${fmt(F, 1)} °F` : `1 °dH = 1 mg CaO / 100 mL, па тврдината е ${fmt(dH, 1)} °dH`, `Врска: 1 °dH ≈ 1,78 °F`] };
      } },

    { id: "vkupna", label: "Вкупна тврдина на вода", vezba: "Вежба 6",
      gen() {
        const c = pick([0.0100, 0.0200]), D = rnd(5, 18, 1), V = Math.round(D / (c * 56.08) * 100) / 100;
        const n = c * V, m = n * 56.08;
        return {
          formula: "Ca²⁺ + Y⁴⁻ → [CaY]²⁻      n(Ca²⁺ + Mg²⁺) = n(EDTA) = c · V      °dH = m(CaO) во mg на 100 mL",
          text: `За титрација на <b>100 mL</b> проба вода (EBT, pH 10) потрошени се <b>${fmt(V, 2)} mL</b> EDTA со <b>c = ${fmt(c, 4)} mol/L</b>. Колкава е вкупната тврдина? M(CaO) = 56,08 g/mol.`,
          fields: [
            { label: "Количество EDTA (= n(Ca²⁺) + n(Mg²⁺))", kind: "n", unit: "mmol", exp: n, dec: 4, tol: 0.005 },
            { label: "Маса на CaO во 100 mL вода (еквивалент)", kind: "m", unit: "mg", exp: m, dec: 2, tol: 0.01 },
            { label: "Вкупна тврдина", kind: "dH", unit: "°dH", exp: m, dec: 1, tol: 0.01 }],
          sol: [`n = c · V = ${fmt(c, 4)} mol/L · ${fmt((V) / 1000, 5)} L = ${fmt((n) / 1000, 6)} mol = ${fmt(n, 4)} mmol`, `m(CaO) = n · M = ${fmt((n) / 1000, 6)} mol · 56,08 g/mol = ${fmt((m) / 1000, 5)} g = ${fmt(m, 2)} mg во 100 mL`, `1 °dH = 1 mg CaO / 100 mL, па тврдината е ${fmt(m, 1)} °dH`] };
      } },

    { id: "camg", label: "Ca²⁺ и Mg²⁺ во смеса", vezba: "Вежба 7",
      gen() {
        const c = 0.0100, V2 = rnd(8, 16, 1), VMg = rnd(3, 9, 1), V1 = Math.round((V2 + VMg) * 10) / 10;
        const mCa = c * V2 * 40.08, mMg = c * (V1 - V2) * 24.31;
        return {
          formula: "pH 10 (EBT): V₁ = Ca²⁺ + Mg²⁺      pH > 12 (мурексид, Mg(OH)₂ се таложи): V₂ = само Ca²⁺      V(Mg²⁺) = V₁ − V₂      m = c · V · M",
          text: `Од пробата од смесата (20,00 mL) при pH 10 со EBT потрошени се <b>V₁ = ${fmt(V1, 1)} mL</b> EDTA (c = ${fmt(c, 4)} mol/L), а при pH > 12 со мурексид <b>V₂ = ${fmt(V2, 1)} mL</b>. Колку Ca²⁺ и Mg²⁺ има во 20 mL од пробата? M(Ca) = 40,08 g/mol, M(Mg) = 24,31 g/mol.`,
          fields: [
            { label: "Волумен на EDTA потрошен за Mg²⁺, V₁ − V₂", kind: "V", unit: "mL", exp: V1 - V2, dec: 1, tol: 0.01 },
            { label: "Маса на Ca²⁺ во 20 mL", kind: "m", unit: "mg", exp: mCa, dec: 2, tol: 0.01 },
            { label: "Маса на Mg²⁺ во 20 mL", kind: "m", unit: "mg", exp: mMg, dec: 2, tol: 0.01 }],
          sol: [`V(Mg) = V₁ − V₂ = ${fmt(V1, 1)} mL − ${fmt(V2, 1)} mL = ${fmt(V1 - V2, 1)} mL`, `n(Ca²⁺) = c · V₂ = ${fmt(c, 4)} mol/L · ${fmt(V2 / 1000, 5)} L = ${fmt(c * V2 / 1000, 6)} mol`, `m(Ca²⁺) = n · M = ${fmt(c * V2 / 1000, 6)} mol · 40,08 g/mol = ${fmt(mCa / 1000, 5)} g = ${fmt(mCa, 2)} mg`, `n(Mg²⁺) = c · (V₁ − V₂) = ${fmt(c, 4)} mol/L · ${fmt((V1 - V2) / 1000, 5)} L = ${fmt(c * (V1 - V2) / 1000, 6)} mol`, `m(Mg²⁺) = n · M = ${fmt(c * (V1 - V2) / 1000, 6)} mol · 24,31 g/mol = ${fmt(mMg / 1000, 5)} g = ${fmt(mMg, 2)} mg`] };
      } },

    { id: "cu", label: "Определување на бакар", vezba: "Вежба 8",
      gen() {
        const c = pick([0.0100, 0.0200]), V = rnd(8, 20, 2), n = c * V, m20 = n * 63.55, mf = m20 * 5;
        return {
          formula: "Cu²⁺ + Y⁴⁻ → [CuY]²⁻ (pH ≈ 8, мурексид)      n(Cu²⁺) = n(EDTA) = c · V      m = n · M",
          text: `Пробата е во колба од 100 mL; пипетирани се <b>20,00 mL</b>, додаден е NH₄OH до растворање на талогот, NH₄Cl и мурексид, па титрирано со EDTA до виолетова боја: <b>V = ${fmt(V, 2)} mL</b>, <b>c = ${fmt(c, 4)} mol/L</b>. Колкава е масата на бакар (M(Cu) = 63,55 g/mol) во 20 mL и во целата колба?`,
          fields: [
            { label: "Количество Cu²⁺ во 20 mL", kind: "n", unit: "mmol", exp: n, dec: 4, tol: 0.005 },
            { label: "Маса на Cu²⁺ во 20 mL", kind: "m", unit: "mg", exp: m20, dec: 2, tol: 0.01 },
            { label: "Маса на Cu²⁺ во целата колба од 100 mL", kind: "m", unit: "mg", exp: mf, dec: 1, tol: 0.01 }],
          sol: [`n(Cu²⁺) = c · V = ${fmt(c, 4)} mol/L · ${fmt((V) / 1000, 5)} L = ${fmt((n) / 1000, 6)} mol = ${fmt(n, 4)} mmol`, `m(20 mL) = n · M = ${fmt((n) / 1000, 6)} mol · 63,55 g/mol = ${fmt((m20) / 1000, 5)} g = ${fmt(m20, 2)} mg`, `m(100 mL) = ${fmt(m20, 2)} mg · (100 mL / 20 mL) = ${fmt(mf, 1)} mg`] };
      } },

    { id: "mn", label: "Определување на Mn²⁺ (перманганометрија)", vezba: "Вежба 9",
      gen() {
        const c = pick([0.0200, 0.0250, 0.0100]), V = rnd(15, 28, 2), n = c * V, nMn = 1.5 * n, m = nMn * 54.94;
        return {
          formula: "2KMnO₄ + 3MnSO₄ + 7H₂O → 5MnO₂ + …      n(Mn) = 3/2 · n(KMnO₄)      m = n · M",
          text: `Fe³⁺ е исталожен со ZnO како Fe(OH)₃, а Mn²⁺ е титриран со KMnO₄ до траен розов раствор: <b>V = ${fmt(V, 2)} mL</b>, <b>c = ${fmt(c, 4)} mol/L</b>. Колку манган има во пробата? M(Mn) = 54,94 g/mol.`,
          fields: [
            { label: "Количество KMnO₄", kind: "n", unit: "mmol", exp: n, dec: 4, tol: 0.005 },
            { label: "Количество Mn²⁺", kind: "n", unit: "mmol", exp: nMn, dec: 4, tol: 0.005 },
            { label: "Маса на манганот", kind: "m", unit: "mg", exp: m, dec: 2, tol: 0.01 }],
          sol: [`n(KMnO₄) = c · V = ${fmt(c, 4)} mol/L · ${fmt((V) / 1000, 5)} L = ${fmt((n) / 1000, 6)} mol = ${fmt(n, 4)} mmol`, `n(Mn) = 3/2 · n(KMnO₄) = 3/2 · ${fmt(n / 1000, 6)} mol = ${fmt(nMn / 1000, 6)} mol = ${fmt(nMn, 4)} mmol`, `m(Mn) = n · M = ${fmt((nMn) / 1000, 6)} mol · 54,94 g/mol = ${fmt((m) / 1000, 5)} g = ${fmt(m, 2)} mg`] };
      } },

    { id: "hlor", label: "Хлориди по Мор (волумен на проба)", vezba: "Вежба 10",
      gen() {
        const c = 0.0100;
        let g, V, n, m, Vw;
        do { g = pick([60, 80, 100, 120, 150, 200, 250]); V = pick([10, 12, 15, 18, 20]); n = c * V; m = n * 35.45; Vw = m / g * 1000; } while (Vw < 10 || Vw > 100);
        return {
          formula: "Cl⁻ + Ag⁺ → AgCl      n(Cl⁻) = n(AgNO₃) = c · V      m(Cl⁻) = n · M      V(вода) = m / γ",
          text: `Во вода има хлориди со концентрација <b>γ = ${g} mg/L</b>. Колку mL вода (најмногу 100 mL) треба да се земат ако при титрацијата со Mohr сакаме да се потрошат <b>${fmt(V, 2)} mL</b> AgNO₃ со <b>c = ${fmt(c, 4)} mol/L</b>? M(Cl) = 35,45 g/mol.`,
          fields: [
            { label: "Количество Cl⁻, n", kind: "n", unit: "mmol", exp: n, dec: 3, tol: 0.005 },
            { label: "Маса на Cl⁻", kind: "m", unit: "mg", exp: m, dec: 2, tol: 0.01 },
            { label: "Волумен на водата, V", kind: "V", unit: "mL", exp: Vw, dec: 1, tol: 0.01 }],
          sol: [`n(Cl⁻) = n(AgNO₃) = c · V = ${fmt(c, 4)} mol/L · ${fmt(V / 1000, 5)} L = ${fmt(n / 1000, 6)} mol = ${fmt(n, 3)} mmol`, `m(Cl⁻) = n · M = ${fmt(n / 1000, 6)} mol · 35,45 g/mol = ${fmt(m / 1000, 5)} g = ${fmt(m, 2)} mg`, `V(вода) = m / γ = ${fmt(m, 2)} mg / ${g} mg/L = ${fmt(Vw / 1000, 4)} L = ${fmt(Vw, 1)} mL`] };
      } },

    { id: "sredna", label: "Средна вредност од титрации", vezba: "Секоја вежба",
      gen() {
        const base = rnd(15, 25, 2), a = base, b = Math.round((base + pick([-0.05, 0.05, 0.1, -0.1])) * 100) / 100, c = Math.round((base + pick([-0.05, 0.05, 0.1])) * 100) / 100;
        const out = Math.random() < 0.5, d = Math.round((base + pick([0.8, -0.8, 1.2])) * 100) / 100;
        const vals = out ? [a, b, c, d] : [a, b, c];
        const good = [a, b, c];
        const mean = good.reduce((s, x) => s + x, 0) / good.length;
        return {
          text: `Од титрациите се добиени волумени: <b>${vals.map(x => fmt(x, 2)).join(" mL; ")} mL</b>. Колкава е средната вредност што се користи за пресметка?`,
          fields: [{ label: "Средна вредност, V", kind: "V", unit: "mL", exp: mean, dec: 2, tol: 0.001 }],
          sol: [out ? `Вредноста ${fmt(d, 2)} mL отстапува за повеќе од 0,10 mL, па не се користи.` : "Сите титрации се согласуваат (разлика ≤ 0,10 mL).", `V(просек) = (${good.map(x => fmt(x, 2)).join(" + ")}) mL / 3 = ${fmt(mean, 2)} mL`] };
      } }
  ];

  /* ---------- Интерфејс ---------- */
  let cur = null, task = null, solved = 0, tried = 0;
  const GROUPS = [
    ["Вага и раствори", ["razl", "std", "tocna", "razr"]],
    ["Киселини и бази", ["stdhcl", "naoh"]],
    ["Тврдина на вода", ["karb", "vkupna", "camg"]],
    ["Определувања (EDTA, KMnO₄, Мор)", ["cu", "mn", "hlor"]],
    ["Обработка на резултати", ["sredna"]]
  ];
  const bar = el("div", "mer-topics");
  bar.style.cssText = "display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:6px 0 14px";
  const pickLbl = el("label", "", "Избери задача:");
  pickLbl.style.cssText = "font-weight:700";
  const topicSel = el("select", "mer-pick"); topicSel.setAttribute("aria-label", "Тип на задача");
  topicSel.style.cssText = "flex:1;min-width:240px;max-width:100%;padding:10px 12px;border:1.5px solid #e8d5cc;border-radius:12px;background:#fff;font:inherit;font-weight:600;cursor:pointer";
  GROUPS.forEach(([name, ids]) => {
    const g = el("optgroup"); g.label = name;
    ids.forEach(id => {
      const t = TOPICS.find(x => x.id === id);
      if (t) { const o = el("option", "", t.label); o.value = t.id; g.appendChild(o); }
    });
    topicSel.appendChild(g);
  });
  topicSel.addEventListener("change", () => start(topicSel.value));
  bar.append(pickLbl, topicSel);
  const card = el("div", "in-step");
  root.append(bar, card);

  function unitSel(kind) {
    const s = el("select", "mer-unit"); s.setAttribute("aria-label", "Единица");
    const o0 = el("option", "", "единица"); o0.value = ""; s.appendChild(o0);
    UN[kind].forEach(x => { const o = el("option", "", x.u); o.value = x.u; s.appendChild(o); });
    return s;
  }

  function start(id) {
    cur = TOPICS.find(t => t.id === id) || TOPICS[0];
    task = cur.gen();
    topicSel.value = cur.id;
    render();
  }

  function render() {
    card.innerHTML = "";
    card.appendChild(el("h4", "", cur.label));
    const p = el("p", ""); p.innerHTML = task.text; card.appendChild(p);
    if (task.formula) { const f = el("div", "in-eq mer-f"); f.textContent = task.formula; card.appendChild(f); }
    const fields = el("div", "in-fields");
    const ins = task.fields.map(fd => {
      const lab = el("label", "", fd.label);
      const row = el("span", "mer-row");
      const i = el("input", "calc-num"); i.type = "text"; i.inputMode = "decimal"; i.autocomplete = "off";
      row.appendChild(i);
      let s = null;
      if (fd.kind !== "int") { s = unitSel(fd.kind); row.appendChild(s); }
      lab.appendChild(row); fields.appendChild(lab);
      return { i, s, fd };
    });
    card.appendChild(fields);
    const fb = el("div", "in-feedback");
    const row = el("div", "in-row");
    row.append(
      btn("✔ Провери", "btn", () => {
        fb.innerHTML = ""; tried++;
        let ok = true;
        ins.forEach(({ i, s, fd }) => {
          i.classList.remove("bad"); if (s) s.classList.remove("bad");
          const v = num(i.value);
          if (!isFinite(v)) { ok = false; i.classList.add("bad"); fb.appendChild(el("p", "in-fb-bad", `„${fd.label}“: внеси број.`)); return; }
          if (fd.kind === "int") { if (v !== fd.exp) { ok = false; i.classList.add("bad"); fb.appendChild(el("p", "in-fb-bad", "Број на значајни цифри: не се броат водечките нули, а нулите на крајот на измерената вредност се значајни.")); } return; }
          if (!s.value) { ok = false; s.classList.add("bad"); fb.appendChild(el("p", "in-fb-bad", `„${fd.label}“: избери единица.`)); return; }
          const f = baseOf(fd.kind, s.value), fe = baseOf(fd.kind, fd.unit);
          if (f === null || f === undefined) { ok = false; s.classList.add("bad"); fb.appendChild(el("p", "in-fb-bad", `„${fd.label}“: единицата ${s.value} не одговара на таа величина.`)); return; }
          const got = v * f, want = fd.exp * fe;
          if (!(Math.abs(got - want) <= Math.abs(want) * fd.tol + 1e-12)) {
            ok = false; i.classList.add("bad");
            const ratio = got / want;
            let hint = "Провери ја пресметката и преминот меѓу единиците.";
            if (Math.abs(ratio - 1000) / 1000 < 0.02 || Math.abs(ratio - 0.001) / 0.001 < 0.02) hint = "Разликата е ≈ 1000 пати: провери ја единицата (g/mg, mol/mmol или mL/L).";
            else if (Math.abs(ratio - 2) < 0.03 || Math.abs(ratio - 0.5) < 0.02) hint = "Разликата е ≈ 2 пати: провери ја стехиометријата.";
            fb.appendChild(el("p", "in-fb-bad", `„${fd.label}“: не е точно. ${hint}`));
          }
        });
        if (ok) {
          solved++;
          fb.appendChild(el("p", "in-fb-ok", "✔ Точно! Сите вредности и единици се во ред."));
          task.sol.forEach((x, k) => fb.appendChild(el("div", k === task.sol.length - 1 ? "in-eq strong" : "in-eq", x)));
        }
        fb.appendChild(el("p", "at-note", `Точно решени задачи во оваа сесија: ${solved}`));
      }),
      btn("🧮 Покажи ја пресметката", "btn ghost", () => {
        fb.innerHTML = "";
        task.sol.forEach((x, k) => fb.appendChild(el("div", k === task.sol.length - 1 ? "in-eq strong" : "in-eq", x)));
      }),
      btn("🔄 Нова задача", "btn ghost", () => start(cur.id)));
    card.append(row, fb);
  }

  start(TOPICS[0].id);
  window.__merenje = { TOPICS, start, sig, getTask: () => task };
})();
