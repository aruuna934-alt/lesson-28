// Суроолордун базасы
const questions = [
    {
        question: "Интернектин атасы катары ким таанымал?",
        answers: [
            { text: "Билл Гейтс", correct: false },
            { text: "Тим Бернерс-Ли", correct: true },
            { text: "Стив Джобс", correct: false },
            { text: "Илон Маск", correct: false }
        ]
    },
    {
        question: "HTML бул эмне?",
        answers: [
            { text: "Программалоо тили", correct: false },
            { text: "Маалымат базасы", correct: false },
            { text: "Текстти белгилөөчү тил (Markup)", correct: true },
            { text: "Стиль файлы", correct: false }
        ]
    },
    {
        question: "Эң биринчи жасалма интеллект кайсы жылы сунушталган?",
        answers: [
            { text: "1956-жылы", correct: true },
            { text: "1991-жылы", correct: false },
            { text: "2005-жылы", correct: false },
            { text: "1980-жылы", correct: false }
        ]
    }
];

// Элементтерди алуу
const startBox = document.getElementById('start-box');
const quizBox = document.getElementById('quiz-box');
const resultBox = document.getElementById('result-box');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const questionCounter = document.getElementById('question-counter');
const timerProgress = document.getElementById('timer-progress');
const scoreText = document.getElementById('score-text');

// Үн эффекттерин түзүү (Аудио файлдар папкада болушу керек)
const correctSound = new Audio('correct.mp3');
const wrongSound = new Audio('wrong.mp3');
const victorySound = new Audio('victory.mp3');

let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 15;
let comboStreak = 0; // Катар туура жоопторду саноо

// Окуяларды угуу
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});
restartBtn.addEventListener('click', startQuiz);

function startQuiz() {
    startBox.classList.remove('active');
    resultBox.classList.remove('active');
    quizBox.classList.add('active');
    currentQuestionIndex = 0;
    score = 0;
    comboStreak = 0;
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(questions[currentQuestionIndex]);
    startTimer();
}

function showQuestion(question) {
    questionText.innerText = question.question;
    questionCounter.innerText = `Суроо: ${currentQuestionIndex + 1}/${questions.length}`;
    
    // Эгер комбо иштеп жатса, суроонун үстүнө кооз жазуу чыгарууга болот
    if (comboStreak >= 2) {
        questionCounter.innerHTML += ` <span style="color: #39ff14; font-weight: bold; text-shadow: 0 0 5px #39ff14;">COMBO X${comboStreak}!</span>`;
    }

    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('answer-btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    clearInterval(timer);
    timeLeft = 15;
    timerProgress.style.width = '100%';
    nextBtn.classList.add('hide');
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerProgress.style.width = (timeLeft / 15) * 100 + '%';
        if (timeLeft <= 0) {
            clearInterval(timer);
            comboStreak = 0; // Убакыт бүтсө комбо баштапкы абалга келет
            wrongSound.play();
            autoTimeOut();
        }
    }, 1000);
}

function selectAnswer(e) {
    clearInterval(timer);
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";
    
    if (correct) {
        score++;
        comboStreak++;
        correctSound.play(); // Туура жооптун үнү
    } else {
        comboStreak = 0; // Ката кетирсе комбо бузулат
        wrongSound.play(); // Ката жооптун үнү
    }
    
    Array.from(answerButtons.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === "true");
        button.disabled = true;
    });

    if (questions.length > currentQuestionIndex + 1) {
        nextBtn.classList.remove('hide');
    } else {
        setTimeout(showResult, 1500);
    }
}

function autoTimeOut() {
    Array.from(answerButtons.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === "true");
        button.disabled = true;
    });
    if (questions.length > currentQuestionIndex + 1) {
        nextBtn.classList.remove('hide');
    } else {
        setTimeout(showResult, 1500);
    }
}

function setStatusClass(element, correct) {
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

// Кибер-наамдарды аныктоо функциясы
function getCyberTitle(finalScore, totalQuestions) {
    const percentage = (finalScore / totalQuestions) * 100;
    if (percentage === 100) return "Жасалма Интеллекттин Кожоюну (God Mode) 👑";
    if (percentage >= 60) return "Кибер Султан (Advanced Hacker) ⚡";
    return "Санариптик Көчмөн (Cyber Noob) 🌐";
}

function showResult() {
    quizBox.classList.remove('active');
    resultBox.classList.add('active');
    victorySound.play(); // Оюн бүткөндөгү салтанаттуу үн
    
    const title = getCyberTitle(score, questions.length);
    scoreText.innerHTML = `
        Сиз ${questions.length} суроодон <b>${score}</b> упай топтодуңуз!<br>
        <span style="color: #00f3ff; font-weight: bold; display:inline-block; margin-top:15px;">Наамыңыз: ${title}</span>
    `;
}