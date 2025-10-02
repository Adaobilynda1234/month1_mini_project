const quizData = [
  {
    question: "What is the largest planet in our solar system?",
    options: ["Earth", "Jupiter", "Saturn", "Mars"],
    correct: 1,
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: [
      "Charles Dickens",
      "Jane Austen",
      "William Shakespeare",
      "Mark Twain",
    ],
    correct: 2,
  },
  {
    question: "What is the chemical symbol for water?",
    options: ["H2O", "CO2", "O2", "NaCl"],
    correct: 0,
  },
  {
    question: "Which continent is the largest by land area?",
    options: ["Africa", "North America", "Europe", "Asia"],
    correct: 3,
  },
  {
    question: "What is the speed of light in vacuum?",
    options: ["300,000 km/s", "150,000 km/s", "450,000 km/s", "200,000 km/s"],
    correct: 0,
  },
];

let currentQuestion = 0;
let score = 0;
let selectedOption = null;

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const nextBtn = document.getElementById("nextBtn");
const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const quizSection = document.getElementById("quizSection");
const resultSection = document.getElementById("resultSection");
const scoreDisplay = document.getElementById("scoreDisplay");
const resultMessage = document.getElementById("resultMessage");
const restartBtn = document.getElementById("restartBtn");

function loadQuestion() {
  const question = quizData[currentQuestion];
  questionText.textContent = question.question;
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${
    quizData.length
  }`;

  const progress = (currentQuestion / quizData.length) * 100;
  progressBar.style.width = progress + "%";

  optionsContainer.innerHTML = "";
  selectedOption = null;
  nextBtn.disabled = true;

  question.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.onclick = () => selectOption(index, btn);
    optionsContainer.appendChild(btn);
  });
}

function selectOption(index, btnElement) {
  const allOptions = document.querySelectorAll(".option-btn");
  allOptions.forEach((btn) => btn.classList.remove("selected"));

  btnElement.classList.add("selected");
  selectedOption = index;
  nextBtn.disabled = false;
}

function nextQuestion() {
  if (selectedOption === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  const percentage = (score / quizData.length) * 100;
  scoreDisplay.textContent = `${score}/${quizData.length}`;

  if (percentage >= 80) {
    resultMessage.textContent = "Excellent work! You really know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good job! Keep up the learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! A bit more practice will help!";
  } else {
    resultMessage.textContent =
      "Keep trying! Review the material and try again!";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedOption = null;

  resultSection.classList.add("hidden");
  quizSection.classList.remove("hidden");

  loadQuestion();
}

nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

loadQuestion();
