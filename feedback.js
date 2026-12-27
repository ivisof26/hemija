// Копче „Мислење“ на секоја страница. Одговорите се запишуваат во Google Sheets (само сопственикот има пристап), со автоматско резиме.
// Поставување: види го упатството (Apps Script) и залепи го URL-то на веб-апликацијата подолу.
(function () {
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbxho_KwAoygisZK_06fWtEWxEeJUoDOBPPxn9vX8vyjpRUWM6Vq9lnwlmO_mwoCYbHH4w/exec"; //  if (!ENDPOINT) return;

  const css = document.createElement("style");
  css.textContent = `
  .fb-btn{position:fixed;left:14px;bottom:14px;z-index:800;font:inherit;font-weight:700;border:0;background:#6b2a6b;color:#fff;border-radius:999px;padding:9px 16px;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}
  .fb-btn:hover{filter:brightness(1.1)}
  .fb-ov{position:fixed;inset:0;z-index:1000;background:rgba(20,10,30,.55);display:flex;align-items:center;justify-content:center;padding:14px}
  .fb-ov[hidden]{display:none}
  .fb-box{background:#fff;color:#222;border-radius:16px;max-width:440px;width:100%;padding:18px 18px 16px;box-shadow:0 18px 50px rgba(0,0,0,.4);font:inherit}
  .fb-box h2{margin:0 0 4px;font-size:1.15rem}
  .fb-box p{margin:0 0 10px;font-size:.9rem;color:#555}
  .fb-stars{display:flex;gap:4px;margin:6px 0 10px}
  .fb-stars button{font-size:1.9rem;line-height:1;background:none;border:0;cursor:pointer;color:#ccc;padding:0 2px}
  .fb-stars button.on{color:#f5a623}
  .fb-box textarea,.fb-box input[type=text]{width:100%;box-sizing:border-box;font:inherit;border:1.5px solid #d8c9d8;border-radius:10px;padding:8px 10px;margin-bottom:8px}
  .fb-box textarea{min-height:96px;resize:vertical}
  .fb-row{display:flex;gap:8px;justify-content:flex-end;margin-top:4px}
  .fb-row button{font:inherit;font-weight:700;border-radius:999px;padding:8px 16px;cursor:pointer;border:1.5px solid #6b2a6b;background:#fff;color:#6b2a6b}
  .fb-row button.pri{background:#6b2a6b;color:#fff}
  .fb-row button:disabled{opacity:.5;cursor:default}
  .fb-msg{font-size:.9rem;min-height:1.2em;margin:2px 0 4px}
  .fb-hp{position:absolute;left:-9999px;opacity:0;height:0;width:0}
  @media (max-width:760px),(pointer:coarse) and (max-height:500px){.fb-btn{left:10px;bottom:calc(var(--bn-h,0px) + env(safe-area-inset-bottom,0px) + 10px);padding:7px 13px;font-size:.85rem;opacity:.92}}
  @media print{.fb-btn,.fb-ov{display:none!important}}`;
  document.head.appendChild(css);

  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
  const btn = el("button", "fb-btn", "💬 Мислење"); btn.type = "button";
  const ov = el("div", "fb-ov"); ov.hidden = true; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
  const box = el("div", "fb-box");
  box.append(el("h2", "", "Твоето мислење"), el("p", "", "Што ви се допаѓа, што ви е нејасно и што би предложиле да се подобри? Одговорите се анонимни, освен ако самите не оставите контакт."));
  let rating = 0;
  const stars = el("div", "fb-stars");
  const sb = [1, 2, 3, 4, 5].map(n => { const b = el("button", "", "★"); b.type = "button"; b.setAttribute("aria-label", n + " од 5"); b.addEventListener("click", () => { rating = n; sb.forEach((x, i) => x.classList.toggle("on", i < n)); }); stars.appendChild(b); return b; });
  const ta = el("textarea"); ta.placeholder = "Напиши го твојот коментар…"; ta.maxLength = 2000;
  const ct = el("input"); ct.type = "text"; ct.placeholder = "Контакт (по желба): е-пошта или име"; ct.maxLength = 120;
  const hp = el("input", "fb-hp"); hp.type = "text"; hp.tabIndex = -1; hp.autocomplete = "off"; hp.setAttribute("aria-hidden", "true");
  const msg = el("div", "fb-msg"); msg.setAttribute("aria-live", "polite");
  const row = el("div", "fb-row");
  const cancel = el("button", "", "Затвори"); cancel.type = "button";
  const send = el("button", "pri", "Испрати"); send.type = "button";
  row.append(cancel, send);
  box.append(stars, ta, ct, hp, msg, row); ov.appendChild(box);
  document.body.append(btn, ov);

  const open = () => { ov.hidden = false; msg.textContent = ""; ta.focus(); };
  const close = () => { ov.hidden = true; };
  btn.addEventListener("click", open);
  cancel.addEventListener("click", close);
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !ov.hidden) close(); });

  send.addEventListener("click", async () => {
    const text = ta.value.trim();
    if (!rating && !text) { msg.textContent = "Постави оценка или напиши коментар."; return; }
    if (hp.value) { close(); return; }
    send.disabled = true; msg.textContent = "Се испраќа…";
    const payload = {
      page: location.pathname + location.search,
      title: document.title || "",
      rating: rating || "",
      comment: text,
      contact: ct.value.trim(),
      device: navigator.userAgent.slice(0, 120)
    };
    try {
      // Apps Script не враќа CORS заглавија, па одговорот не може да се чита; успешното праќање се претпоставува ако нема мрежна грешка
      await fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
      msg.textContent = "Благодарам! Мислењето е испратено. ✔";
      ta.value = ""; ct.value = ""; rating = 0; sb.forEach(x => x.classList.remove("on"));
      setTimeout(close, 1600);
    } catch (e) {
      msg.textContent = "Не успеа да се испрати. Провери ја врската и обиди се повторно.";
    }
    send.disabled = false;
  });
})();
