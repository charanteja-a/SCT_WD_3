const quizData = [
  { 
    type: "single", 
    question: "Which animal is called the king of jungle?", 
    options: ["Elephant", "Tiger", "Lion", "Zebra"], 
    answer: "Lion" 
  },
  { 
    type: "single", 
    question: "Who is known as the Father of Modern Physics?", 
    options: ["Ernest Rutherford", "Albert Einstein", "Lai robert", "Jane Austen"], 
    answer: "Albert Einstein" 
  },
  { 
    type: "single", 
    question: "Which planet is known as the Red Planet?", 
    options: ["Earth", "Venus", "Saturn", "Mars"], 
    answer: "Mars" 
  },
  { 
    type: "multi", 
    question: "Select all prime numbers:", 
    options: ["2", "3", "4", "5"], 
    answer: ["2", "3", "5"] 
  },
  { 
    type: "fill", 
    question: "Fill in the blank: The largest planet in our solar system is _____.", 
    answer: "jupiter" 
  }
];

let currentQ = 0, score = 0, timer, timeLeft = 15;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const submitBtn = document.getElementById("submitBtn");
const resultEl = document.getElementById("result");
const progressEl = document.getElementById("progress");
const timerLabel = document.getElementById("timerLabel");

function loadQuestion() {
  resetTimer();
  const qData = quizData[currentQ];
  questionEl.textContent = qData.question;
  optionsEl.innerHTML = "";

  if (qData.type === "single") {
    qData.options.forEach(opt => {
      optionsEl.innerHTML += `<div class='option'><input type='radio' name='answer' value='${opt}'> ${opt}</div>`;
    });
  } else if (qData.type === "multi") {
    qData.options.forEach(opt => {
      optionsEl.innerHTML += `<div class='option'><input type='checkbox' value='${opt}'> ${opt}</div>`;
    });
  } else if (qData.type === "fill") {
    optionsEl.innerHTML = `<input type='text' id='fillInput' placeholder='Type your answer here'>`;
  }
  startTimer();
}

function checkAnswer() {
  const qData = quizData[currentQ];
  let userAns;

  if (qData.type === "single") {
    const selected = document.querySelector("input[name='answer']:checked");
    userAns = selected ? selected.value : null;
    if (userAns === qData.answer) score++;
  } else if (qData.type === "multi") {
    const selected = Array.from(document.querySelectorAll("input[type='checkbox']:checked")).map(cb => cb.value);
    if (JSON.stringify(selected.sort()) === JSON.stringify(qData.answer.sort())) score++;
  } else if (qData.type === "fill") {
    userAns = document.getElementById("fillInput").value.trim();
    if (userAns.toLowerCase() === qData.answer.toLowerCase()) score++;
  }

  nextQuestion();
}

function nextQuestion() {
  clearInterval(timer);
  currentQ++;
  if (currentQ < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionEl.classList.add("hidden");
  optionsEl.classList.add("hidden");
  submitBtn.classList.add("hidden");
  progressEl.parentElement.classList.add("hidden");
  timerLabel.classList.add("hidden");

  let stars = "⭐".repeat(score) + "☆".repeat(quizData.length - score);
  resultEl.classList.remove("hidden");
  resultEl.innerHTML = `<p class='score'>Your Score: ${score}/${quizData.length}</p><div class='stars'>${stars}</div>`;
}

// Timer
function startTimer() {
  timeLeft = 15;
  timerLabel.textContent = `⏳ Time Left: ${timeLeft}s`;
  progressEl.style.transform = "scaleX(1)";
  
  timer = setInterval(() => {
    timeLeft--;
    timerLabel.textContent = `⏳ Time Left: ${timeLeft}s`;
    progressEl.style.transform = `scaleX(${timeLeft / 15})`;
    
    if (timeLeft <= 0) {
      nextQuestion();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
}

submitBtn.addEventListener("click", checkAnswer);
loadQuestion();
