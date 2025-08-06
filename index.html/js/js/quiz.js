const lang = new URLSearchParams(window.location.search).get('lang') || 'uz';
const quizData = questions[lang];
let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = quizData[currentQuestion];
  document.getElementById('question-title').textContent = q.question;
  const answersDiv = document.getElementById('answers');
  answersDiv.innerHTML = '';

  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(idx);
    btn.style.margin = "5px";
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const correct = quizData[currentQuestion].correct;
  if (selected === correct) {
    score += 10;
    alert("✅ To‘g‘ri javob!");
  } else {
    alert("❌ Noto‘g‘ri. To‘g‘ri javob: " + quizData[currentQuestion].options[correct]);
  }
  document.getElementById('score').textContent = `Ball: ${score}`;
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion >= quizData.length) {
    alert("🎉 Test tugadi. Yakuniy ball: " + score);
    currentQuestion = 0;
    score = 0;
  }
  loadQuestion();
}

function watchAd() {
  alert("🎥 Reklama ko‘rilmoqda... (simulyatsiya)");
  score += 5;
  document.getElementById('score').textContent = `Ball: ${score}`;
}

window.onload = loadQuestion;
