// ===== Háttérzene (autoplay + toggle + villogó jelzés) =====
const bgMusic = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

if (bgMusic && musicBtn) {
  bgMusic.volume = 0.2;

  window.addEventListener('load', () => {
    bgMusic.muted = false;
    bgMusic.play()
      .then(() => {
        musicBtn.textContent = "🎵 Zene: BE";
        musicBtn.classList.remove("music-hint");
      })
      .catch(() => {
        musicBtn.textContent = "🎵 Zene: KI";
        musicBtn.classList.add("music-hint");
      });
  });

  musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.muted = false;
      bgMusic.play().then(() => {
        musicBtn.textContent = "🎵 Zene: BE";
        musicBtn.classList.remove("music-hint");
      }).catch(() => { musicBtn.textContent = "🎵 Zene: KI"; });
    } else {
      bgMusic.pause();
      musicBtn.textContent = "🎵 Zene: KI";
    }
  });
}

// ===== Kis segédfüggvény két független idézet-carouselhez =====
function makeCarousel({quotes, textId, prevId, nextId, intervalMs=6000}) {
  const textEl = document.getElementById(textId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  if (!textEl) return;

  let idx = 0;
  const show = (i) => {
    idx = (i + quotes.length) % quotes.length;
    textEl.classList.remove('fade-in'); void textEl.offsetWidth;
    textEl.textContent = quotes[idx];
    textEl.classList.add('fade-in');
  };
  const next = () => show(idx + 1);
  const prev = () => show(idx - 1);

  if (nextBtn) nextBtn.addEventListener('click', next);
  if (prevBtn) prevBtn.addEventListener('click', prev);
  setInterval(next, intervalMs);

  show(0); // első megjelenítés
}

// ===== Avicii gondolatok (idézetek tőle) – carousel =====
makeCarousel({
  quotes: [
    "Egyszer magad mögött hagyod ezt a világot, szóval emlékezetes életet élj!",
    "Az élet egy játék mindenki számára, és a szeretet a fődíj!",
    "Megpróbáltam cipelni a világ súlyát, de csak két kezem van.",
    "Mindig vannak utálók, mindegy, mit teszel – egyszer azért panaszkodnak, hogy minden ugyanúgy hangzik, máskor azért, mert túl különleges.",
    "Nem tudom megmondani, hol végződik az utazás, de azt igen, hogy hol kezdődik.",
    "Imádok DJ lenni, tényleg. Minden velejáróját imádom; vicces és valahogy elbűvölő."
  ],
  textId: "quote-text-avicii",
  prevId: "prev-quote-avicii",
  nextId: "next-quote-avicii",
  intervalMs: 6000
});

// ===== Rajongói gondolatok – carousel =====
makeCarousel({
  quotes: [
    "„Avicii zenéje tanított meg hinni abban, hogy a zene képes összekötni a világot.”",
    "„A Wake Me Up mindig emlékeztet arra, hogy sosem vagyok egyedül.”",
    "„Az ő dallamai vezettek el az EDM világába.”",
    "„A zenéje mindig erőt adott a nehéz időkben.”",
    "„Avicii nélkül nem kezdtem volna el producerkedni.”"
  ],
  textId: "quote-text",
  prevId: "prev-quote",
  nextId: "next-quote",
  intervalMs: 6000
});

// ===== Rövid kliprészletek (Levels / Wake Me Up) =====
const audioLevels = document.getElementById('audio-levels');
const audioWMU = document.getElementById('audio-wmu');

const playLevelsBtn = document.getElementById('play-levels');
if (playLevelsBtn && audioLevels) {
  playLevelsBtn.addEventListener('click', () => {
    try { if (audioWMU) audioWMU.pause(); audioLevels.currentTime = 0; audioLevels.play(); } catch (e) {}
  });
}
const playWMUBtn = document.getElementById('play-wmu');
if (playWMUBtn && audioWMU) {
  playWMUBtn.addEventListener('click', () => {
    try { if (audioLevels) audioLevels.pause(); audioWMU.currentTime = 0; audioWMU.play(); } catch (e) {}
  });
}

// ===== Kvíz (dinamikus értékelés: bármennyi kérdés) =====
const quizForm = document.getElementById('quiz-form');
const quizResult = document.getElementById('quiz-result');

if (quizForm) {
  quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(quizForm);
    let total = 0, correct = 0;
    for (let [, value] of data.entries()) { total++; correct += Number(value); }
    if (quizResult) {
      quizResult.textContent = `Eredmény: ${correct} / ${total}`;
      quizResult.className = "pill " + (correct >= total / 2 ? "ok" : "warn");
    }
  });
  const resetBtn = document.getElementById('reset-quiz');
  if (resetBtn && quizResult) {
    resetBtn.addEventListener('click', () => {
      quizForm.reset();
      quizResult.textContent = "";
      quizResult.className = "pill";
    });
  }
}

// ===== Hash navigáció: fókusz és finom scroll =====
window.addEventListener('hashchange', () => {
  const id = location.hash.replace('#', '');
  if (!id) return;
  const el = document.getElementById(id);
  if (el) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); el.scrollIntoView({ behavior: 'smooth' }); }
});
