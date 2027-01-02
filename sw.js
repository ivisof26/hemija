// Service worker: сајтот работи и без интернет откако еднаш ќе се отвори.
// Кога менувате датотеки, сменете го бројот на верзијата подолу.
const CACHE = "hemija-v129";
const FILES = [
  "./", "index.html", "temi.html", "temi.css", "temi.js", "kvizovi.html", "igri.html", "testovi.html", "test-kvalitativna.html", "test-organska.html", "test-bezbednost.html", "testovi-bezbednost.html", "bezbednost-testovi.js", "test-bezbednost-1.html", "test-bezbednost-2.html", "test-bezbednost-3.html", "test-bezbednost-4.html", "test-bezbednost-5.html", "test-bezbednost-6.html", "test-bezbednost-7.html", "test-bezbednost-8.html", "aplikacija.html", "za-proektot.html", "alatki.html", "alatki.css", "alatki.js", "ph.js", "imenuvanje.js", "imenuvanje-data.js", "imenuvanje.css", "bezbednost.js", "bezbednost.css", "reakcii.js", "anjoni-data.js", "analitika.js", "epruveta.js", "model.js", "instrumentalna.js", "merenje.js", "titracija.js", "titracija.css", "hromatografija.js", "hromatografija.css", "hr-tlc.js", "hr-column.js", "hr-gc.js", "hr-hplc.js", "masen.js", "masen.css", "masen-smiles.js", "smiles-drawer.min.js", "ezero.js", "ezero.css", "simetrija-data.js", "simetrija.js", "simetrija.css",
  "style.css", "mobile.css", "mobile.js", "app.js", "common.js", "feedback.js", "chemists.js", "today.js",
  "questions.js", "quiz.js", "anagram-words.js", "anagram.js",
  "krstozbor.js", "krstozbor.css", "krstozbor-data.js", "elements.js", "memory.js", "equations.js", "balance.js", "hangman.js", "ioni.js", "begstvo.js", "analiticka-testovi.js", "an1-mensura.png", "an1-menisk.png", "an3-sistematska-a.png", "an3-sistematska-b.png", "an4-koprecipitacija.jpeg", "an4-koloid.png", "an5-dijagram.png", "kv4-q17.png", "testovi-analiticka.html", "test-kvalitativna-4.html", "test-analiticka-1.html", "test-analiticka-2.html", "test-analiticka-3.html", "test-analiticka-4.html", "test-analiticka-5.html", 
  "qa-scheme.js", "qa-questions.js", "qa-quiz.js", "qa-scheme-answer.png", "organska-questions.js", "bezbednost-questions.js", "bez-q1.png", "bez-q5.png", "bez-z1.png", "bez-z2.png", "bez-z3.png", "bez-z4.png", "bez-z5.png", "bez-z6.png", "bez-z7.png", "bez-z8.png", "bez-k-a1.png", "bez-k-a2.png", "bez-k-a3.png", "bez-k-a4.png", "bez-k-a5.png", "bez-k-a6.png", "bez-k-a7.png", "bez-k-a8.png", "bez-k-a9.png", "bez-k-a10.png", "bez-k-b1.png", "bez-k-b2.png", "bez-k-b3.png", "bez-k-b4.png", "bez-k-b5.png", "bez-k-b6.png", "bez-k-b7.png", "bez-k-b8.png", "bez-k-b9.png", "bez-k-b10.png", "bez-k-g1.png", "bez-k-p1.png", "bez-k-p2.png",
  "org-q1.jpg", "org-q2.png", "org-q3.jpg", "org-q4.jpg", "org-q5.jpg", "org-q6.jpg", "org-q7.jpg", "org-q8.jpg",
  "org-q9.jpg", "org-q10.jpg", "org-q12.png", "org-q14.jpg",
  "instrumentalni-testovi.js", "ia-spektri.png", "ia-titracija-1.png", "ia-titracija-2.png", "ia-edna-1.png", "ia-edna-2.png", "ia-krivi-1.png", "ia-krivi-2.png", "rezultati.js", "test-instrumentalni-1.html", "test-instrumentalni-2.html", "test-instrumentalni-3.html", "ia-titracija-3.png", "ia-krivi-3.png", "testovi-instrumentalni.html",
  "testovi-kvalitativna.html", "test-kvalitativna-2.html", "test-kvalitativna-3.html", "kvalitativna-testovi.js", "kv2-q16.png", "kv2-q21.png",
  "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(FILES.map(f => c.add(f))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Прво мрежа (за да има најнова верзија), ако нема интернет — од меморијата
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then(r => r || (req.mode === "navigate" ? caches.match("index.html") : undefined)))
  );
});
