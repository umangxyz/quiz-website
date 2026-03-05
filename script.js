const questions = [
{
question: "What is the capital of India?",
options: ["Mumbai","Delhi","Kolkata","Chennai"],
answer: "Delhi"
},
{
question: "HTML stands for?",
options: ["Hyper Text Markup Language","High Text Machine Language","Hyper Tabular Markup Language","None"],
answer: "Hyper Text Markup Language"
},
{
question: "Which language is used for styling web pages?",
options: ["HTML","CSS","Python","C++"],
answer: "CSS"
}
]

let currentQuestion = 0
let score = 0

const questionEl = document.getElementById("question")
const buttons = document.querySelectorAll(".btn")
const nextBtn = document.getElementById("next")
const scoreEl = document.getElementById("score")

function loadQuestion(){

let q = questions[currentQuestion]

questionEl.innerText = q.question

buttons.forEach((btn,index)=>{
btn.innerText = q.options[index]

btn.onclick = ()=>{
if(btn.innerText === q.answer){
score++
}

nextBtn.style.display = "block"
}
})

}

nextBtn.onclick = ()=>{
currentQuestion++

if(currentQuestion < questions.length){
loadQuestion()
nextBtn.style.display = "none"
}
else{
questionEl.innerText = "Quiz Finished"
document.querySelector(".options").style.display="none"
nextBtn.style.display="none"

scoreEl.innerText = "Your Score: " + score
}
}

loadQuestion()