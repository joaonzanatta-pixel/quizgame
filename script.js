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

const quizQuestion = [
    {
        question: "What is the capital of france?",
        answers: [
            { text: "London", correct:false},
            { text: "Berlin", correct:false},
            { text: "Paris", correct:true},
            { text: "Madrid", correct:false},
        ],
    },
    {
        question: "Which planet is know as the Red Planet?",
        answers: [
        { text: "Venus", correct:false},
        { text: "Mars", correct:true},
        { text: "Jupter", correct:false},
        { text: "Saturn", correct:false},
        ],
    },
    {
        question: "Which is the largest ocean on Earth?",
        answers: [
            {text: "Atlantic Ocean", correct:false},
            {text: "Indian Ocean", correct:false},
            {text: "Artic Ocean", correct:false},
            {text: "Pacific Ocean", correct:true},
        ],
    },
    {
        question: "Which of these is NOT a programing language?",
        answers: [
            {text: "Java", correct:false},
            {text: "Python", correct:false},
            {text: "HTML", correct:true},
            {text: "JavaScript", correct:false},

        ],
    },

    {
        question: "what is the chemical sybol for gold?",
        answers: [
            {text: "Go", correct:false},
            {text: "Dg", correct:false},
            {text: "Au", correct:true},
            {text: "Ag", correct:false},
        ],
    },
]


// QUIZ STATE VARS

    let currentQuestionIndex = 0;
    let score = 0;
    let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestion.length;
maxScoreSpan.textContent = quizQuestion.length

//event listeners

startButton.addEventListener("click", startQuiz)
restartButton.addEventListener("click", restartQuiz)

function startQuiz() {
    //reset vars
    currentQuestionIndex=0
    scoreSpan.textContent = 0
    startScreen.classList.remove("active")
    quizScreen.classList.add("active")

    showQuestion()
}

function showQuestion() {
    // 1. Reset: Limpa a tela ANTES de começar a criar os novos botões
    answersDisabled = false;
    answersContainer.innerHTML = ""; 
    
    // 2. Pega a pergunta atual
    const currentQuestion = quizQuestion[currentQuestionIndex];
    
    // 3. Atualiza os textos (Pergunta e Número da questão)
    questionText.textContent = currentQuestion.question;
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    // 4. Cria os botões (APENAS UMA VEZ)
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answers-btn"); // Cuidado: no seu código estava "answert-btn" com T

        // Guarda se é correto ou não dentro do botão (útil para o CSS depois)
        button.dataset.correct = answer.correct;

        button.addEventListener("click", () => {
            selectAnswer(answer, button);
        });

        answersContainer.appendChild(button);
    });

    // 5. Atualiza a barra de progresso
    const progressPorcent = (currentQuestionIndex / quizQuestion.length) * 100;
    progressBar.style.width = progressPorcent + "%";
    
    // FIM DA FUNÇÃO AQUI! Não coloque innerHTML = "" depois disso.
}

function selectAnswer(answer, selectedButton) {
    if (answersDisabled) return; // Se já clicou, não faz nada
    answersDisabled = true;      // Trava novos cliques

    // 1. Verifica se a resposta está correta
    if (answer.correct) {
        selectedButton.classList.add("correct"); // Pinta de verde
        score++;                                 // Aumenta o ponto
        scoreSpan.textContent = score;           // Atualiza o placar na tela
    } else {
        selectedButton.classList.add("incorrect"); // Pinta de vermelho
    }

    // 2. Espera 1 segundo (1000ms) para o usuário ver a cor, e passa de fase
    setTimeout(() => {
        currentQuestionIndex++; // Vai para o próximo índice da lista

        if (currentQuestionIndex < quizQuestion.length) {
            showQuestion(); // Mostra a próxima pergunta
        } else {
            showResult();   // Se acabaram as perguntas, mostra o resultado final
        }
    }, 1000);
}
    function showResult() {

       quizScreen.classList.remove("active");
       resultScreen.classList.add("active");

       finalScoreSpan.textContent = score;

       if (score >= 3) {

        resultMessage.textContent = "Verry well! Keep studing..."
       } else {

        resultMessage.textContent = "Perfect! You are a Legend!"
       }

    }       

    function restartQuiz() {

        resultScreen.classList.remove("active")
        startScreen.classList.add("active");
        currentQuestionIndex = 0;
        score = 0;

        
      
    }


       