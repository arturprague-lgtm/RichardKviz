const quiz = [
  {
    question: 'Jak se česky řekne "fox"?',
    answers: [
      { text: "vlk", correct: false },
      { text: "liška", correct: true },
      { text: "oranžový lesní detektiv", correct: false },
    ],
  },
  {
    question: "Kde liška nejčastěji žije?",
    answers: [
      { text: "v moři", correct: false },
      { text: "v malém bytě s balkonem", correct: false },
      { text: "v lese", correct: true },
    ],
  },
  {
    question: "Čím se liška hlavně živí?",
    answers: [
      { text: "malými savci, ptáky a hmyzem", correct: true },
      { text: "jen trávou a listím", correct: false },
      { text: "palačinkami s marmeládou", correct: false },
    ],
  },
  {
    question: "Jaký ocas má liška obecná?",
    answers: [
      { text: "krátký a holý", correct: false },
      { text: "dlouhý a huňatý", correct: true },
      { text: "ocas s dálkovým ovládáním", correct: false },
    ],
  },
  {
    question: "Kdy je liška nejčastěji aktivní?",
    answers: [
      { text: "hlavně v poledne", correct: false },
      { text: 'když někdo řekne "svačina"', correct: false },
      { text: "večer a v noci", correct: true },
    ],
  },
  {
    question: "Jak se česky nazývá mládě lišky?",
    answers: [
      { text: "liščátko", correct: true },
      { text: "telátko", correct: false },
      { text: "liščí brambora", correct: false },
    ],
  },
  {
    question: "K čemu lišce pomáhá výborný sluch?",
    answers: [
      { text: "plavat rychleji v řece", correct: false },
      { text: "najít kořist i pod sněhem nebo trávou", correct: true },
      { text: "slyšet, kdy se vaří čaj", correct: false },
    ],
  },
  {
    question: "Jaká barva je typická pro lišku obecnou?",
    answers: [
      { text: "jasně modrá", correct: false },
      { text: "duhová s puntíky", correct: false },
      { text: "rezavá až oranžová", correct: true },
    ],
  },
  {
    question: 'Co znamená české rčení "mazaný jako liška"?',
    answers: [
      { text: "chytrý a vychytralý", correct: true },
      { text: "velmi pomalý", correct: false },
      { text: "umí mazat máslo bez nože", correct: false },
    ],
  },
  {
    question: "Proč se liška může objevovat blízko měst?",
    answers: [
      { text: "staví si hnízdo na komíně", correct: false },
      { text: "hledá potravu", correct: true },
      { text: "jde do kina na večerní představení", correct: false },
    ],
  },
];

const questionText = document.querySelector("#questionText");
const progressText = document.querySelector("#progressText");
const statusText = document.querySelector("#statusText");
const answersEl = document.querySelector("#answers");
const nextBtn = document.querySelector("#nextBtn");
const restartBtn = document.querySelector("#restartBtn");
const foxMascot = document.querySelector("#foxMascot");
const homeShell = document.querySelector("#homeShell");
const bookShell = document.querySelector("#bookShell");
const quizShell = document.querySelector("#quizShell");
const startQuizBtn = document.querySelector("#startQuizBtn");
const openBookBtn = document.querySelector("#openBookBtn");
const openQuizBtn = document.querySelector("#openQuizBtn");
const homeButtons = document.querySelectorAll("[data-home]");

let current = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const item = quiz[current];
  answered = false;
  foxMascot.classList.remove("happy", "sad");
  nextBtn.disabled = true;
  nextBtn.textContent = current === quiz.length - 1 ? "Výsledek" : "Další";
  progressText.textContent = `${current + 1} / ${quiz.length}`;
  statusText.textContent = "Vyber jednu odpověď";
  questionText.textContent = item.question;
  answersEl.innerHTML = "";

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.innerHTML = `<span class="letter">${String.fromCharCode(65 + index)}</span><span>${answer.text}</span>`;
    button.style.animationDelay = `${index * 70}ms`;
    button.addEventListener("click", () => chooseAnswer(button, answer.correct));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(button, isCorrect) {
  if (answered) return;
  answered = true;
  nextBtn.disabled = false;

  if (isCorrect) {
    score += 1;
    statusText.textContent = "Správně";
    button.classList.add("correct");
    foxMascot.classList.add("happy");
    launchConfetti();
  } else {
    statusText.textContent = "Skoro. Správná odpověď je označena.";
    button.classList.add("incorrect");
    foxMascot.classList.add("sad");
  }

  [...answersEl.children].forEach((answerButton, index) => {
    answerButton.disabled = true;
    if (quiz[current].answers[index].correct) {
      answerButton.classList.add("correct");
    }
  });
}

function launchConfetti() {
  const layer = document.createElement("div");
  layer.className = "confetti-layer";
  const symbols = ["★", "✦", "●", "◆"];

  for (let index = 0; index < 20; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = symbols[index % symbols.length];
    piece.style.setProperty("--x", `${Math.random() * 420 - 210}px`);
    piece.style.setProperty("--y", `${Math.random() * -260 - 40}px`);
    piece.style.left = `${35 + Math.random() * 30}%`;
    piece.style.animationDelay = `${Math.random() * 120}ms`;
    layer.appendChild(piece);
  }

  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1000);
}

function renderResult() {
  foxMascot.classList.remove("sad");
  foxMascot.classList.add("happy");
  progressText.textContent = `${score} / ${quiz.length}`;
  statusText.textContent = "Hotovo";
  questionText.textContent = `Máš ${score} z ${quiz.length} bodů.`;
  answersEl.innerHTML = "";

  const summary = document.createElement("div");
  summary.className = "answer correct";
  summary.innerHTML = `<span class="letter">✓</span><span>${
    score >= 8
      ? "Výborně, lišky tě skoro nemůžou překvapit."
      : score >= 5
        ? "Dobrý výsledek. Ještě pár otázek a bude to paráda."
        : "Nevadí. Dej si další pokus a liška bude tvoje kamarádka."
  }</span>`;
  answersEl.appendChild(summary);
  nextBtn.disabled = true;
}

function showHome() {
  homeShell.classList.remove("is-hidden");
  bookShell.classList.add("is-hidden");
  quizShell.classList.add("is-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showBook() {
  homeShell.classList.add("is-hidden");
  bookShell.classList.remove("is-hidden");
  quizShell.classList.add("is-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showQuiz() {
  homeShell.classList.add("is-hidden");
  bookShell.classList.add("is-hidden");
  quizShell.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

nextBtn.addEventListener("click", () => {
  if (current < quiz.length - 1) {
    current += 1;
    renderQuestion();
  } else {
    renderResult();
  }
});

startQuizBtn.addEventListener("click", () => {
  showQuiz();
});

openBookBtn.addEventListener("click", showBook);
openQuizBtn.addEventListener("click", showQuiz);

homeButtons.forEach((button) => {
  button.addEventListener("click", showHome);
});

restartBtn.addEventListener("click", () => {
  current = 0;
  score = 0;
  renderQuestion();
});

renderQuestion();
