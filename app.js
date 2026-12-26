const alphabetLessons = [
  ["A","Apel","🍎"],["B","Bola","⚽"],["C","Cicak","🦎"],["D","Dadu","🎲"],
  ["E","Enak","😋"],["F","Foto","📷"],["G","Gajah","🐘"],["H","Hujan","🌧️"],
  ["I","Ikan","🐟"],["J","Jeruk","🍊"],["K","Kucing","🐱"],["L","Lampu","💡"],
  ["M","Mobil","🚗"],["N","Nanas","🍍"],["O","Obat","🧴"],["P","Pisang","🍌"],
  ["Q","Qari","📖"],["R","Roti","🍞"],["S","Sapi","🐮"],["T","Topi","🧢"],
  ["U","Ular","🐍"],["V","Vas","🏺"],["W","Wortel","🥕"],["X","Xilofon","🎼"],
  ["Y","Yoyo","🪀"],["Z"," Zebra","🦓"]
];
const consonants = [
  ["B","🐝"],["C","🐱"],["D","🎲"],["F","🐟"],["G","🦒"],["H","🏠"],
  ["J","🧃"],["K","🐱"],["L","🦁"],["M","🐵"],["N","🍍"],["P","🐼"],
  ["R","🤖"],["S","🐍"],["T","🐯"],["V","🎻"],["W","🌊"],["Y","🪀"],["Z","🦓"]
];
const vowels = ["a","i","u","e","o"];
const syllableLessons = consonants.flatMap(([c,emoji]) =>
  vowels.map(v => [`${c.toLowerCase()}${v}`, `${c} + ${v}`, emoji])
);

const homePage = document.getElementById("homePage");
const lessonPage = document.getElementById("lessonPage");
const backButton = document.getElementById("backButton");
const title = document.getElementById("lessonTitle");
const eyebrow = document.getElementById("lessonEyebrow");
const subtitle = document.getElementById("lessonSubtitle");
const bigLetter = document.getElementById("bigLetter");
const exampleIcon = document.getElementById("exampleIcon");
const exampleText = document.getElementById("exampleText");
const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const soundCard = document.getElementById("soundCard");

let currentMode = "alphabet";
let currentIndex = 0;
let pageStack = [];

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("Maaf, fitur suara belum didukung browser ini. Coba buka dengan Chrome terbaru.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "id-ID";
  utterance.rate = 0.78;
  utterance.pitch = 1.08;
  window.speechSynthesis.speak(utterance);
}

function currentLessons() {
  return currentMode === "alphabet" ? alphabetLessons : syllableLessons;
}

function showHome(push = true) {
  if (push && !homePage.hidden) return;
  if (push && !lessonPage.hidden) pageStack.push({page:"lesson", mode:currentMode, index:currentIndex});
  homePage.hidden = false;
  lessonPage.hidden = true;
  backButton.hidden = true;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function openLesson(mode) {
  pageStack.push({page:"home"});
  currentMode = mode;
  currentIndex = 0;
  homePage.hidden = true;
  lessonPage.hidden = false;
  backButton.hidden = false;
  renderLesson();
}

function renderLesson() {
  const lessons = currentLessons();
  const item = lessons[currentIndex];
  const isAlphabet = currentMode === "alphabet";
  eyebrow.textContent = isAlphabet ? "KENALI HURUF" : "AYO MENGEJA";
  title.textContent = isAlphabet ? `Huruf ${item[0]}` : `Suku kata ${item[0]}`;
  subtitle.textContent = isAlphabet ? `Ayo kenali huruf ${item[0]}!` : `${item[1]}`;
  bigLetter.textContent = item[0];
  exampleIcon.textContent = item[2];
  exampleText.textContent = isAlphabet ? `${item[0]} untuk ${item[1].trim()}` : `${item[0]} — ${item[1]}`;
  progressText.textContent = `${currentIndex + 1} dari ${lessons.length}`;
  const percent = Math.round(((currentIndex + 1) / lessons.length) * 100);
  progressPercent.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;
  prevButton.disabled = currentIndex === 0;
  nextButton.disabled = currentIndex === lessons.length - 1;
  soundCard.setAttribute("aria-label", `Dengarkan ${item[0]}`);
}

function goBack() {
  if (pageStack.length === 0) {
    showHome(false);
    return;
  }
  const previous = pageStack.pop();
  if (previous.page === "home") {
    homePage.hidden = false;
    lessonPage.hidden = true;
    backButton.hidden = true;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    return;
  }
  currentMode = previous.mode;
  currentIndex = previous.index;
  homePage.hidden = true;
  lessonPage.hidden = false;
  backButton.hidden = false;
  renderLesson();
}

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => openLesson(button.dataset.go));
});
document.getElementById("brandHome").addEventListener("click", () => {
  pageStack = [];
  showHome(false);
});
backButton.addEventListener("click", goBack);
prevButton.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderLesson();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
});
nextButton.addEventListener("click", () => {
  if (currentIndex < currentLessons().length - 1) {
    currentIndex += 1;
    renderLesson();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
});
soundCard.addEventListener("click", () => {
  const item = currentLessons()[currentIndex];
  speak(currentMode === "alphabet" ? item[0] : item[0]);
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && "speechSynthesis" in window) window.speechSynthesis.cancel();
});
