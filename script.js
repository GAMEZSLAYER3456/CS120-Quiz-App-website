// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "Who is the Father of Computers?",
    answers: [
      { text: "Elon Musk", correct: false },
      { text: "Bill Gates", correct: false },
      { text: "Charles Babbage", correct: true },
      { text: "Mark Zuggabage", correct: false },
    ],
  },
  {
    question: "A step by step procedure used to solve a problem is called?",
    answers: [
      { text: "Arithmetic Login Unit", correct: false },
      { text: "Algorithms", correct: true },
      { text: "Sequential Access", correct: false },
      { text: "Programming", correct: false },
    ],
  },
  {
    question: "What does ISP stands for?",
    answers: [
      { text: "Internal server Provider", correct: false },
      { text: "Integrated Service Proccesses", correct: false },
      { text: "Internal Service Prover", correct: false },
      { text: "Internet Service Provider", correct: true },
    ],
  },
  {
    question: "The Fifth Generation Computers used_____for Circulty?",
    answers: [
      { text: "Integrated Circults Chip", correct: false },
      { text: "Large Scale Intergrated", correct: false },
      { text: "Super Large Scale Integrated", correct: true },
      { text: "Very Large Scale Intergrated", correct: false },
    ],
  },
  {
    question:
      "Which of the following is not a Components of Computer Hardware?",
    answers: [
      { text: "Input/Output Unit", correct: false },
      { text: "CPU", correct: false },
      { text: "Data", correct: true },
      { text: "Memory Unit", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! Next time you will not!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! You think it's Easy!";
  } else {
    resultMessage.textContent = "Keep studying! You Think it's easy!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
