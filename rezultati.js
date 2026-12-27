// Анонимна евиденција на резултати во Google Sheets (без име, индекс или друг идентификатор).
// Залепи го URL-то од Apps Script подолу. Додека е празно, не се испраќа ништо.
(function () {
  const ENDPOINT = "https://script.google.com/macros/s/AKfycbza5Gu2XMCXHcqeAQYCc4_YuyIVj7nVsjv-O1SuDkaVhhEWtI0CcugUeCr-71pwBZWF/exec";
  if (!ENDPOINT) return;
  const quiz = document.getElementById("qa-quiz");
  quiz.parentNode.insertBefore(G.el("p", "qa-hint", "Тестот е анонимен. Се бележи само резултатот, без име и индекс."), quiz);
  window.QUIZ_DONE = r => {
    fetch(ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ test: document.title, poeni: r.total, max: r.max, procent: r.pct, greski: r.missed.join(", ") }) })
      .catch(() => {}); // неуспешно испраќање не му пречи на студентот
  };
})();
