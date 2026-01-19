const questions = [
  { question: "Which is the largest animal in the world?", answers: [{ text: "Shark", correct: false }, { text: "Blue Whale", correct: true }, { text: "Elephant", correct: false }, { text: "Giraffe", correct: false }] },
  { question: "Which planet is known as the Red Planet?", answers: [{ text: "Venus", correct: false }, { text: "Mars", correct: true }, { text: "Jupiter", correct: false }, { text: "Saturn", correct: false }] },
  { question: "Who painted the 'Mona Lisa'?", answers: [{ text: "Vincent van Gogh", correct: false }, { text: "Pablo Picasso", correct: false }, { text: "Leonardo da Vinci", correct: true }, { text: "Claude Monet", correct: false }] },
  { question: "In which year did World War II end?", answers: [{ text: "1945", correct: true }, { text: "1939", correct: false }, { text: "1918", correct: false }, { text: "1950", correct: false }] },
  { question: "What is the smallest country in the world?", answers: [{ text: "Monaco", correct: false }, { text: "Malta", correct: false }, { text: "Vatican City", correct: true }, { text: "San Marino", correct: false }] },
  { question: "What is the capital city of Japan?", answers: [{ text: "Seoul", correct: false }, { text: "Beijing", correct: false }, { text: "Tokyo", correct: true }, { text: "Bangkok", correct: false }] },
  { question: "Which element has the chemical symbol 'O'?", answers: [{ text: "Gold", correct: false }, { text: "Oxygen", correct: true }, { text: "Silver", correct: false }, { text: "Iron", correct: false }] },
  { question: "Who developed the theory of relativity?", answers: [{ text: "Isaac Newton", correct: false }, { text: "Albert Einstein", correct: true }, { text: "Nikola Tesla", correct: false }, { text: "Galileo Galilei", correct: false }] },
  { question: "What is the longest river in the world?", answers: [{ text: "Amazon", correct: false }, { text: "Nile", correct: true }, { text: "Mississippi", correct: false }, { text: "Yangtze", correct: false }] },
  { question: "Which ocean is the largest on Earth?", answers: [{ text: "Atlantic", correct: false }, { text: "Indian", correct: false }, { text: "Pacific", correct: true }, { text: "Arctic", correct: false }] },
  { question: "What is the hardest natural substance on Earth?", answers: [{ text: "Gold", correct: false }, { text: "Iron", correct: false }, { text: "Diamond", correct: true }, { text: "Platinum", correct: false }] },
  { question: "Which country is home to the Kangaroo?", answers: [{ text: "Brazil", correct: false }, { text: "South Africa", correct: false }, { text: "Australia", correct: true }, { text: "India", correct: false }] },
  { question: "How many continents are there?", answers: [{ text: "5", correct: false }, { text: "6", correct: false }, { text: "7", correct: true }, { text: "8", correct: false }] },
  { question: "Which is the main gas in Earth's atmosphere?", answers: [{ text: "Oxygen", correct: false }, { text: "Nitrogen", correct: true }, { text: "Carbon Dioxide", correct: false }, { text: "Hydrogen", correct: false }] },
  { question: "Who wrote 'Romeo and Juliet'?", answers: [{ text: "Charles Dickens", correct: false }, { text: "William Shakespeare", correct: true }, { text: "Mark Twain", correct: false }, { text: "Jane Austen", correct: false }] },
  { question: "What is the capital of France?", answers: [{ text: "Berlin", correct: false }, { text: "Madrid", correct: false }, { text: "Paris", correct: true }, { text: "Rome", correct: false }] },
  { question: "What is the boiling point of water?", answers: [{ text: "50°C", correct: false }, { text: "100°C", correct: true }, { text: "150°C", correct: false }, { text: "200°C", correct: false }] },
  { question: "Which animal is known as the 'King of the Jungle'?", answers: [{ text: "Elephant", correct: false }, { text: "Tiger", correct: false }, { text: "Lion", correct: true }, { text: "Cheetah", correct: false }] },
  { question: "How many legs does a spider have?", answers: [{ text: "6", correct: false }, { text: "8", correct: true }, { text: "10", correct: false }, { text: "12", correct: false }] },
  { question: "Which fruit is known for having its seeds on the outside?", answers: [{ text: "Apple", correct: false }, { text: "Strawberry", correct: true }, { text: "Banana", correct: false }, { text: "Grape", correct: false }] },
  { question: "What is the square root of 64?", answers: [{ text: "6", correct: false }, { text: "7", correct: false }, { text: "8", correct: true }, { text: "9", correct: false }] },
  { question: "Which planet is closest to the Sun?", answers: [{ text: "Venus", correct: false }, { text: "Mercury", correct: true }, { text: "Earth", correct: false }, { text: "Mars", correct: false }] },
  { question: "What is the currency of the USA?", answers: [{ text: "Euro", correct: false }, { text: "Dollar", correct: true }, { text: "Yen", correct: false }, { text: "Pound", correct: false }] },
  { question: "Who was the first man to step on the Moon?", answers: [{ text: "Buzz Aldrin", correct: false }, { text: "Neil Armstrong", correct: true }, { text: "Yuri Gagarin", correct: false }, { text: "Elon Musk", correct: false }] },
  { question: "What language is spoken in Brazil?", answers: [{ text: "Spanish", correct: false }, { text: "Portuguese", correct: true }, { text: "English", correct: false }, { text: "French", correct: false }] },
  { question: "How many colors are in a rainbow?", answers: [{ text: "5", correct: false }, { text: "6", correct: false }, { text: "7", correct: true }, { text: "8", correct: false }] },
  { question: "Which organ pumps blood in the human body?", answers: [{ text: "Brain", correct: false }, { text: "Lungs", correct: false }, { text: "Heart", correct: true }, { text: "Liver", correct: false }] },
  { question: "In which continent is the Sahara Desert?", answers: [{ text: "Asia", correct: false }, { text: "Africa", correct: true }, { text: "Europe", correct: false }, { text: "South America", correct: false }] },
  { question: "What is the chemical symbol for Water?", answers: [{ text: "CO2", correct: false }, { text: "H2O", correct: true }, { text: "O2", correct: false }, { text: "NaCl", correct: false }] },
  { question: "Which instrument is used to see stars?", answers: [{ text: "Microscope", correct: false }, { text: "Telescope", correct: true }, { text: "Stethoscope", correct: false }, { text: "Periscope", correct: false }] }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer_buttons");
const nextButton = document.getElementById("next_btn");

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];
let timer;
let timeLeft = 15;

function startQuiz() {
  shuffledQuestions = questions.sort(() => Math.random() - 0.5).slice(0, 10);
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  startTimer();
  let currentQuestion = shuffledQuestions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButton.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  clearInterval(timer);
  nextButton.style.display = "none";
  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}

function startTimer() {
  timeLeft = 15;
  // Opcional: Adicione um elemento no HTML <p id="timer"></p> para mostrar os segundos
  const timerDisplay = document.getElementById("timer");
  if(timerDisplay) timerDisplay.innerHTML = `Time left: ${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    if(timerDisplay) timerDisplay.innerHTML = `Time left: ${timeLeft}s`;
    
    if (timeLeft <= 0) {
      clearInterval(timer);
      handleTimeout();
    }
  }, 1000);
}

function handleTimeout() {
  Array.from(answerButton.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function selectAnswer(e) {
  clearInterval(timer);
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButton.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  
  // Lógica do High Score
  const highScore = localStorage.getItem("quizHighScore") || 0;
  if (score > highScore) {
    localStorage.setItem("quizHighScore", score);
  }
  const currentBest = localStorage.getItem("quizHighScore");

  questionElement.innerHTML = `You scored ${score} out of 10!<br>Your best: ${currentBest}`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < shuffledQuestions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < shuffledQuestions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();