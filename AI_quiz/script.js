const questions = [
  { q: 'p1?', a: ['1','2','3','4'], correct: 0 },
  { q: 'p2?', a: ['1','2','3','4'], correct: 1 },
  { q: 'p3?', a: ['1','2','3','4'], correct: 2 },
  { q: 'p4?', a: ['1','2','3','4'], correct: 0 }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const questionNumberEl = document.getElementById('question-number');
const scoreEl = document.getElementById('score');
const nextBtn = document.getElementById('nextBtn');
const restartBtn = document.getElementById('restartBtn');
const resultEl = document.getElementById('result');


const bgA = document.getElementById('bgA');
const bgB = document.getElementById('bgB');
let frontBg = bgA, backBg = bgB;


const bgImages = [
  'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1400&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80'
];

function changeBackground(index){
  if (!frontBg || !backBg) return;
  const url = `url("${bgImages[index % bgImages.length]}")`;
  backBg.style.backgroundImage = url;
  backBg.style.opacity = '1';
  frontBg.style.opacity = '0';
  // trocar referências
  const tmp = frontBg; frontBg = backBg; backBg = tmp;
}

function renderQuestion(){
  const item = questions[current];
  questionEl.textContent = item.q;
  answersEl.innerHTML = '';
  item.a.forEach((text, idx) => {
    const btn = document.createElement('button');
    btn.className = 'answer';
    btn.type = 'button';
    btn.dataset.index = idx;
    btn.textContent = text;
    btn.addEventListener('click', selectAnswer);
    answersEl.appendChild(btn);
  });
  questionNumberEl.textContent = `Pergunta ${current+1}/${questions.length}`;
  scoreEl.textContent = `Acertos: ${score}`;
  nextBtn.disabled = true;
  resultEl.classList.add('hidden');
  changeBackground(current);
}

function selectAnswer(e){
  const btn = e.currentTarget;
  const chosen = Number(btn.dataset.index);
  const correctIdx = questions[current].correct;


  Array.from(answersEl.children).forEach(b => {
    b.classList.add('disabled');
    b.disabled = true;
    if (Number(b.dataset.index) === correctIdx) b.classList.add('correct');
  });

  if (chosen === correctIdx){
    btn.classList.add('correct');
    score++;
    scoreEl.textContent = `Acertos: ${score}`;
  } else {
    btn.classList.add('wrong');
  }

  nextBtn.disabled = false;
}

function nextQuestion(){
  current++;
  if (current >= questions.length){
    showResult();
  } else {
    renderQuestion();
  }
}

function showResult(){
  questionEl.textContent = 'Quiz concluído!';
  answersEl.innerHTML = '';
  resultEl.classList.remove('hidden');
  resultEl.innerHTML = `Acertou ${score} de ${questions.length} perguntas.`;
  nextBtn.disabled = true;
}

function restart(){
  current = 0;
  score = 0;
  renderQuestion();
}

nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restart);


document.addEventListener('DOMContentLoaded', renderQuestion);
