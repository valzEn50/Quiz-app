







const questionTxt = document.querySelector('.question');
const answerCon= document.querySelector('.answers');
const next = document.getElementById('next');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
  currentQuestionIndex = 0;
  score = 0;
  next.textContent = 'Next';
  showQuestion();
}

function showQuestion(){
  resetState();
  let currentQuestion = questions[currentQuestionIndex]
  let currentQuestionNo = currentQuestionIndex + 1;
  questionTxt.textContent = `${currentQuestionNo}. ${currentQuestion.question}`;
  currentQuestion.answer.forEach(btn => {
    let button = document.createElement('button');
    button.textContent = btn.text;
    button.classList.add('answer');
    answerCon.appendChild(button);
  if(btn.correct){
    button.dataset.correct = btn.correct;
  }
  button.classList.add('enterAni');
  setInterval(() =>{
  button.classList.remove('enterAni');
  }, 626)
  button.addEventListener('click', selectCorrect)
  });
  
}

function resetState(){
  next.style.display = "none";
  while(answerCon.firstChild){
    answerCon.removeChild(answerCon.firstChild)
  }
}
function selectCorrect(e){
 let selected = e.target;
 let isCorrect = selected.dataset.correct === "true";
 if(isCorrect){
   selected.classList.add('correct');
   score++
 }else{
   selected.classList.add('wrong');
 }
 Array.from(answerCon.children).forEach(buttn => {
   if(buttn.dataset.correct === "true"){
     buttn.classList.add('correct');
   }
   buttn.disabled = true;
 })
 next.style.display = "inline-block";
}

function showScore(){
  resetState();
  questionTxt.textContent = `You scored ${score} out of ${questions.length}`;
  next.style.display = "block";
  next.textContent = 'Play Again!!'
}

function handleNext(){
  currentQuestionIndex++
  if(currentQuestionIndex < questions.length){
    showQuestion();
  }else{
    showScore();
  }
}

next.addEventListener('click', () => {
  if(currentQuestionIndex < questions.length){
    handleNext();
  }else{
    startQuiz();
  }
})



startQuiz();