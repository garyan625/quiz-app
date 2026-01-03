const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks and Text Markup Language"],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript"],
    answer: 1
  },
  {
    question: "Which is a JavaScript framework?",
    options: ["React", "Laravel", "Django"],
    answer: 0
  }
];

// declare slate variable

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

// load question

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 15;

  document.getElementById("next").style.display = "none";
  document.getElementById("skip").disabled = false;

  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.addEventListener("click", () => selectOption(index));
    optionsDiv.appendChild(btn);
  });

  startTimer();
}


function startTimer() {
  document.getElementById("timer").innerText = `Time: ${timeLeft}`;

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = `Time: ${timeLeft}`;

    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}

function selectOption(selectedIndex) {
  clearInterval(timer);

  const buttons = document.querySelectorAll("#options button");

  buttons.forEach((btn, index) => {
    btn.disabled = true;

    if (index === questions[currentQuestion].answer) {
      btn.classList.add("correct");
    }

    if (index === selectedIndex && index !== questions[currentQuestion].answer) {
      btn.classList.add("wrong");
    }
  });

  if (selectedIndex === questions[currentQuestion].answer) {
    score++;
  }

  document.getElementById("next").style.display = "block";
  document.getElementById("skip").disabled = true;
}


function nextQuestion(){
  currentQuestion++;
  if(currentQuestion < questions.length){
    loadQuestion();
  }
  else{
    showResult();
  }
}

function showResult() {
  document.getElementById("question").innerText = "Quiz Completed!";
  document.getElementById("options").innerHTML = "";
  document.getElementById("timer").style.display = "none";
  document.getElementById("score").innerText = `Your Score: ${score}/${questions.length}`;
}
document.getElementById("skip").addEventListener("click", () => {
  clearInterval(timer);
  nextQuestion();
});


loadQuestion();
document.getElementById("next").addEventListener("click", () => {
  clearInterval(timer);
  nextQuestion();
});
